'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

/* Lecture à voix haute d'un passage, verset par verset, avec la voix française du téléphone
   (synthèse vocale du navigateur : Android et iPhone l'ont, sans connexion une fois la voix
   installée). On sait toujours quel verset est lu, pour le mettre en valeur à l'écran.

   « Pause » arrête la voix et retient le verset ; « Reprendre » relit ce verset depuis son début :
   c'est plus fiable que la pause native, capricieuse sur Android. */

export type ReaderState = 'idle' | 'playing' | 'paused'

function frenchVoice(): SpeechSynthesisVoice | undefined {
  const voices = window.speechSynthesis.getVoices()
  return (
    voices.find((v) => v.lang === 'fr-FR' && /google|natural|premium|enhanced/i.test(v.name)) ??
    voices.find((v) => v.lang === 'fr-FR') ??
    voices.find((v) => v.lang.toLowerCase().startsWith('fr'))
  )
}

export function useVerseReader(verses: { n: number; t: string }[], rate: number) {
  const [supported, setSupported] = useState(false)
  const [state, setState] = useState<ReaderState>('idle')
  const [current, setCurrent] = useState<number | null>(null) // index du verset lu
  const [failures, setFailures] = useState(0) // augmente à chaque lecture impossible, pour prévenir le jeune
  const index = useRef(0)
  const token = useRef(0) // chaque lecture a son numéro : une fin de lecture annulée est ignorée
  const rateRef = useRef(rate)
  rateRef.current = rate

  useEffect(() => {
    const ok = typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window
    setSupported(ok)
    if (ok) window.speechSynthesis.getVoices() // charge la liste des voix
    return () => {
      token.current += 1
      if (ok) window.speechSynthesis.cancel()
    }
  }, [])

  const speakFrom = useCallback(
    (i: number) => {
      const synth = window.speechSynthesis
      const mine = ++token.current
      synth.cancel()
      if (i >= verses.length) {
        index.current = 0
        setCurrent(null)
        setState('idle')
        return
      }
      index.current = i
      setCurrent(i)
      setState('playing')
      const u = new SpeechSynthesisUtterance(verses[i].t)
      u.lang = 'fr-FR'
      u.rate = rateRef.current
      const voice = frenchVoice()
      if (voice) u.voice = voice
      u.onend = () => {
        if (mine === token.current) speakFrom(i + 1)
      }
      u.onerror = (e) => {
        if (mine !== token.current || e.error === 'canceled' || e.error === 'interrupted') return
        token.current += 1
        setState('idle')
        setCurrent(null)
        setFailures((n) => n + 1)
      }
      synth.speak(u)
    },
    [verses],
  )

  const play = useCallback(() => speakFrom(state === 'paused' ? index.current : 0), [speakFrom, state])

  const pause = useCallback(() => {
    token.current += 1
    window.speechSynthesis.cancel()
    setState('paused')
  }, [])

  const stop = useCallback(() => {
    token.current += 1
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel()
    index.current = 0
    setCurrent(null)
    setState('idle')
  }, [])

  /* Lire à partir d'un verset précis (toucher le numéro d'un verset pendant l'écoute). */
  const playFrom = useCallback((i: number) => speakFrom(i), [speakFrom])

  // Changer de vitesse pendant l'écoute : on relit le verset en cours à la nouvelle vitesse.
  const lastRate = useRef(rate)
  useEffect(() => {
    if (lastRate.current === rate) return
    lastRate.current = rate
    if (state === 'playing') speakFrom(index.current)
  }, [rate, state, speakFrom])

  return { supported, state, current, failures, play, pause, stop, playFrom }
}

/* Durée approximative de lecture (environ 150 mots par minute à vitesse normale). */
export function readingMinutes(verses: { t: string }[], rate: number) {
  const words = verses.reduce((s, v) => s + v.t.split(/\s+/).filter(Boolean).length, 0)
  return Math.max(1, Math.round(words / (150 * rate)))
}
