import { NextResponse } from 'next/server'

/* Recherche de photos pour la carte du jour, sur Unsplash et Pexels.
   Les clés restent sur le serveur (fichier .env.local) :
     UNSPLASH_ACCESS_KEY=…   (https://unsplash.com/developers → New Application → Access Key)
     PEXELS_API_KEY=…        (https://www.pexels.com/api/ → Your API Key)
   Sans clé, la source répond « configured: false » et la plateforme le signale. */

export type Photo = {
  id: string
  source: 'Unsplash' | 'Pexels'
  thumb: string
  full: string
  width: number
  height: number
  color: string | null
  alt: string
  author: string
  authorUrl: string
  pageUrl: string
  /* Unsplash demande d'appeler ce lien quand une photo est choisie. */
  downloadLocation?: string
}

const UTM = 'utm_source=rdv_the_app&utm_medium=referral'
const PER_PAGE = 24

type UnsplashResult = {
  id: string
  width: number
  height: number
  color: string | null
  alt_description: string | null
  description: string | null
  urls: { small: string; regular: string }
  links: { html: string; download_location: string }
  user: { name: string; links: { html: string } }
}

type PexelsResult = {
  id: number
  width: number
  height: number
  avg_color: string | null
  alt: string
  url: string
  photographer: string
  photographer_url: string
  src: { medium: string; large2x: string }
}

async function searchUnsplash(query: string, page: number, key: string): Promise<{ photos: Photo[]; total: number }> {
  const url = new URL('https://api.unsplash.com/search/photos')
  url.searchParams.set('query', query)
  url.searchParams.set('page', String(page))
  url.searchParams.set('per_page', String(PER_PAGE))
  url.searchParams.set('orientation', 'landscape')
  url.searchParams.set('content_filter', 'high')
  const res = await fetch(url, { headers: { Authorization: `Client-ID ${key}`, 'Accept-Version': 'v1' }, cache: 'no-store' })
  if (!res.ok) throw new Error(`Unsplash ${res.status}`)
  const data = (await res.json()) as { total: number; results: UnsplashResult[] }
  return {
    total: data.total,
    photos: data.results.map((p) => ({
      id: `unsplash-${p.id}`,
      source: 'Unsplash',
      thumb: p.urls.small,
      full: p.urls.regular,
      width: p.width,
      height: p.height,
      color: p.color,
      alt: p.alt_description ?? p.description ?? '',
      author: p.user.name,
      authorUrl: `${p.user.links.html}?${UTM}`,
      pageUrl: `${p.links.html}?${UTM}`,
      downloadLocation: p.links.download_location,
    })),
  }
}

async function searchPexels(query: string, page: number, key: string): Promise<{ photos: Photo[]; total: number }> {
  const url = new URL('https://api.pexels.com/v1/search')
  url.searchParams.set('query', query)
  url.searchParams.set('page', String(page))
  url.searchParams.set('per_page', String(PER_PAGE))
  url.searchParams.set('orientation', 'landscape')
  const res = await fetch(url, { headers: { Authorization: key }, cache: 'no-store' })
  if (!res.ok) throw new Error(`Pexels ${res.status}`)
  const data = (await res.json()) as { total_results: number; photos: PexelsResult[] }
  return {
    total: data.total_results,
    photos: data.photos.map((p) => ({
      id: `pexels-${p.id}`,
      source: 'Pexels',
      thumb: p.src.medium,
      full: p.src.large2x,
      width: p.width,
      height: p.height,
      color: p.avg_color,
      alt: p.alt,
      author: p.photographer,
      authorUrl: p.photographer_url,
      pageUrl: p.url,
    })),
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const source = searchParams.get('source') === 'pexels' ? 'pexels' : 'unsplash'
  const query = (searchParams.get('q') ?? '').trim().slice(0, 80) || 'sunrise'
  const page = Math.max(1, Math.min(50, Number(searchParams.get('page')) || 1))
  const key = source === 'unsplash' ? process.env.UNSPLASH_ACCESS_KEY : process.env.PEXELS_API_KEY
  if (!key) return NextResponse.json({ configured: false, source, photos: [], total: 0 })
  try {
    const result = source === 'unsplash' ? await searchUnsplash(query, page, key) : await searchPexels(query, page, key)
    return NextResponse.json({ configured: true, source, ...result })
  } catch (error) {
    return NextResponse.json({ configured: true, source, photos: [], total: 0, error: (error as Error).message }, { status: 502 })
  }
}

/* Signale à Unsplash qu'une photo a été choisie (exigé par leurs règles d'utilisation). */
export async function POST(request: Request) {
  const key = process.env.UNSPLASH_ACCESS_KEY
  const body = (await request.json().catch(() => ({}))) as { downloadLocation?: string }
  if (!key || !body.downloadLocation?.startsWith('https://api.unsplash.com/')) return NextResponse.json({ ok: false })
  await fetch(body.downloadLocation, { headers: { Authorization: `Client-ID ${key}` }, cache: 'no-store' }).catch(() => undefined)
  return NextResponse.json({ ok: true })
}
