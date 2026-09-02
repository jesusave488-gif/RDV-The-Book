'use client'

import { useState } from 'react'
import {
  Sparkles,
  X,
  Plus,
  Check,
  Flame,
  Calendar,
  Layers,
  BookOpen,
  ArrowRight,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { THEMATIC_SERIES_LIST, type ThematicSeries } from '@/lib/meditation'

interface SeriesModalProps {
  isOpen: boolean
  onClose: () => void
  currentSeriesId?: string
  currentSeriesEpisode?: number
  onSelectSeries: (series: ThematicSeries | null, episode: number) => void
  onToast: (msg: string) => void
}

export function SeriesModal({
  isOpen,
  onClose,
  currentSeriesId,
  currentSeriesEpisode = 1,
  onSelectSeries,
  onToast,
}: SeriesModalProps) {
  const [selectedId, setSelectedId] = useState<string | undefined>(currentSeriesId)
  const [episode, setEpisode] = useState(currentSeriesEpisode)
  const [isCreatingNew, setIsCreatingNew] = useState(false)
  const [newTitle, setNewTitle] = useState('')
  const [newTotalDays, setNewTotalDays] = useState(7)
  const [newBookRef, setNewBookRef] = useState('')

  if (!isOpen) return null

  function handleSave() {
    if (!selectedId) {
      onSelectSeries(null, 1)
      onToast('Méditation détachée de toute série (méditation indépendante).')
      onClose()
      return
    }

    const series = THEMATIC_SERIES_LIST.find((s) => s.id === selectedId)
    if (series) {
      onSelectSeries(series, episode)
      onToast(`Série « ${series.title} » (Épisode ${episode}/${series.totalDays}) assignée !`)
      onClose()
    }
  }

  function handleCreateSeries() {
    if (!newTitle.trim()) return
    const customSeries: ThematicSeries = {
      id: `custom-${Date.now()}`,
      title: newTitle.trim(),
      theme: 'Parcours thématique jeunesse',
      totalDays: newTotalDays,
      bookReference: newBookRef || 'Nouveau Testament',
      color: 'text-[#004D43]',
      badgeBg: 'bg-[#EBFFF5] border-[#27EAA6]/40',
    }
    THEMATIC_SERIES_LIST.push(customSeries)
    setSelectedId(customSeries.id)
    setEpisode(1)
    setIsCreatingNew(false)
    onToast(`Nouvelle série « ${customSeries.title} » créée avec succès !`)
  }

  const selectedSeries = THEMATIC_SERIES_LIST.find((s) => s.id === selectedId)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-2xl rounded-3xl border border-[#d2ebe0] bg-white p-6 sm:p-8 shadow-2xl animate-in zoom-in-95 my-6">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#d2ebe0] pb-4 mb-5">
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-2xl bg-[#EBFFF5] text-[#004D43]">
              <Layers className="size-4.5" />
            </span>
            <div>
              <h3 className="text-base font-bold text-[#183132]">
                Gestionnaire de Séries Thématiques
              </h3>
              <p className="text-xs text-[#4e6b66]">
                Regroupez les méditations en parcours pédagogiques structurés
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid size-8 place-items-center rounded-xl text-[#4e6b66] hover:bg-[#F4FAF6]"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Existing Series Grid */}
        <div className="space-y-3 mb-6">
          <label className="text-xs font-bold text-[#183132]">
            Sélectionner une série active pour cette méditation :
          </label>

          {/* Independent (No Series) Option */}
          <button
            type="button"
            onClick={() => setSelectedId(undefined)}
            className={cn(
              'flex w-full items-center justify-between p-3.5 rounded-2xl border text-left transition-all',
              !selectedId
                ? 'border-[#004D43] bg-[#EBFFF5] ring-2 ring-[#004D43]/20 shadow-2xs font-bold text-[#004D43]'
                : 'border-[#d2ebe0] bg-[#F4FAF6] text-[#183132] hover:bg-white',
            )}
          >
            <div className="flex items-center gap-2.5">
              <span className="text-xs">🌱 Méditation indépendante (sans série)</span>
            </div>
            {!selectedId && <Check className="size-4 text-[#004D43]" />}
          </button>

          {/* Series List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {THEMATIC_SERIES_LIST.map((s) => {
              const isSelected = selectedId === s.id
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(s.id)
                    if (episode > s.totalDays) setEpisode(1)
                  }}
                  className={cn(
                    'flex flex-col p-3.5 rounded-2xl border text-left transition-all relative',
                    isSelected
                      ? 'border-[#004D43] bg-[#EBFFF5] ring-2 ring-[#004D43]/20 shadow-xs'
                      : 'border-[#d2ebe0] bg-[#F4FAF6] hover:bg-white',
                  )}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10.5px] font-black text-[#004D43] bg-white px-2 py-0.5 rounded-md border border-[#27EAA6]/30">
                      {s.bookReference}
                    </span>
                    <span className="text-[10.5px] font-bold text-[#4e6b66]">
                      {s.totalDays} jours
                    </span>
                  </div>
                  <p className="text-xs font-bold text-[#183132] line-clamp-1">{s.title}</p>
                  <p className="text-[10.5px] text-[#4e6b66] mt-0.5 line-clamp-1">{s.theme}</p>
                  {isSelected && (
                    <span className="absolute right-3 bottom-3 grid size-5 place-items-center rounded-full bg-[#004D43] text-white">
                      <Check className="size-3" />
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Episode Selector if series is selected */}
        {selectedSeries && (
          <div className="rounded-2xl border border-[#27EAA6]/40 bg-[#EBFFF5]/50 p-4 mb-6 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#004D43]">
                Numéro de l&apos;épisode dans la série :
              </span>
              <span className="text-xs font-black text-[#004D43]">
                Épisode {episode} sur {selectedSeries.totalDays}
              </span>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto py-1">
              {Array.from({ length: selectedSeries.totalDays }, (_, i) => i + 1).map((ep) => (
                <button
                  key={ep}
                  type="button"
                  onClick={() => setEpisode(ep)}
                  className={cn(
                    'grid size-8 shrink-0 place-items-center rounded-xl text-xs font-bold transition-all',
                    episode === ep
                      ? 'bg-[#004D43] text-[#D0FF71] shadow-2xs'
                      : 'bg-white border border-[#d2ebe0] text-[#183132] hover:bg-[#EBFFF5]',
                  )}
                >
                  {ep}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Create New Series Accordion */}
        <div className="border-t border-[#d2ebe0] pt-4 mb-6">
          {!isCreatingNew ? (
            <button
              type="button"
              onClick={() => setIsCreatingNew(true)}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#004D43] hover:underline"
            >
              <Plus className="size-3.5" />
              <span>+ Créer une nouvelle série thématique</span>
            </button>
          ) : (
            <div className="rounded-2xl border border-[#d2ebe0] bg-[#F4FAF6] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#183132]">Nouvelle série</span>
                <button
                  type="button"
                  onClick={() => setIsCreatingNew(false)}
                  className="text-xs text-[#4e6b66] hover:text-[#183132]"
                >
                  Annuler
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-[#4e6b66] mb-1">
                    Titre de la série
                  </label>
                  <input
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="Ex : Les Paraboles de Jésus"
                    className="w-full h-8 px-3 rounded-xl border border-[#d2ebe0] bg-white text-xs outline-none focus:border-[#004D43]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#4e6b66] mb-1">
                    Livre / Passage biblique
                  </label>
                  <input
                    type="text"
                    value={newBookRef}
                    onChange={(e) => setNewBookRef(e.target.value)}
                    placeholder="Ex : Matthieu 13"
                    className="w-full h-8 px-3 rounded-xl border border-[#d2ebe0] bg-white text-xs outline-none focus:border-[#004D43]"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={handleCreateSeries}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#004D43] px-4 py-1.5 text-xs font-bold text-[#D0FF71]"
              >
                <Plus className="size-3" />
                <span>Enregistrer la série</span>
              </button>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-end gap-2.5 border-t border-[#d2ebe0] pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-2xl border border-[#d2ebe0] bg-white px-4 py-2 text-xs font-bold text-[#4e6b66] hover:bg-[#F4FAF6]"
          >
            Annuler
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="rounded-2xl bg-[#004D43] px-6 py-2 text-xs font-bold text-[#D0FF71] shadow-xs hover:bg-[#183132]"
          >
            Confirmer l&apos;assignation
          </button>
        </div>
      </div>
    </div>
  )
}
