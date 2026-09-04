'use client'

import { useState } from 'react'
import {
  Bell,
  X,
  Smartphone,
  MessageCircle,
  Send,
  Copy,
  Zap,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface PushNotificationModalProps {
  isOpen: boolean
  onClose: () => void
  meditationTitle: string
  verseReference: string
  challengeText?: string
  publishDate: string
  onToast: (msg: string) => void
}

type NotificationSlot = 'morning' | 'midday' | 'evening'
type PreviewDevice = 'lockscreen' | 'whatsapp'

export function PushNotificationModal({
  isOpen,
  onClose,
  meditationTitle,
  verseReference,
  challengeText = 'Prends 5 minutes pour encourager un ami aujourd’hui.',
  publishDate,
  onToast,
}: PushNotificationModalProps) {
  const [selectedSlot, setSelectedSlot] = useState<NotificationSlot>('morning')
  const [devicePreview, setDevicePreview] = useState<PreviewDevice>('lockscreen')
  const [isScheduled, setIsScheduled] = useState(false)

  // Customizable templates with tags
  const [morningText, setMorningText] = useState(
    `🌅 Bonjour ! Ton RDV du jour t'attend : « ${meditationTitle || 'Choix radical'} » (${verseReference || 'Jean 15'}). Prends 5 min avec Jésus avant de démarrer ta journée !`,
  )
  const [middayText, setMiddayText] = useState(
    `⚡ Rappel de 14h · Défi RDV : ${challengeText}. As-tu pu le mettre en pratique aujourd'hui ? Ouvre ton carnet pour noter !`,
  )
  const [eveningText, setEveningText] = useState(
    `🌙 Bilan de la journée : Avant de dormir, confie à Dieu ce qui a pesé et remercie-Le pour Sa fidélité. Fais le point dans ton journal RDV.`,
  )

  if (!isOpen) return null

  const activeText =
    selectedSlot === 'morning'
      ? morningText
      : selectedSlot === 'midday'
      ? middayText
      : eveningText

  const setActiveText =
    selectedSlot === 'morning'
      ? setMorningText
      : selectedSlot === 'midday'
      ? setMiddayText
      : setEveningText

  function handleSchedule() {
    setIsScheduled(true)
    onToast(`✅ Les 3 rappels push pour le ${publishDate} ont été programmés avec succès !`)
    setTimeout(() => {
      onClose()
    }, 1200)
  }

  function handleSendTest() {
    onToast('📱 Notification test envoyée à votre smartphone !')
  }

  function handleCopyWhatsApp() {
    navigator.clipboard.writeText(activeText)
    onToast('💬 Texte copié pour diffusion WhatsApp !')
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-3xl rounded-3xl border border-[#E8E4DD] bg-white p-6 sm:p-8 shadow-2xl animate-in zoom-in-95 my-6">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E8E4DD] pb-4 mb-6">
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-2xl bg-[#FAF9F5] text-[#FF5C34] border border-[#E8E4DD]">
              <Bell className="size-4.5" />
            </span>
            <div>
              <h3 className="text-base font-bold text-[#351E28]">
                Programmation des Notifications Push &amp; WhatsApp
              </h3>
              <p className="text-xs text-[#7A6E75]">
                Configurez les 3 moments d&apos;accroche quotidienne pour les jeunes des 14 pays
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid size-8 place-items-center rounded-xl text-[#7A6E75] hover:bg-[#FAF9F5] transition-colors"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* 3 Touchpoints Switcher */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
          {/* 1. Morning 06:00 */}
          <button
            type="button"
            onClick={() => setSelectedSlot('morning')}
            className={cn(
              'flex flex-col text-left p-3.5 rounded-2xl border transition-all',
              selectedSlot === 'morning'
                ? 'border-[#FF5C34] bg-[#FAF9F5] ring-2 ring-[#FF5C34]/20 shadow-xs'
                : 'border-[#E8E4DD] bg-white hover:bg-[#FAF9F5]',
            )}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-black text-[#FF5C34]">06:00 GMT</span>
              <span className="text-[10px] font-bold text-[#7A6E75] bg-white px-2 py-0.5 rounded-full border border-[#E8E4DD]">
                Matin
              </span>
            </div>
            <p className="text-xs font-bold text-[#351E28]">Réveil &amp; Méditation</p>
            <p className="text-[10.5px] text-[#7A6E75] mt-0.5">Invitation au culte matinal</p>
          </button>

          {/* 2. Midday 14:00 */}
          <button
            type="button"
            onClick={() => setSelectedSlot('midday')}
            className={cn(
              'flex flex-col text-left p-3.5 rounded-2xl border transition-all',
              selectedSlot === 'midday'
                ? 'border-[#FF5C34] bg-[#FAF9F5] ring-2 ring-[#FF5C34]/20 shadow-xs'
                : 'border-[#E8E4DD] bg-white hover:bg-[#FAF9F5]',
            )}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-black text-[#FF5C34]">14:00 GMT</span>
              <span className="text-[10px] font-bold text-[#7A6E75] bg-white px-2 py-0.5 rounded-full border border-[#E8E4DD]">
                Après-midi
              </span>
            </div>
            <p className="text-xs font-bold text-[#351E28]">Rappel Défi Concret</p>
            <p className="text-[10.5px] text-[#7A6E75] mt-0.5">Mise en pratique du jour</p>
          </button>

          {/* 3. Evening 20:30 */}
          <button
            type="button"
            onClick={() => setSelectedSlot('evening')}
            className={cn(
              'flex flex-col text-left p-3.5 rounded-2xl border transition-all',
              selectedSlot === 'evening'
                ? 'border-[#FF5C34] bg-[#FAF9F5] ring-2 ring-[#FF5C34]/20 shadow-xs'
                : 'border-[#E8E4DD] bg-white hover:bg-[#FAF9F5]',
            )}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-black text-[#FF5C34]">20:30 GMT</span>
              <span className="text-[10px] font-bold text-[#7A6E75] bg-white px-2 py-0.5 rounded-full border border-[#E8E4DD]">
                Soir
              </span>
            </div>
            <p className="text-xs font-bold text-[#351E28]">Bilan &amp; Journal</p>
            <p className="text-[10.5px] text-[#7A6E75] mt-0.5">Réflexion &amp; Prière du coucher</p>
          </button>
        </div>

        {/* Editor & Live Preview Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start mb-6">
          {/* Left: Message Editor */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-[#351E28]">
                Contenu du message push ({selectedSlot === 'morning' ? '06h00' : selectedSlot === 'midday' ? '14h00' : '20h30'})
              </label>
              <span className="text-[11px] font-bold text-[#FF5C34]">
                {activeText.length} caractères
              </span>
            </div>

            <textarea
              value={activeText}
              onChange={(e) => setActiveText(e.target.value)}
              rows={5}
              className="w-full rounded-2xl border border-[#E8E4DD] bg-[#FAF9F5] p-3.5 text-xs text-[#351E28] outline-none focus:border-[#FF5C34] focus:bg-white transition-colors leading-relaxed"
            />

            {/* Quick Template Tags */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="text-[10px] font-bold text-[#7A6E75]">Variables :</span>
              <button
                type="button"
                onClick={() => setActiveText((curr) => `${curr} ${meditationTitle}`)}
                className="rounded-lg border border-[#E8E4DD] bg-white px-2 py-0.5 text-[10px] font-bold text-[#351E28] hover:bg-[#FAF9F5] transition-colors"
              >
                + Titre
              </button>
              <button
                type="button"
                onClick={() => setActiveText((curr) => `${curr} (${verseReference})`)}
                className="rounded-lg border border-[#E8E4DD] bg-white px-2 py-0.5 text-[10px] font-bold text-[#351E28] hover:bg-[#FAF9F5] transition-colors"
              >
                + Verset
              </button>
              <button
                type="button"
                onClick={() => setActiveText((curr) => `${curr} Défi : ${challengeText}`)}
                className="rounded-lg border border-[#E8E4DD] bg-white px-2 py-0.5 text-[10px] font-bold text-[#351E28] hover:bg-[#FAF9F5] transition-colors"
              >
                + Défi
              </button>
            </div>
          </div>

          {/* Right: Realistic Device Preview */}
          <div className="rounded-3xl border border-[#3D232F] bg-[#351E28] p-5 text-white shadow-md space-y-4">
            <div className="flex items-center justify-between border-b border-white/15 pb-2.5">
              <div className="flex items-center gap-2">
                <Smartphone className="size-4 text-[#E9F056]" />
                <span className="text-xs font-bold text-white">Rendu Écran de Verrouillage</span>
              </div>
              <div className="flex items-center gap-1 bg-white/10 rounded-xl p-0.5">
                <button
                  type="button"
                  onClick={() => setDevicePreview('lockscreen')}
                  className={cn(
                    'px-2 py-0.5 rounded-lg text-[10px] font-bold transition-all',
                    devicePreview === 'lockscreen' ? 'bg-[#FF5C34] text-white' : 'text-white/70',
                  )}
                >
                  Push
                </button>
                <button
                  type="button"
                  onClick={() => setDevicePreview('whatsapp')}
                  className={cn(
                    'px-2 py-0.5 rounded-lg text-[10px] font-bold transition-all',
                    devicePreview === 'whatsapp' ? 'bg-[#25D366] text-white' : 'text-white/70',
                  )}
                >
                  WhatsApp
                </button>
              </div>
            </div>

            {/* Notification Bubble Mockup */}
            {devicePreview === 'lockscreen' ? (
              <div className="rounded-2xl bg-white/15 backdrop-blur-md p-3.5 border border-white/20 shadow-lg space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="grid size-5 place-items-center rounded-md bg-[#E9F056] text-[9.5px] font-black text-[#351E28]">
                      R
                    </span>
                    <span className="text-xs font-bold text-white">RDV The App</span>
                  </div>
                  <span className="text-[10px] text-white/60">
                    {selectedSlot === 'morning' ? '06:00' : selectedSlot === 'midday' ? '14:00' : '20:30'}
                  </span>
                </div>
                <p className="text-xs text-[#FAF9F5] leading-relaxed line-clamp-3">
                  {activeText}
                </p>
              </div>
            ) : (
              <div className="rounded-2xl bg-[#005c4b] p-3.5 border border-white/15 shadow-lg space-y-1.5">
                <div className="flex items-center justify-between text-[11px] text-[#25D366] font-bold">
                  <div className="flex items-center gap-1.5">
                    <MessageCircle className="size-3.5" />
                    <span>Ligue Lecture Bible · Canal WhatsApp</span>
                  </div>
                  <span className="text-[10px] text-white/60">Aujourd&apos;hui</span>
                </div>
                <p className="text-xs text-white leading-relaxed whitespace-pre-line">
                  {activeText}
                </p>
              </div>
            )}

            <div className="flex items-center justify-between text-[10.5px] text-white/70 pt-1">
              <span>Diffusé dans 14 pays</span>
              <span className="font-bold text-[#E9F056]">~45 000 jeunes notifiés</span>
            </div>
          </div>
        </div>

        {/* Actions Bottom Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E8E4DD] pt-4">
          <button
            type="button"
            onClick={handleSendTest}
            className="inline-flex items-center gap-1.5 rounded-2xl border border-[#E8E4DD] bg-white px-4 py-2 text-xs font-bold text-[#351E28] hover:bg-[#FAF9F5] transition-colors"
          >
            <Send className="size-3.5 text-[#FF5C34]" />
            <span>Tester sur mon smartphone</span>
          </button>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopyWhatsApp}
              className="inline-flex items-center gap-1.5 rounded-2xl border border-[#E8E4DD] bg-[#FAF9F5] px-4 py-2 text-xs font-bold text-[#351E28] hover:bg-[#F5F2EB] transition-colors"
            >
              <Copy className="size-3.5 text-[#7A6E75]" />
              <span>Copier pour WhatsApp</span>
            </button>

            <button
              type="button"
              onClick={handleSchedule}
              disabled={isScheduled}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#FF5C34] px-6 py-2.5 text-xs font-bold text-white shadow-md hover:bg-[#E04D28] transition-all active:scale-95 disabled:opacity-50"
            >
              <Zap className="size-3.5 text-white" />
              <span>Programmer les 3 rappels</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
