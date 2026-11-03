import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  ChevronRight,
  Pause,
  Play,
  Flame,
  BookOpen,
  CalendarDays,
  Send,
  BarChart3,
  Check,
} from 'lucide-react'

/* ------------------------------------------------------------------ */
/*  Données                                                            */
/* ------------------------------------------------------------------ */

const STEPS = [
  {
    n: '01',
    name: 'Pause',
    text: 'Se poser, faire silence et préparer son cœur avant d’ouvrir la Parole.',
    img: '/step-1-pause.jpg',
  },
  {
    n: '02',
    name: 'Bible',
    text: 'Lire le passage du jour, lentement, avec un verset clé à retenir.',
    img: '/step-2-bible.jpg',
  },
  {
    n: '03',
    name: 'Médite',
    text: 'Laisser le texte interroger sa vie grâce à une réflexion guidée.',
    img: '/step-3-medite.jpg',
  },
  {
    n: '04',
    name: 'Vis-le',
    text: 'Repartir avec une action concrète à vivre aujourd’hui.',
    img: '/step-4-vis-le.jpg',
  },
]

// Mini-calendrier de démonstration (novembre) — jours publiés / programmés
const PUBLISHED = new Set([1, 2])
const SCHEDULED = new Set([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 18])

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function LandingPage() {
  return (
    <div className="landing min-h-dvh flex flex-col">
      <Nav />

      <main className="flex-1">
        <Hero />
        <Numbers />
        <Method />
        <Editor />
        <Verse />
        <FinalCta />
      </main>

      <Footer />
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Navigation                                                         */
/* ------------------------------------------------------------------ */

function Nav() {
  return (
    <header className="glass-nav sticky top-0 z-50">
      <nav
        aria-label="Navigation principale"
        className="mx-auto flex h-14 max-w-[1080px] items-center justify-between px-5"
      >
        <Link href="/" id="nav-logo" className="flex items-center gap-2" aria-label="RDV The App — accueil">
          <span className="grid size-7 place-items-center rounded-[9px] bg-[var(--ink)] text-[13px] font-bold text-white">
            R
          </span>
          <span className="text-[15px] font-semibold tracking-tight">RDV</span>
        </Link>

        <ul className="hidden items-center gap-8 text-[13px] text-[var(--ink-2)] md:flex">
          <li><Link id="nav-app" href="/application" className="transition-colors hover:text-[var(--ink)]">L’app</Link></li>
          <li><a id="nav-methode" href="#methode" className="transition-colors hover:text-[var(--ink)]">La méthode</a></li>
          <li><a id="nav-editeur" href="#editeur" className="transition-colors hover:text-[var(--ink)]">Espace éditeur</a></li>
        </ul>

        <Link
          id="nav-connexion"
          href="/connexion"
          className="rounded-full bg-[var(--ink)] px-4 py-1.5 text-[13px] font-medium text-white transition-opacity hover:opacity-85"
        >
          Connexion
        </Link>
      </nav>
    </header>
  )
}

/* ------------------------------------------------------------------ */
/*  Hero                                                               */
/* ------------------------------------------------------------------ */

function Hero() {
  return (
    <section id="app" className="relative overflow-hidden pt-20 sm:pt-28">
      {/* Halo unique, très discret */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[38%] -z-0 size-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(60,118,241,0.14),rgba(16,207,201,0.06),transparent)]"
      />

      <div className="relative mx-auto max-w-[1080px] px-5 text-center">
        <p className="hero-in text-[15px] font-semibold text-[#3C76F1] sm:text-[17px]">
          Ligue pour la Lecture de la Bible
        </p>

        <h1
          className="display hero-in mx-auto mt-3 max-w-[14ch] text-[44px] sm:text-[72px] lg:text-[88px]"
          style={{ animationDelay: '80ms' }}
        >
          Un rendez-vous.
          <br />
          <span className="text-gradient">Chaque jour.</span>
        </h1>

        <p
          className="hero-in mx-auto mt-6 max-w-[34ch] text-[19px] leading-[1.45] text-[var(--ink-2)] sm:text-[22px]"
          style={{ animationDelay: '160ms' }}
        >
          La méditation quotidienne qui accompagne la jeunesse d’Afrique francophone. Écrite ici, lue partout.
        </p>

        <div
          className="hero-in mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-7"
          style={{ animationDelay: '240ms' }}
        >
          <Link
            id="hero-cta-editeur"
            href="/connexion"
            className="group inline-flex h-12 items-center gap-2 rounded-full bg-[#3C76F1] px-7 text-[17px] font-medium text-white shadow-[0_8px_24px_-8px_rgba(60,118,241,0.7)] transition-all hover:bg-[#2F66DB] active:scale-[0.98]"
          >
            Ouvrir l’espace éditeur
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <a
            id="hero-cta-methode"
            href="#methode"
            className="group inline-flex items-center gap-0.5 text-[17px] text-[#3C76F1] hover:underline underline-offset-4"
          >
            Découvrir la méthode
            <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>

      {/* Appareil */}
      <div className="hero-in relative mx-auto mt-16 flex justify-center px-5 sm:mt-20" style={{ animationDelay: '360ms' }}>
        <div className="relative">
          {/* Cartes contextuelles — desktop uniquement */}
          <FloatingCard className="left-[-210px] top-[120px]" delay="0s">
            <Flame className="size-4 fill-[#FF9F0A] text-[#FF9F0A]" />
            <div className="text-left">
              <p className="text-[13px] font-semibold">14 jours d’affilée</p>
              <p className="text-[11px] text-[var(--ink-3)]">Série en cours</p>
            </div>
          </FloatingCard>
          <FloatingCard className="right-[-220px] top-[300px]" delay="1.2s">
            <span className="grid size-7 place-items-center rounded-full bg-[#E9F7EF]">
              <Check className="size-3.5 text-[#1DB954]" strokeWidth={3} />
            </span>
            <div className="text-left">
              <p className="text-[13px] font-semibold">Publiée à 05:00</p>
              <p className="text-[11px] text-[var(--ink-3)]">Dans 14 pays</p>
            </div>
          </FloatingCard>

          <PhoneMock />
        </div>
      </div>

      {/* Fondu vers la section suivante */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[var(--paper)] to-transparent" />
    </section>
  )
}

function FloatingCard({
  children,
  className = '',
  delay,
}: {
  children: React.ReactNode
  className?: string
  delay: string
}) {
  return (
    <div
      className={`absolute z-10 hidden items-center gap-3 rounded-2xl border border-white/70 bg-white/80 px-4 py-3 shadow-[0_20px_40px_-20px_rgba(11,22,48,0.35)] backdrop-blur-xl lg:flex animate-float-slow ${className}`}
      style={{ animationDelay: delay }}
    >
      {children}
    </div>
  )
}

function PhoneMock() {
  return (
    <div className="device w-[300px] sm:w-[340px]" role="img" aria-label="Aperçu de l’application RDV : méditation du jour">
      <div className="device-screen h-[600px] sm:h-[680px]">
        <div className="device-island" />

        {/* Status bar */}
        <div className="flex items-center justify-between px-8 pt-4 text-[13px] font-semibold">
          <span>5:42</span>
          <span className="flex items-center gap-1">
            <span className="h-2.5 w-4 rounded-[3px] border border-[var(--ink)]/80 p-[1px]">
              <span className="block h-full w-3/4 rounded-[1px] bg-[var(--ink)]" />
            </span>
          </span>
        </div>

        <div className="px-5 pt-7 text-left">
          <p className="text-[12px] font-semibold uppercase tracking-wider text-[var(--ink-3)]">Lundi 2 novembre</p>
          <div className="mt-1 flex items-center justify-between">
            <p className="text-[28px] font-bold tracking-tight">Aujourd’hui</p>
            <span className="flex items-center gap-1 rounded-full bg-[#FFF4E5] px-2.5 py-1 text-[12px] font-semibold text-[#C76A00]">
              <Flame className="size-3.5 fill-[#FF9F0A] text-[#FF9F0A]" /> 14
            </span>
          </div>

          {/* Carte méditation */}
          <div className="relative mt-4 h-[230px] overflow-hidden rounded-[22px] sm:h-[260px]">
            <Image
              src="/step-1-pause.jpg"
              alt=""
              fill
              sizes="340px"
              preload
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-4 text-white">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-white/70">Psaume 119 · 105</p>
              <p className="mt-1 text-[19px] font-semibold leading-snug tracking-tight">
                Une lampe pour le chemin de ce jour
              </p>
            </div>
          </div>

          {/* Étapes */}
          <div className="mt-4 grid grid-cols-4 gap-1.5">
            {STEPS.map((s, i) => (
              <div key={s.name} className="text-center">
                <div className={`h-1 rounded-full ${i === 0 ? 'bg-[#3C76F1]' : 'bg-[var(--ink)]/10'}`} />
                <p className={`mt-1.5 text-[10px] font-semibold ${i === 0 ? 'text-[#3C76F1]' : 'text-[var(--ink-3)]'}`}>
                  {s.name}
                </p>
              </div>
            ))}
          </div>

          {/* Lecteur audio */}
          <div className="mt-4 flex items-center gap-3 rounded-2xl bg-[var(--ink)]/[0.04] p-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[var(--ink)] text-white">
              <Pause className="size-4 fill-white" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-semibold">Écouter la méditation</p>
              <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-[var(--ink)]/10">
                <div className="h-full w-[38%] rounded-full bg-[var(--ink)]" />
              </div>
            </div>
            <div className="flex h-5 items-end gap-[3px]" aria-hidden>
              {[0, 0.2, 0.4, 0.1].map((d) => (
                <span key={d} className="eq-bar w-[3px] h-full rounded-full bg-[#3C76F1]" style={{ animationDelay: `${d}s` }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Chiffres                                                           */
/* ------------------------------------------------------------------ */

function Numbers() {
  const items = [
    { value: '14', label: 'pays d’Afrique francophone' },
    { value: '365', label: 'méditations par an' },
    { value: '1', label: 'rendez-vous chaque matin' },
  ]
  return (
    <section aria-label="RDV en chiffres" className="border-y border-[var(--hairline)] py-16 sm:py-20">
      <dl className="mx-auto grid max-w-[1080px] grid-cols-1 gap-10 px-5 text-center sm:grid-cols-3">
        {items.map((it) => (
          <div key={it.label} className="reveal">
            <dt className="sr-only">{it.label}</dt>
            <dd>
              <span className="display block text-[64px] sm:text-[80px]">{it.value}</span>
              <span className="mt-1 block text-[17px] text-[var(--ink-2)]">{it.label}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Méthode                                                            */
/* ------------------------------------------------------------------ */

function Method() {
  return (
    <section id="methode" className="scroll-mt-14 py-24 sm:py-32">
      <div className="mx-auto max-w-[1080px] px-5">
        <div className="reveal max-w-[640px]">
          <p className="text-[17px] font-semibold text-[#3C76F1]">La méthode</p>
          <h2 className="headline mt-2 text-[40px] sm:text-[56px]">
            Quatre temps.
            <br />
            <span className="text-[var(--ink-3)]">Une vraie rencontre.</span>
          </h2>
          <p className="mt-5 text-[19px] leading-relaxed text-[var(--ink-2)]">
            Chaque méditation suit le même chemin pédagogique. Simple à suivre, profond à vivre — en dix minutes.
          </p>
        </div>

        <ol className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => (
            <li
              key={s.name}
              className="reveal group relative aspect-[3/4] overflow-hidden rounded-[28px] bg-[var(--night)] lg:aspect-[3/5]"
            >
              <Image
                src={s.img}
                alt=""
                fill
                sizes="(min-width: 1024px) 260px, (min-width: 640px) 50vw, 100vw"
                className="object-cover opacity-80 transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/10" />
              <div className="absolute inset-x-0 top-0 p-6">
                <span className="text-[13px] font-semibold text-white/60">{s.n}</span>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <h3 className="text-[28px] font-semibold tracking-tight">{s.name}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/75">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Espace éditeur (bento sombre)                                      */
/* ------------------------------------------------------------------ */

function Editor() {
  return (
    <section id="editeur" className="scroll-mt-14 bg-[var(--night)] py-24 text-white sm:py-32">
      <div className="mx-auto max-w-[1080px] px-5">
        <div className="reveal mx-auto max-w-[720px] text-center">
          <p className="text-[17px] font-semibold text-[#6FA0FF]">Espace éditeur</p>
          <h2 className="headline mt-2 text-[40px] sm:text-[56px]">
            Tout ce qu’il faut.
            <br />
            <span className="text-white/45">Rien de plus.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-[52ch] text-[19px] leading-relaxed text-white/65">
            L’outil des rédacteurs de la LLB pour écrire, programmer et publier les méditations de l’année.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-6">
          {/* Rédiger */}
          <BentoCard className="md:col-span-4" icon={<BookOpen className="size-5" />} title="Rédigez" text="Un éditeur guidé, étape par étape, qui garantit la structure de chaque méditation.">
            <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <div className="flex gap-2">
                {STEPS.map((s, i) => (
                  <span
                    key={s.name}
                    className={`rounded-full px-3 py-1 text-[12px] font-medium ${
                      i === 2 ? 'bg-white text-[var(--night)]' : 'bg-white/[0.06] text-white/55'
                    }`}
                  >
                    {s.name}
                  </span>
                ))}
              </div>
              <p className="mt-5 text-[13px] font-semibold uppercase tracking-wider text-white/40">Médite</p>
              <p className="mt-2 text-[17px] leading-relaxed text-white/85">
                Qu’est-ce qui, aujourd’hui, obscurcit ton chemin ? La Parole ne promet pas d’éclairer toute la route
                <span className="ml-0.5 inline-block h-5 w-[2px] translate-y-1 animate-pulse bg-[#6FA0FF]" />
              </p>
            </div>
          </BentoCard>

          {/* Planifier */}
          <BentoCard className="md:col-span-2" icon={<CalendarDays className="size-5" />} title="Planifiez" text="Un calendrier de 365 jours.">
            <div className="mt-8">
              <p className="mb-3 text-[13px] font-semibold text-white/60">Novembre</p>
              <div className="grid grid-cols-7 gap-1.5">
                {Array.from({ length: 28 }, (_, i) => i + 1).map((d) => (
                  <span
                    key={d}
                    className={`grid aspect-square place-items-center rounded-lg text-[11px] font-medium ${
                      PUBLISHED.has(d)
                        ? 'bg-[#3C76F1] text-white'
                        : SCHEDULED.has(d)
                          ? 'bg-white/[0.1] text-white/85'
                          : 'text-white/30'
                    }`}
                  >
                    {d}
                  </span>
                ))}
              </div>
            </div>
          </BentoCard>

          {/* Publier */}
          <BentoCard className="md:col-span-3" icon={<Send className="size-5" />} title="Publiez" text="À l’heure dite, la méditation arrive dans l’app de milliers de jeunes.">
            <div className="mt-8 flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <div>
                <p className="text-[15px] font-semibold">Mardi 3 novembre</p>
                <p className="text-[13px] text-white/50">Programmée · 05:00 GMT</p>
              </div>
              <span className="flex items-center gap-1.5 rounded-full bg-[#1DB954]/15 px-3 py-1 text-[12px] font-semibold text-[#4ADE80]">
                <span className="size-1.5 rounded-full bg-[#4ADE80]" /> Prête
              </span>
            </div>
          </BentoCard>

          {/* Mesurer */}
          <BentoCard className="md:col-span-3" icon={<BarChart3 className="size-5" />} title="Mesurez" text="Lectures, écoutes et fidélité, pays par pays.">
            <div className="mt-8 flex h-[76px] items-end gap-2" aria-hidden>
              {[40, 55, 48, 70, 62, 85, 78, 92, 74, 100, 88, 96].map((h, i) => (
                <span
                  key={i}
                  className={`flex-1 rounded-t-md ${i === 11 ? 'bg-[#3C76F1]' : 'bg-white/[0.12]'}`}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </BentoCard>
        </div>
      </div>
    </section>
  )
}

function BentoCard({
  className = '',
  icon,
  title,
  text,
  children,
}: {
  className?: string
  icon: React.ReactNode
  title: string
  text: string
  children?: React.ReactNode
}) {
  return (
    <article
      className={`reveal rounded-[28px] border border-white/[0.08] bg-gradient-to-b from-white/[0.07] to-white/[0.02] p-7 sm:p-8 ${className}`}
    >
      <span className="grid size-10 place-items-center rounded-xl bg-white/[0.08] text-[#6FA0FF]">{icon}</span>
      <h3 className="mt-5 text-[24px] font-semibold tracking-tight">{title}</h3>
      <p className="mt-1.5 text-[15px] leading-relaxed text-white/55">{text}</p>
      {children}
    </article>
  )
}

/* ------------------------------------------------------------------ */
/*  Verset                                                             */
/* ------------------------------------------------------------------ */

function Verse() {
  return (
    <section aria-label="Verset" className="py-28 sm:py-36">
      <figure className="reveal mx-auto max-w-[900px] px-5 text-center">
        <blockquote className="font-serif text-[32px] italic leading-[1.25] tracking-tight sm:text-[48px]">
          « Ta parole est une lampe à mes pieds, et une lumière sur mon sentier. »
        </blockquote>
        <figcaption className="mt-6 text-[15px] font-medium text-[var(--ink-3)]">Psaume 119:105</figcaption>
      </figure>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  CTA final                                                          */
/* ------------------------------------------------------------------ */

function FinalCta() {
  return (
    <section className="px-5 pb-24 sm:pb-32">
      <div className="reveal relative mx-auto max-w-[1080px] overflow-hidden rounded-[36px] bg-gradient-to-br from-[#3C76F1] to-[#1F4FC2] px-6 py-16 text-center text-white sm:py-24">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 size-[380px] rounded-full bg-[#10CFC9]/30 blur-3xl"
        />
        <h2 className="headline relative text-[36px] sm:text-[52px]">
          La méditation de demain
          <br />
          commence aujourd’hui.
        </h2>
        <p className="relative mx-auto mt-4 max-w-[40ch] text-[17px] text-white/80 sm:text-[19px]">
          Connectez-vous à l’espace éditeur pour écrire, relire et programmer.
        </p>
        <Link
          id="final-cta-connexion"
          href="/connexion"
          className="group relative mt-9 inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 text-[17px] font-medium text-[#1F4FC2] transition-transform hover:scale-[1.02] active:scale-[0.98]"
        >
          <Play className="size-4 fill-current" />
          Commencer à écrire
        </Link>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Footer                                                             */
/* ------------------------------------------------------------------ */

function Footer() {
  return (
    <footer className="border-t border-[var(--hairline)] py-8">
      <div className="mx-auto flex max-w-[1080px] flex-col gap-3 px-5 text-[12px] text-[var(--ink-3)] sm:flex-row sm:items-center sm:justify-between">
        <p>
          <span className="font-semibold text-[var(--ink-2)]">RDV The App</span> — une production de la Ligue pour la
          Lecture de la Bible.
        </p>
        <p>© {new Date().getFullYear()} LLB. Tous droits réservés.</p>
      </div>
    </footer>
  )
}
