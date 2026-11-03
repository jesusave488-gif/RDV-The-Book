/* Icônes pleines de l'app mobile, dessinées pour coller aux captures
   (Lucide n'a que des icônes au trait). `cutout` = couleur du fond de la
   barre d'onglets, pour les découpes (porte, fente…). */

type IconProps = { className?: string; cutout?: string }

export function HomeIcon({ className, cutout = '#fff' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        fill="currentColor"
        d="M11.05 2.6a1.5 1.5 0 0 1 1.9 0l7.9 6.5c.35.28.55.71.55 1.16V19.5A1.9 1.9 0 0 1 19.5 21.4h-15A1.9 1.9 0 0 1 2.6 19.5v-9.24c0-.45.2-.88.55-1.16z"
      />
      <rect x="9.6" y="14" width="4.8" height="7.4" rx="1.1" fill={cutout} />
    </svg>
  )
}

export function JournalIcon({ className, cutout = '#fff' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <rect x="5.5" y="2.5" width="14" height="19" rx="2.6" fill="currentColor" />
      <rect x="9.5" y="7" width="6.5" height="1.7" rx=".85" fill={cutout} />
      <rect x="9.5" y="10.6" width="4.5" height="1.7" rx=".85" fill={cutout} />
      {[6.2, 11.2, 16.2].map((y) => (
        <rect key={y} x="3.4" y={y} width="4.4" height="2" rx="1" fill="currentColor" stroke={cutout} strokeWidth=".9" />
      ))}
    </svg>
  )
}

export function ArchivesIcon({ className, cutout = '#fff' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <rect x="2.6" y="3.6" width="18.8" height="5.2" rx="1.6" fill="currentColor" />
      <path fill="currentColor" d="M4.2 10.2h15.6v8.1a2.3 2.3 0 0 1-2.3 2.3H6.5a2.3 2.3 0 0 1-2.3-2.3z" />
      <rect x="9.3" y="12.6" width="5.4" height="1.9" rx=".95" fill={cutout} />
    </svg>
  )
}

export function CommunityIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <circle cx="12" cy="7.6" r="3.3" />
      <path d="M5.9 19.2a6.1 6.1 0 0 1 12.2 0v.4a.9.9 0 0 1-.9.9H6.8a.9.9 0 0 1-.9-.9z" />
      <circle cx="5.2" cy="9.4" r="2.4" />
      <path d="M.9 17.8a4.3 4.3 0 0 1 6.3-3.8 7.6 7.6 0 0 0-2.3 5.5H1.6a.7.7 0 0 1-.7-.7z" />
      <circle cx="18.8" cy="9.4" r="2.4" />
      <path d="M23.1 17.8a4.3 4.3 0 0 0-6.3-3.8 7.6 7.6 0 0 1 2.3 5.5h3.3a.7.7 0 0 0 .7-.7z" />
    </svg>
  )
}

export function SignalIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 18 12" className={className} aria-hidden fill="currentColor">
      <rect x="0" y="8" width="3" height="4" rx=".8" />
      <rect x="5" y="5.5" width="3" height="6.5" rx=".8" />
      <rect x="10" y="3" width="3" height="9" rx=".8" />
      <rect x="15" y="0" width="3" height="12" rx=".8" opacity=".3" />
    </svg>
  )
}

export function WifiIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 16 12" className={className} aria-hidden fill="currentColor">
      <path d="M8 2.3c2.3 0 4.4.9 6 2.4.2.2.5.2.7 0l.9-.9a.5.5 0 0 0 0-.7A10.6 10.6 0 0 0 8 0C5.1 0 2.4 1.1.4 3.1a.5.5 0 0 0 0 .7l.9.9c.2.2.5.2.7 0A8.6 8.6 0 0 1 8 2.3Z" />
      <path d="M8 5.8c1.3 0 2.5.5 3.5 1.3.2.2.5.2.7 0l.9-.9a.5.5 0 0 0 0-.7A7.7 7.7 0 0 0 8 3.5c-1.9 0-3.7.7-5.1 2-.2.2-.2.5 0 .7l.9.9c.2.2.5.2.7 0 1-.8 2.2-1.3 3.5-1.3Z" />
      <path d="M10.2 8.9c.2-.2.2-.5 0-.7A3.4 3.4 0 0 0 8 7.3c-.8 0-1.6.3-2.2.9-.2.2-.2.5 0 .7l1.8 1.8c.2.2.6.2.8 0z" />
    </svg>
  )
}

export function BatteryIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 26 12" className={className} aria-hidden>
      <rect x=".6" y=".6" width="22" height="10.8" rx="3.2" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth="1.1" />
      <rect x="2.3" y="2.3" width="18.6" height="7.4" rx="1.9" fill="currentColor" />
      <path d="M24 4.1v3.8a2 2 0 0 0 1.3-1.9 2 2 0 0 0-1.3-1.9Z" fill="currentColor" fillOpacity=".45" />
    </svg>
  )
}
