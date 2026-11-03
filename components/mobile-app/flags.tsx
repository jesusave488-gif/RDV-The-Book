import { cn } from '@/lib/utils'
import type { CountryId } from '@/lib/mobile-app-data'

/* Drapeaux en SVG : les émojis-drapeaux ne s'affichent pas sous Windows. */

function star(cx: number, cy: number, r: number) {
  const pts: string[] = []
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.4
    const a = (Math.PI / 5) * i - Math.PI / 2
    pts.push(`${(cx + rad * Math.cos(a)).toFixed(2)},${(cy + rad * Math.sin(a)).toFixed(2)}`)
  }
  return pts.join(' ')
}

const V = (a: string, b: string, c: string) => (
  <>
    <rect width="10" height="20" fill={a} />
    <rect x="10" width="10" height="20" fill={b} />
    <rect x="20" width="10" height="20" fill={c} />
  </>
)
const H = (a: string, b: string, c: string) => (
  <>
    <rect width="30" height="6.67" fill={a} />
    <rect y="6.67" width="30" height="6.67" fill={b} />
    <rect y="13.33" width="30" height="6.67" fill={c} />
  </>
)

const FLAGS: Record<CountryId, React.ReactNode> = {
  benin: (
    <>
      <rect width="12" height="20" fill="#008751" />
      <rect x="12" width="18" height="10" fill="#FCD116" />
      <rect x="12" y="10" width="18" height="10" fill="#E8112D" />
    </>
  ),
  togo: (
    <>
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} y={i * 4} width="30" height="4" fill={i % 2 ? '#FFCE00' : '#006A4E'} />
      ))}
      <rect width="12" height="12" fill="#D21034" />
      <polygon points={star(6, 6.2, 3.6)} fill="#fff" />
    </>
  ),
  ci: V('#F77F00', '#FFFFFF', '#009E60'),
  rdc: (
    <>
      <rect width="30" height="20" fill="#007FFF" />
      <polygon points="0,16 0,20 5,20 30,4 30,0 25,0" fill="#F7D618" />
      <polygon points="0,18 0,20 2.5,20 30,2 30,0 27.5,0" fill="#CE1021" />
      <polygon points={star(5, 4.6, 3.2)} fill="#F7D618" />
    </>
  ),
  cameroun: (
    <>
      {V('#007A5E', '#CE1126', '#FCD116')}
      <polygon points={star(15, 10.3, 3.4)} fill="#FCD116" />
    </>
  ),
  burkina: (
    <>
      <rect width="30" height="10" fill="#EF2B2D" />
      <rect y="10" width="30" height="10" fill="#009E49" />
      <polygon points={star(15, 10.3, 3.4)} fill="#FCD116" />
    </>
  ),
  senegal: (
    <>
      {V('#00853F', '#FDEF42', '#E31B23')}
      <polygon points={star(15, 10.3, 3.4)} fill="#00853F" />
    </>
  ),
  madagascar: (
    <>
      <rect width="10" height="20" fill="#FFFFFF" />
      <rect x="10" width="20" height="10" fill="#FC3D32" />
      <rect x="10" y="10" width="20" height="10" fill="#007E3A" />
    </>
  ),
  congo: (
    <>
      <rect width="30" height="20" fill="#FBDE4A" />
      <polygon points="0,0 18,0 0,20" fill="#009543" />
      <polygon points="30,0 30,20 12,20" fill="#DC241F" />
    </>
  ),
  guinee: V('#CE1126', '#FCD116', '#009460'),
  mali: V('#14B53A', '#FCD116', '#CE1126'),
  gabon: H('#009E60', '#FCD116', '#3A75C4'),
  niger: (
    <>
      {H('#E05206', '#FFFFFF', '#0DB02B')}
      <circle cx="15" cy="10" r="2.3" fill="#E05206" />
    </>
  ),
  tchad: V('#002664', '#FECB00', '#C60C30'),
}

export function Flag({ id, className, cover }: { id: CountryId; className?: string; cover?: boolean }) {
  return (
    <svg
      viewBox="0 0 30 20"
      className={cn('shrink-0 overflow-hidden rounded-[3px] ring-1 ring-black/5', className)}
      preserveAspectRatio={cover ? 'xMidYMid slice' : 'none'}
      aria-hidden
    >
      {FLAGS[id]}
    </svg>
  )
}
