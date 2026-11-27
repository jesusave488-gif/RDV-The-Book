/* Contenu du prototype de l'app mobile (front uniquement, aucune donnée réelle).
   La démo se passe le vendredi 4 septembre 2026. */

/* c : chapitre, quand le passage en couvre deux (Colossiens 1.24 – 2.5). */
/* n : numéro, t : texte, c : chapitre (passage sur deux chapitres), h : intertitre de la Bible avant ce verset. */
export type Verse = { n: number; t: string; c?: number; h?: string }

export type Meditation = {
  id: string
  weekday: string // « Jeu. »
  day: number
  monthShort: string // « sept. »
  longDate: string // « Jeudi 3 septembre »
  image: string
  /* Point de la photo gardé visible sur la carte du jour (CSS object-position), par défaut le centre. */
  imageFocus?: string
  passage: string
  version: string
  title: string
  hook: string
  verses: Verse[]
  keyVerse: { ref: string; text: string }
  prayerStart: string
  question: string
  commentary: string
  challenge: string
  prayerEnd: string
  /** Statut initial : faite ou manquée. */
  status: 'done' | 'missed'
  reflection?: string
  challengeDone?: boolean
  /* Étape « Médite » : mot de l'auteur et renvoi au livre. */
  authorWord?: string
  authorVerse?: string
  bookPage?: number
  bookQuestions?: string[]
  /* Prolongement personnel de chaque question (« Et toi ? »), dans le même ordre. */
  bookFollowUps?: string[]
  /* Plusieurs défis le même jour ; `challenge` reste le premier, pour les rappels et les archives. */
  challenges?: { text: string; detail?: string }[]
  /* Étape « Vis-le » : verset court pour l'image à partager. */
  storyVerse?: { text: string; ref: string }
  /* « Fais une pause » : titre de l'encadré (par défaut « Prière du jour »). */
  pauseLabel?: string
  /* « Lis ta Bible » : titre du passage et quelques lignes pour le situer. */
  passageTitle?: string
  passageIntro?: string
  /* Lecture enregistrée, une par version de la Bible (absente tant qu'aucun enregistrement n'existe). */
  audio?: Partial<Record<'LSG' | 'BDS' | 'PDV', { src: string; seconds: number }>>
  /* « Médite » : titres des commentaires à lire dans RDV The Book (à la place du numéro de page). */
  bookTitles?: string[]
}

/* « Choix radical » (vendredi 4 septembre) : l'ancienne méditation du jour, désormais dans les archives. */
const CHOIX_RADICAL: Meditation = {
  id: 'd04',
  weekday: 'Ven.',
  day: 4,
  monthShort: 'sept.',
  longDate: 'Vendredi 4 septembre',
  image: '/app/today-hero.jpg',
  passage: 'Jean 15.1-8',
  version: 'Louis Segond 1910',
  title: 'Choix radical',
  hook: 'Quel est le choix le plus radical que tu aies fait récemment ? Suivre Jésus, c’est parfois accepter de tout réorienter.',
  verses: [
    { n: 1, t: '« Je suis le vrai cep, et mon Père est le vigneron.' },
    { n: 2, t: 'Tout sarment qui, en moi, ne porte pas de fruit, il l’enlève ; tout sarment qui porte du fruit, il le purifie, afin qu’il porte encore plus de fruit.' },
    { n: 3, t: 'Déjà vous êtes purs, à cause de la parole que je vous ai annoncée.' },
    { n: 4, t: 'Demeurez en moi, et je demeurerai en vous. Comme le sarment ne peut de lui-même porter du fruit, s’il ne demeure attaché au cep, ainsi vous ne pouvez pas non plus, si vous ne demeurez en moi.' },
    { n: 5, t: 'Je suis le cep, vous êtes les sarments. Celui qui demeure en moi et en qui je demeure porte beaucoup de fruit, car sans moi vous ne pouvez rien faire.' },
    { n: 6, t: 'Si quelqu’un ne demeure pas en moi, il est jeté dehors, comme le sarment, et il sèche ; puis on ramasse les sarments, on les jette au feu, et ils brûlent.' },
    { n: 7, t: 'Si vous demeurez en moi, et que mes paroles demeurent en vous, demandez ce que vous voudrez, et cela vous sera accordé.' },
    { n: 8, t: 'Si vous portez beaucoup de fruit, c’est ainsi que mon Père sera glorifié, et que vous serez mes disciples. »' },
  ],
  keyVerse: {
    ref: 'Jean 15.5',
    text: 'Je suis le cep, vous êtes les sarments… sans moi vous ne pouvez rien faire.',
  },
  prayerStart: 'Seigneur, me voici ce matin. Calme mon esprit agité et ouvre mon cœur à ta Parole. Amen.',
  question: 'Quel est le choix le plus radical que tu aies fait récemment pour suivre Jésus ?',
  commentary:
    'Un sarment ne fait aucun effort pour produire du raisin : il reste simplement attaché au cep. Suivre Jésus, c’est parfois tout réorienter pour rester branché à lui.',
  challenge: 'Identifie une habitude qui t’éloigne de Jésus et décide aujourd’hui de la tailler.',
  prayerEnd: 'Père, donne-moi le courage des choix radicaux. Aide-moi à demeurer en toi aujourd’hui. Amen.',
  status: 'done',
  authorWord: 'Dieu est le vigneron : il taille pour que tu portes plus de fruit.',
  authorVerse: '« Demeurez en moi, et je demeurerai en vous. »',
  bookPage: 24,
  bookQuestions: ['Quelle habitude Dieu veut-il tailler dans ta vie ?', 'Qu’est-ce qui t’empêche de rester attaché à Jésus ?'],
  storyVerse: { text: '« Je suis le vrai cep… »', ref: 'Jean 15.1' },
}

/* Méditation du jour : « L'appel avant tout », vendredi 1er janvier (texte de l'équipe de rédaction).
   Texte biblique : Louis Segond 1910 (domaine public), fourni par l'équipe ; c'est aussi le texte de la lecture enregistrée. */
export const TODAY: Meditation = {
  id: 'today',
  weekday: 'Ven.',
  day: 1,
  monthShort: 'janv.',
  longDate: 'Vendredi 1er janvier',
  image: '/app/today-paul.jpg',
  imageFocus: 'center',
  passage: 'Colossiens 1.24 – 2.5',
  version: 'Louis Segond 1910',
  title: 'L’appel avant tout',
  hook: 'Enfermé en prison, Paul écrit une lettre… et il y parle de joie. Comment peut-on se réjouir quand tout semble aller mal ?',
  pauseLabel: 'Pour commencer',
  prayerStart:
    'Bonjour, bonne et heureuse année ! Heureux de te retrouver pour cette nouvelle aventure… Que la présence du Seigneur Jésus-Christ soit avec toi en ce vendredi 1er janvier et pendant toute l’année. Prends un moment pour dire à Dieu comment tu commences cette année : avec joie, avec des projets ou peut-être avec des inquiétudes. Il t’écoute.',
  passageTitle: 'La mission de Paul en faveur de l’Église',
  audio: { LSG: { src: '/app/audio/colossiens-1-24-2-5.mp3', seconds: 123 } },
  passageIntro:
    'Paul est en prison. Il écrit aux chrétiens de Colosses, une ville qu’il n’a jamais visitée. Pourtant, il leur parle de ses souffrances et du combat qu’il mène pour eux.',
  verses: [
    { c: 1, n: 24, h: 'Travaux et combats de Paul dans son ministère parmi les païens', t: 'Je me réjouis maintenant dans mes souffrances pour vous ; et ce qui manque aux souffrances de Christ, je l’achève en ma chair, pour son corps, qui est l’Église.' },
    { c: 1, n: 25, t: 'C’est d’elle que j’ai été fait ministre, selon la charge que Dieu m’a donnée auprès de vous, afin que j’annonçasse pleinement la parole de Dieu,' },
    { c: 1, n: 26, t: 'le mystère caché de tout temps et dans tous les âges, mais révélé maintenant à ses saints,' },
    { c: 1, n: 27, t: 'à qui Dieu a voulu faire connaître quelle est la glorieuse richesse de ce mystère parmi les païens, savoir : Christ en vous, l’espérance de la gloire.' },
    { c: 1, n: 28, t: 'C’est lui que nous annonçons, exhortant tout homme, et instruisant tout homme en toute sagesse, afin de présenter à Dieu tout homme, devenu parfait en Christ.' },
    { c: 1, n: 29, t: 'C’est à quoi je travaille, en combattant avec sa force, qui agit puissamment en moi.' },
    { c: 2, n: 1, t: 'Je veux, en effet, que vous sachiez combien est grand le combat que je soutiens pour vous, et pour ceux qui sont à Laodicée, et pour tous ceux qui n’ont pas vu mon visage en la chair,' },
    { c: 2, n: 2, t: 'afin qu’ils aient le cœur rempli de consolation, qu’ils soient unis dans la charité, et enrichis d’une pleine intelligence pour connaître le mystère de Dieu, savoir Christ,' },
    { c: 2, n: 3, t: 'mystère dans lequel sont cachés tous les trésors de la sagesse et de la science.' },
    { c: 2, n: 4, h: 'Avertissements contre les fausses doctrines', t: 'Je dis cela afin que personne ne vous trompe par des discours séduisants.' },
    { c: 2, n: 5, t: 'Car, si je suis absent de corps, je suis avec vous en esprit, voyant avec joie le bon ordre qui règne parmi vous, et la fermeté de votre foi en Christ.' },
  ],
  keyVerse: { ref: 'Colossiens 1.24', text: 'Je me réjouis maintenant dans mes souffrances pour vous.' },
  bookQuestions: ['Que ressent Paul face à ses souffrances (v. 24) ?', 'Pour qui Paul lutte-t-il, et que souhaite-t-il pour eux (2.1-2) ?'],
  bookFollowUps: [
    'Qu’est-ce qui pourrait te rendre joyeux ou te décourager cette année ? Écris en quelques mots ce qui t’aidera à tenir dans les moments difficiles.',
    'Quelle mission Dieu te confie-t-il là où tu es : à l’école, au travail, en famille ?',
  ],
  bookTitles: ['La joie dans la souffrance', 'Porter sa croix'],
  question: 'Qu’est-ce qui pourrait te rendre joyeux ou te décourager cette année ?',
  commentary: 'À lire dans RDV The Book : « La joie dans la souffrance » et comment « Porter sa croix ».',
  challenge: 'Identifie une personne qui traverse des moments difficiles et encourage-la par un message ou une parole.',
  challenges: [
    { text: 'Identifie une personne qui traverse des moments difficiles et encourage-la par un message ou une parole.' },
    {
      text: 'Écris ta « lettre de mission » pour cette année.',
      detail:
        'Sur une feuille, dans ton carnet ou dans une note de ton téléphone, résume en une ou deux phrases ce que tu crois que Dieu t’appelle à vivre. Ajoute un verset qui t’encourage. Garde-la précieusement et relis-la au début de chaque mois.',
    },
  ],
  prayerEnd:
    'Seigneur, je veux commencer l’année en remettant ma vie entre tes mains. Dans la joie ou dans la souffrance, aide-moi à rester proche de toi et à répondre à ton appel. Amen.',
  storyVerse: { text: '« Je me réjouis maintenant dans mes souffrances pour vous. »', ref: 'Colossiens 1.24' },
  status: 'missed',
}

const LSG = 'Louis Segond 1910'

/* Jours précédents, du plus récent au plus ancien. */
export const PAST: Meditation[] = [
  CHOIX_RADICAL,
  {
    id: 'd03',
    weekday: 'Jeu.',
    day: 3,
    monthShort: 'sept.',
    longDate: 'Jeudi 3 septembre',
    image: '/thumb-leaves.png',
    passage: 'Jean 15.1-8',
    version: LSG,
    title: 'Rester attaché au cep',
    hook: 'Tu te sens vide à force de courir ? Jésus ne te demande pas d’en faire plus, mais de rester près de lui.',
    verses: [
      { n: 4, t: 'Demeurez en moi, et je demeurerai en vous. Comme le sarment ne peut de lui-même porter du fruit, s’il ne demeure attaché au cep, ainsi vous ne le pouvez non plus, si vous ne demeurez en moi.' },
      { n: 5, t: 'Je suis le cep, vous êtes les sarments. Celui qui demeure en moi et en qui je demeure porte beaucoup de fruit, car sans moi vous ne pouvez rien faire.' },
    ],
    keyVerse: { ref: 'Jean 15.4', text: 'Demeurez en moi, et je demeurerai en vous.' },
    prayerStart: 'Seigneur, je m’arrête devant toi. Apprends-moi à demeurer en toi. Amen.',
    question: 'Qu’est-ce qui te fait courir au point d’oublier de rester près de Jésus ?',
    commentary: 'Le fruit ne vient pas de l’effort du sarment mais de la sève du cep. Ta journée commence par une connexion, pas par une performance.',
    challenge: 'Avant ta première activité, prends 30 secondes pour dire : « Jésus, je reste branché à toi. »',
    prayerEnd: 'Père, merci d’être le vigneron de ma vie. Garde-moi attaché à toi. Amen.',
    status: 'done',
    reflection: 'Rester attachée au cep, c’est d’abord m’arrêter. Aujourd’hui, j’ai senti que Dieu m’invite à faire une pause.',
    challengeDone: true,
  },
  {
    id: 'd02',
    weekday: 'Mer.',
    day: 2,
    monthShort: 'sept.',
    longDate: 'Mercredi 2 septembre',
    image: '/hero-pastoral-bg.jpg',
    passage: 'Psaume 23',
    version: LSG,
    title: 'Le berger fidèle',
    hook: 'Au milieu du stress de la rentrée, un berger veille sur toi et te conduit vers le repos.',
    verses: [
      { n: 1, t: 'L’Éternel est mon berger : je ne manquerai de rien.' },
      { n: 2, t: 'Il me fait reposer dans de verts pâturages, il me dirige près des eaux paisibles.' },
    ],
    keyVerse: { ref: 'Psaume 23.2', text: 'Il me dirige près des eaux paisibles.' },
    prayerStart: 'Seigneur, mon berger, conduis mes pensées vers ta paix. Amen.',
    question: 'Dans quelle situation as-tu besoin que Dieu te conduise vers le calme ?',
    commentary: 'Le berger ne supprime pas le chemin, il marche devant. Sa présence change la manière de le traverser.',
    challenge: 'Note une inquiétude sur un papier, puis confie-la à Dieu en une phrase.',
    prayerEnd: 'Merci, mon berger, de marcher devant moi aujourd’hui. Amen.',
    status: 'done',
    reflection: 'Il me conduit à des eaux paisibles. Même au milieu du stress, sa présence m’apaise.',
    challengeDone: true,
  },
  {
    id: 'd01',
    weekday: 'Mar.',
    day: 1,
    monthShort: 'sept.',
    longDate: 'Mardi 1er septembre',
    image: '/hero-warm-dawn.jpg',
    passage: 'Romains 12.1-2',
    version: LSG,
    title: 'Un culte vivant',
    hook: 'Ta foi ne s’arrête pas à la porte de l’église : elle se vit dans ton corps, tes choix, ta journée.',
    verses: [
      { n: 1, t: 'Je vous exhorte donc, frères, par les compassions de Dieu, à offrir vos corps comme un sacrifice vivant, saint, agréable à Dieu, ce qui sera de votre part un culte raisonnable.' },
      { n: 2, t: 'Ne vous conformez pas au siècle présent, mais soyez transformés par le renouvellement de l’intelligence.' },
    ],
    keyVerse: { ref: 'Romains 12.2', text: 'Soyez transformés par le renouvellement de l’intelligence.' },
    prayerStart: 'Seigneur, je t’offre cette journée tout entière. Amen.',
    question: 'Dans quel domaine de ta vie as-tu tendance à suivre la foule plutôt que Dieu ?',
    commentary: 'Le culte, ce n’est pas seulement le dimanche : c’est chaque choix que tu poses avec Dieu au milieu de ta vraie vie.',
    challenge: 'Fais aujourd’hui un choix à contre-courant, discrètement, pour honorer Dieu.',
    prayerEnd: 'Renouvelle mes pensées, Seigneur, pour que je reconnaisse ta volonté. Amen.',
    status: 'done',
    reflection: 'Je veux que ma façon d’étudier soit aussi une manière d’honorer Dieu.',
  },
  {
    id: 'd31',
    weekday: 'Lun.',
    day: 31,
    monthShort: 'août',
    longDate: 'Lundi 31 août',
    image: '/thumb-path.png',
    passage: 'Matthieu 6.33',
    version: LSG,
    title: 'Chercher d’abord',
    hook: 'Trop de priorités, pas assez de temps ? Jésus propose un ordre qui remet tout à sa place.',
    verses: [{ n: 33, t: 'Cherchez premièrement le royaume et la justice de Dieu ; et toutes ces choses vous seront données par-dessus.' }],
    keyVerse: { ref: 'Matthieu 6.33', text: 'Cherchez premièrement le royaume et la justice de Dieu.' },
    prayerStart: 'Seigneur, sois ma première pensée ce matin. Amen.',
    question: 'Qu’est-ce qui occupe la première place dans ton agenda cette semaine ?',
    commentary: 'Chercher Dieu d’abord ne retire rien à tes projets : cela leur donne un fondement solide.',
    challenge: 'Ouvre ton agenda et réserve 10 minutes pour Dieu avant tout le reste demain.',
    prayerEnd: 'Je remets mes priorités entre tes mains. Amen.',
    status: 'done',
    reflection: 'J’apprends à remettre mes priorités entre ses mains. Cherchez d’abord le royaume de Dieu…',
  },
  {
    id: 'd30',
    weekday: 'Dim.',
    day: 30,
    monthShort: 'août',
    longDate: 'Dimanche 30 août',
    image: '/hero-warm-hills.jpg',
    passage: 'Psaume 46.11',
    version: LSG,
    title: 'Arrête-toi',
    hook: 'Le bruit autour de toi ne s’arrêtera pas tout seul. Dieu t’invite à faire silence pour le reconnaître.',
    verses: [{ n: 11, t: 'Arrêtez, et sachez que je suis Dieu : je domine sur les nations, je domine sur la terre.' }],
    keyVerse: { ref: 'Psaume 46.11', text: 'Arrêtez, et sachez que je suis Dieu.' },
    prayerStart: 'Seigneur, je fais silence devant toi. Amen.',
    question: 'Quand as-tu pris un vrai moment de silence pour la dernière fois ?',
    commentary: 'S’arrêter n’est pas perdre du temps : c’est se rappeler qui tient le monde.',
    challenge: 'Coupe ton téléphone 15 minutes aujourd’hui et passe-les avec Dieu.',
    prayerEnd: 'Tu es Dieu, et cela me suffit. Amen.',
    status: 'missed',
  },
  {
    id: 'd29',
    weekday: 'Sam.',
    day: 29,
    monthShort: 'août',
    longDate: 'Samedi 29 août',
    image: '/thumb-water.png',
    passage: 'Philippiens 4.6-7',
    version: LSG,
    title: 'La paix qui garde',
    hook: 'L’inquiétude te réveille la nuit ? Paul propose un échange : tes soucis contre la paix de Dieu.',
    verses: [
      { n: 6, t: 'Ne vous inquiétez de rien ; mais en toute chose faites connaître vos besoins à Dieu par des prières et des supplications, avec des actions de grâces.' },
      { n: 7, t: 'Et la paix de Dieu, qui surpasse toute intelligence, gardera vos cœurs et vos pensées en Jésus-Christ.' },
    ],
    keyVerse: { ref: 'Philippiens 4.6', text: 'Ne vous inquiétez de rien.' },
    prayerStart: 'Seigneur, voici ce qui m’inquiète ce matin. Amen.',
    question: 'Quelle inquiétude peux-tu transformer en prière aujourd’hui ?',
    commentary: 'La paix de Dieu ne dépend pas de la solution du problème : elle garde ton cœur pendant que tu attends.',
    challenge: 'Remercie Dieu pour trois choses précises avant de dormir.',
    prayerEnd: 'Garde mon cœur dans ta paix. Amen.',
    status: 'done',
    reflection: 'J’ai déposé mes inquiétudes pour la rentrée. Je dors mieux quand je prie avant.',
    challengeDone: true,
  },
  {
    id: 'd28',
    weekday: 'Ven.',
    day: 28,
    monthShort: 'août',
    longDate: 'Vendredi 28 août',
    image: '/step-4-vis-le.jpg',
    passage: 'Josué 1.9',
    version: LSG,
    title: 'Fortifie-toi',
    hook: 'Un nouveau départ te fait peur ? Dieu ne promet pas un chemin facile, il promet sa présence.',
    verses: [{ n: 9, t: 'Ne t’ai-je pas donné cet ordre : Fortifie-toi et prends courage ? Ne t’effraie point et ne t’épouvante point, car l’Éternel, ton Dieu, est avec toi dans tout ce que tu entreprendras.' }],
    keyVerse: { ref: 'Josué 1.9', text: 'L’Éternel, ton Dieu, est avec toi dans tout ce que tu entreprendras.' },
    prayerStart: 'Seigneur, donne-moi ton courage. Amen.',
    question: 'Quelle décision repousses-tu par peur ?',
    commentary: 'Le courage biblique n’est pas l’absence de peur : c’est avancer en sachant que Dieu marche avec toi.',
    challenge: 'Fais aujourd’hui le premier petit pas de la décision que tu repousses.',
    prayerEnd: 'Merci d’être avec moi dans tout ce que j’entreprends. Amen.',
    status: 'done',
    reflection: 'Je vais enfin parler à mon père de mon orientation.',
  },
  {
    id: 'd27',
    weekday: 'Jeu.',
    day: 27,
    monthShort: 'août',
    longDate: 'Jeudi 27 août',
    image: '/hero-dawn-bg.jpg',
    passage: 'Luc 10.38-42',
    version: LSG,
    title: 'Une seule chose',
    hook: 'Marthe s’agite, Marie écoute. Et toi, aujourd’hui, de quel côté penches-tu ?',
    verses: [
      { n: 41, t: 'Le Seigneur lui répondit : Marthe, Marthe, tu t’inquiètes et tu t’agites pour beaucoup de choses.' },
      { n: 42, t: 'Une seule chose est nécessaire. Marie a choisi la bonne part, qui ne lui sera point ôtée.' },
    ],
    keyVerse: { ref: 'Luc 10.42', text: 'Une seule chose est nécessaire.' },
    prayerStart: 'Seigneur, je m’assieds à tes pieds pour t’écouter. Amen.',
    question: 'Qu’est-ce qui t’agite au point de ne plus écouter Jésus ?',
    commentary: 'Jésus ne reproche pas à Marthe de servir, mais de s’agiter au point d’oublier l’essentiel.',
    challenge: 'Choisis une tâche à laisser de côté aujourd’hui pour prendre du temps avec Dieu.',
    prayerEnd: 'Apprends-moi à choisir la bonne part. Amen.',
    status: 'missed',
  },
  {
    id: 'd26',
    weekday: 'Mer.',
    day: 26,
    monthShort: 'août',
    longDate: 'Mercredi 26 août',
    image: '/thumb-sunrise.png',
    passage: 'Ésaïe 40.31',
    version: LSG,
    title: 'Des ailes comme l’aigle',
    hook: 'Fatigué avant même que la journée commence ? Dieu renouvelle la force de ceux qui se confient en lui.',
    verses: [{ n: 31, t: 'Mais ceux qui se confient en l’Éternel renouvellent leur force. Ils prennent le vol comme les aigles ; ils courent, et ne se lassent point.' }],
    keyVerse: { ref: 'Ésaïe 40.31', text: 'Ceux qui se confient en l’Éternel renouvellent leur force.' },
    prayerStart: 'Seigneur, renouvelle ma force ce matin. Amen.',
    question: 'Où puises-tu ta force quand tu es à bout ?',
    commentary: 'L’aigle ne bat pas des ailes sans cesse : il se laisse porter par le vent. Se confier, c’est se laisser porter.',
    challenge: 'Envoie un message d’encouragement à un ami fatigué.',
    prayerEnd: 'Porte-moi aujourd’hui, Seigneur. Amen.',
    status: 'done',
    reflection: 'Je me laisse porter au lieu de tout porter seule.',
  },
]

export const ALL_MEDITATIONS: Meditation[] = [TODAY, ...PAST]

/* Valeurs par défaut des étapes Médite / Vis-le pour les jours passés. */
export function stepContent(m: Meditation) {
  const daysAgo = Math.max(0, ALL_MEDITATIONS.indexOf(m))
  return {
    authorWord: m.authorWord ?? m.commentary,
    authorVerse: m.authorVerse ?? `« ${m.keyVerse.text} »`,
    bookPage: m.bookPage ?? 24 - daysAgo,
    bookQuestions: m.bookQuestions ?? [m.question],
    storyVerse: m.storyVerse ?? { text: `« ${m.keyVerse.text} »`, ref: m.keyVerse.ref },
    bookTitles: m.bookTitles,
    bookFollowUps: m.bookFollowUps ?? [],
    challenges: m.challenges ?? ([{ text: m.challenge }] as { text: string; detail?: string }[]),
  }
}

export function findMeditation(id: string) {
  return ALL_MEDITATIONS.find((m) => m.id === id) ?? TODAY
}

/* ---------------- Journal ---------------- */

export type JournalEntry = {
  id: string
  medId?: string
  weekday: string
  day: number
  month: 'Janvier 2027' | 'Septembre 2026' | 'Août 2026'
  ref: string
  quote: string
  body: string
  chip?: { kind: 'audio'; duration: string; src?: string } | { kind: 'challenge' }
  /* Réponses aux questions de RDV The Book (étape Médite). */
  answers?: { question: string; answer: string }[]
  bookPage?: number
  /* Versets surlignés ou gardés pendant « Lis ta Bible » : ils rejoignent la réflexion du jour. */
  verses?: { ref: string; text: string }[]
}

export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: 'j1',
    verses: [{ ref: 'Jean 15.5', text: 'Je suis le cep, vous êtes les sarments… sans moi vous ne pouvez rien faire.' }],
    medId: 'd03',
    weekday: 'Jeu.',
    day: 3,
    month: 'Septembre 2026',
    ref: 'Jean 15.1-8',
    quote: 'Rester attachée au cep, c’est d’abord m’arrêter.',
    body: 'Aujourd’hui, j’ai senti que Dieu m’invite à faire une pause. Rester connectée à Lui change ma façon de voir ma journée.',
    chip: { kind: 'audio', duration: '0:42' },
  },
  {
    id: 'j2',
    verses: [{ ref: 'Psaume 23.2', text: 'Il me dirige près des eaux paisibles.' }],
    medId: 'd02',
    weekday: 'Mer.',
    day: 2,
    month: 'Septembre 2026',
    ref: 'Psaume 23',
    quote: 'Il me conduit à des eaux paisibles.',
    body: 'Même au milieu du stress, Sa présence m’apaise. Je veux me souvenir que je ne marche pas seule.',
    chip: { kind: 'challenge' },
  },
  {
    id: 'j3',
    verses: [{ ref: 'Matthieu 6.33', text: 'Cherchez premièrement le royaume et la justice de Dieu.' }],
    medId: 'd31',
    weekday: 'Lun.',
    day: 31,
    month: 'Août 2026',
    ref: 'Matthieu 6.33',
    quote: 'Cherchez d’abord le royaume de Dieu…',
    body: 'J’apprends à remettre mes priorités entre Ses mains, à commencer par mes révisions.',
  },
  {
    id: 'j4',
    verses: [{ ref: 'Philippiens 4.6', text: 'Ne vous inquiétez de rien.' }],
    medId: 'd29',
    weekday: 'Sam.',
    day: 29,
    month: 'Août 2026',
    ref: 'Philippiens 4.6-7',
    quote: 'Ne vous inquiétez de rien.',
    body: 'J’ai déposé mes inquiétudes pour la rentrée. Je dors mieux quand je prie avant.',
    chip: { kind: 'challenge' },
  },
  {
    id: 'j5',
    verses: [{ ref: 'Josué 1.9', text: 'L’Éternel, ton Dieu, est avec toi dans tout ce que tu entreprendras.' }],
    medId: 'd28',
    weekday: 'Ven.',
    day: 28,
    month: 'Août 2026',
    ref: 'Josué 1.9',
    quote: 'Fortifie-toi et prends courage.',
    body: 'Je vais enfin parler à mon père de mon orientation.',
    chip: { kind: 'audio', duration: '1:05' },
  },
]

export type Prayer = {
  id: string
  title: string
  detail: string
  since: string
  answered: boolean
  /* Message du mur quand la prière est partagée. */
  postId?: string
}

export const PRAYERS: Prayer[] = [
  { id: 'p1', title: 'La santé de ma mère', detail: 'Qu’elle se remette vite de son opération.', since: 'Depuis 3 semaines', answered: false },
  { id: 'p2', title: 'Mon frère Joël', detail: 'Qu’il trouve sa place à l’université.', since: 'Depuis 5 jours', answered: false },
  { id: 'p3', title: 'Mes examens de juin', detail: 'Réussis avec mention. Merci Seigneur !', since: 'Exaucée le 12 juillet', answered: true },
  { id: 'p4', title: 'Trouver un stage', detail: 'Stage obtenu à Abidjan pour septembre.', since: 'Exaucée le 20 août', answered: true },
  { id: 'p5', title: 'La paix avec ma cousine', detail: 'Nous nous sommes réconciliées.', since: 'Exaucée le 2 août', answered: true },
]

export const SAVED_VERSES = [
  { ref: 'Jean 15.5', text: 'Je suis le cep, vous êtes les sarments… sans moi vous ne pouvez rien faire.', date: 'Jeu. 3 sept.' },
  { ref: 'Psaume 23.2', text: 'Il me dirige près des eaux paisibles.', date: 'Mer. 2 sept.' },
  { ref: 'Matthieu 6.33', text: 'Cherchez premièrement le royaume et la justice de Dieu.', date: 'Lun. 31 août' },
  { ref: 'Philippiens 4.6', text: 'Ne vous inquiétez de rien.', date: 'Sam. 29 août' },
  { ref: 'Josué 1.9', text: 'L’Éternel, ton Dieu, est avec toi dans tout ce que tu entreprendras.', date: 'Ven. 28 août' },
]

/* ---------------- Communauté ---------------- */

export type CountryId =
  | 'benin' | 'togo' | 'ci' | 'rdc' | 'cameroun' | 'burkina' | 'senegal'
  | 'gabon' | 'congo' | 'guinee' | 'mali' | 'niger' | 'tchad' | 'madagascar'

export const COUNTRIES: { id: CountryId; name: string; city: string; youth: string; dial: string; ligue: string }[] = [
  { id: 'benin', name: 'Bénin', city: 'Cotonou', youth: '1 920', dial: '+229', ligue: 'du Bénin' },
  { id: 'togo', name: 'Togo', city: 'Lomé', youth: '1 240', dial: '+228', ligue: 'du Togo' },
  { id: 'ci', name: 'Côte d’Ivoire', city: 'Abidjan', youth: '3 410', dial: '+225', ligue: 'de Côte d’Ivoire' },
  { id: 'rdc', name: 'RDC', city: 'Kinshasa', youth: '2 870', dial: '+243', ligue: 'de la RDC' },
  { id: 'cameroun', name: 'Cameroun', city: 'Yaoundé', youth: '2 150', dial: '+237', ligue: 'du Cameroun' },
  { id: 'burkina', name: 'Burkina Faso', city: 'Ouagadougou', youth: '1 640', dial: '+226', ligue: 'du Burkina Faso' },
  { id: 'senegal', name: 'Sénégal', city: 'Dakar', youth: '1 410', dial: '+221', ligue: 'du Sénégal' },
  { id: 'madagascar', name: 'Madagascar', city: 'Antananarivo', youth: '1 060', dial: '+261', ligue: 'de Madagascar' },
  { id: 'congo', name: 'Congo', city: 'Brazzaville', youth: '940', dial: '+242', ligue: 'du Congo' },
  { id: 'guinee', name: 'Guinée', city: 'Conakry', youth: '880', dial: '+224', ligue: 'de Guinée' },
  { id: 'mali', name: 'Mali', city: 'Bamako', youth: '760', dial: '+223', ligue: 'du Mali' },
  { id: 'gabon', name: 'Gabon', city: 'Libreville', youth: '620', dial: '+241', ligue: 'du Gabon' },
  { id: 'niger', name: 'Niger', city: 'Niamey', youth: '540', dial: '+227', ligue: 'du Niger' },
  { id: 'tchad', name: 'Tchad', city: 'N’Djamena', youth: '480', dial: '+235', ligue: 'du Tchad' },
]

/* « 1 jour », « 8 jours » */
export const daysLabel = (n: number) => `${n} jour${n > 1 ? 's' : ''}`

export type PrayerPost = {
  id: string
  author: string
  country: string
  time: string
  avatar?: string
  text: string
  count: number
  prayed: boolean
  /* Message écrit par la personne connectée, lié à sa prière du journal. */
  mine?: boolean
  prayerId?: string
  answered?: boolean
  /* Réactions des jeunes (appui long sur le message), et celle de la personne connectée. */
  reactions?: Record<string, number>
  myReaction?: string
}

export const POSTS: PrayerPost[] = [
  { id: 'e1', author: 'Esther', country: 'Cameroun', time: 'il y a 2 h', avatar: '/app/avatar-esther.jpg', text: 'Priez pour mes examens de lundi, j’ai peur. 🙏', count: 48, prayed: false, reactions: { '💪': 9, '❤️': 6, '🤗': 3 } },
  { id: 'e2', author: 'Kevin', country: 'RDC', time: 'il y a 5 h', avatar: '/app/avatar-kevin.jpg', text: 'Merci pour vos prières, mon père va mieux !', count: 112, prayed: true, reactions: { '🙌': 31, '❤️': 18 } },
  { id: 'e3', author: 'Aïcha', country: 'Sénégal', time: 'il y a 7 h', text: 'Je commence un nouveau travail demain. Priez pour que je sois une lumière là-bas.', count: 36, prayed: false },
  { id: 'e4', author: 'Fidèle', country: 'Burkina Faso', time: 'hier', text: 'Pour ma petite sœur malade, merci de prier avec nous.', count: 74, prayed: false },
  { id: 'e5', author: 'Prisca', country: 'Bénin', time: 'il y a 1 h', text: 'Je passe mon concours d’entrée à l’université samedi. Merci de prier pour moi.', count: 22, prayed: false },
  { id: 'e6', author: 'Komi', country: 'Togo', time: 'il y a 3 h', text: 'Priez pour notre groupe de jeunes à Lomé, nous voulons inviter nos amis.', count: 31, prayed: false },
  { id: 'e7', author: 'Marie-Ange', country: 'Côte d’Ivoire', time: 'il y a 4 h', text: 'Je cherche un emploi depuis six mois. Priez pour que je garde confiance.', count: 57, prayed: false },
  { id: 'e8', author: 'Lionel', country: 'Gabon', time: 'il y a 6 h', text: 'Pour la réconciliation avec mon père, merci de prier avec moi.', count: 19, prayed: false },
  { id: 'e9', author: 'Exaucé', country: 'Congo', time: 'il y a 8 h', text: 'Priez pour la santé de ma grand-mère à Brazzaville.', count: 28, prayed: false },
  { id: 'e10', author: 'Mariama', country: 'Guinée', time: 'il y a 9 h', text: 'Je commence ma formation la semaine prochaine. Priez pour moi.', count: 16, prayed: false },
  { id: 'e11', author: 'David', country: 'Mali', time: 'hier', text: 'Priez pour la paix dans ma ville et pour ma famille.', count: 63, prayed: false },
  { id: 'e12', author: 'Ruth', country: 'Niger', time: 'hier', text: 'Merci de prier pour mes études, je veux rester fidèle.', count: 14, prayed: false },
  { id: 'e13', author: 'Josué', country: 'Tchad', time: 'hier', text: 'Priez pour que je trouve les moyens de payer ma scolarité.', count: 25, prayed: false },
  { id: 'e14', author: 'Hanta', country: 'Madagascar', time: 'hier', text: 'Priez pour notre église à Antananarivo et pour les jeunes qui la rejoignent.', count: 33, prayed: false },
]

export const TESTIMONIES = [
  { id: 't1', image: '/app/temoignage-1.jpg', quote: '“Comment RDV a transformé ma vie de prière au campus”', author: 'Grâce · Togo', duration: '1:24' },
  { id: 't2', image: '/app/temoignage-2.jpg', quote: '“Une nouvelle façon de marcher avec Dieu”', author: 'Samuel · Côte d’Ivoire', duration: '0:58' },
  { id: 't3', image: '/hero-youth-meditation.jpg', quote: '“J’ai trouvé une famille de jeunes croyants”', author: 'Joël · Bénin', duration: '1:12' },
]
