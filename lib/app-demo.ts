/**
 * Contenus de démonstration du prototype de l'application du jeune (/application).
 * Aucune donnée réelle : tout est fictif et reste dans le navigateur.
 */

export const VISION_COUNTRIES = [
  'Bénin',
  'Burkina Faso',
  'Cameroun',
  'Congo',
  'Côte d’Ivoire',
  'Gabon',
  'Guinée',
  'Madagascar',
  'Mali',
  'Niger',
  'RD Congo',
  'Sénégal',
  'Tchad',
  'Togo',
] as const

export const TODAY = {
  dateLabel: 'Mardi 12 janvier',
  dayOfYear: 12,
  title: 'Rester branché',
  teaser:
    'Tu cours partout et tu te sens vide ? Jésus ne te demande pas d’en faire plus. Il t’invite à rester près de lui.',
  image: '/hero-dawn-bg.jpg',
  reference: 'Jean 15.1-8',
  version: 'Segond 21',
  youthToday: '3 412',
  baseStreak: 11,
  pause: {
    intro:
      'Pose ton téléphone un instant. Respire lentement. Ce rendez-vous est entre toi et Dieu : rien ne presse.',
    prayer:
      'Seigneur, me voici ce matin. Calme mon esprit agité et ouvre mon cœur à ta Parole. Amen.',
    song: { title: 'Je viens à toi · piano doux', size: '1,2 Mo', duration: '2:40' },
  },
  context:
    'Jésus parle à ses disciples juste avant la croix. Avec l’image familière de la vigne, il leur montre que porter du fruit ne dépend pas de l’agitation, mais du lien avec lui.',
  verses: [
    { n: 1, text: 'C’est moi qui suis le vrai cep, et mon Père est le vigneron.' },
    {
      n: 2,
      text: 'Tout sarment qui est en moi et qui ne porte pas de fruit, il l’enlève ; et tout sarment qui porte du fruit, il l’émonde afin qu’il porte encore plus de fruit.',
    },
    { n: 3, text: 'Déjà vous êtes purs, à cause de la parole que je vous ai annoncée.' },
    {
      n: 4,
      text: 'Demeurez en moi et je demeurerai en vous. Tout comme le sarment ne peut pas porter de fruit par lui-même, sans demeurer attaché au cep, vous non plus vous ne le pouvez pas, si vous ne demeurez pas en moi.',
    },
    {
      n: 5,
      text: 'Je suis le cep, vous êtes les sarments. Celui qui demeure en moi et en qui je demeure porte beaucoup de fruit, car sans moi vous ne pouvez rien faire.',
    },
    {
      n: 6,
      text: 'Si quelqu’un ne demeure pas en moi, il est jeté dehors comme le sarment et il sèche ; puis on ramasse les sarments, on les jette au feu et ils brûlent.',
    },
    {
      n: 7,
      text: 'Si vous demeurez en moi et que mes paroles demeurent en vous, demandez ce que vous voudrez et cela vous sera accordé.',
    },
    {
      n: 8,
      text: 'Ce qui manifeste la gloire de mon Père, c’est que vous portiez beaucoup de fruit et que vous soyez mes disciples.',
    },
  ],
  questions: [
    'Dans quel domaine de ta vie essaies-tu de « porter du fruit » par tes propres forces ?',
    'Concrètement, à quoi ressemblerait « demeurer » en Jésus dans ta journée d’aujourd’hui ?',
  ],
  commentary: {
    excerpt:
      'Un sarment ne fait aucun effort pour produire du raisin : il reste simplement attaché au cep, et la sève fait le reste.',
    full: [
      'Un sarment ne fait aucun effort pour produire du raisin : il reste simplement attaché au cep, et la sève fait le reste. Jésus ne dit pas « travaillez plus », il dit « demeurez ».',
      'Pour un jeune qui jongle entre les cours, la famille, le travail et l’église, c’est une libération : la fécondité ne vient pas de l’agitation, mais de la communion. Le Père qui émonde n’est pas un juge, c’est un vigneron qui prend soin de sa vigne.',
    ],
    bookPage: 42,
  },
  challenge:
    'Avant ta première activité importante de la journée, prends 30 secondes pour dire : « Jésus, je reste branché à toi dans ce moment. »',
  finalPrayer:
    'Père, merci d’être le vigneron de ma vie. Même quand la taille est inconfortable, je choisis de te faire confiance. Aide-moi à demeurer en toi aujourd’hui. Amen.',
}

export type ArchiveItem = {
  id: string
  date: string
  title: string
  reference: string
  status: 'done' | 'missed'
}

export const ARCHIVES: ArchiveItem[] = [
  { id: 'a11', date: 'Lun. 11 janv.', title: 'La paix au milieu du bruit', reference: 'Jean 14.27', status: 'done' },
  { id: 'a10', date: 'Dim. 10 janv.', title: 'Un cœur qui écoute', reference: '1 Samuel 3.1-10', status: 'done' },
  { id: 'a09', date: 'Sam. 9 janv.', title: 'Le pain de chaque jour', reference: 'Matthieu 6.9-13', status: 'missed' },
  { id: 'a08', date: 'Ven. 8 janv.', title: 'Courage, lève-toi', reference: 'Josué 1.1-9', status: 'done' },
  { id: 'a07', date: 'Jeu. 7 janv.', title: 'Les mains ouvertes', reference: 'Actes 3.1-10', status: 'done' },
  { id: 'a06', date: 'Mer. 6 janv.', title: 'Une lumière pour le chemin', reference: 'Psaume 119.105', status: 'missed' },
  { id: 'a05', date: 'Mar. 5 janv.', title: 'Choisir aujourd’hui', reference: 'Josué 24.14-15', status: 'done' },
  { id: 'a04', date: 'Lun. 4 janv.', title: 'Bâtir sur le roc', reference: 'Matthieu 7.24-27', status: 'done' },
  { id: 'a03', date: 'Dim. 3 janv.', title: 'Le Dieu qui voit', reference: 'Genèse 16.7-13', status: 'done' },
  { id: 'a02', date: 'Sam. 2 janv.', title: 'Tout est nouveau', reference: '2 Corinthiens 5.17', status: 'done' },
  { id: 'a01', date: 'Ven. 1er janv.', title: 'Un nouveau départ', reference: 'Ésaïe 43.18-19', status: 'done' },
]

export const PAST_REFLECTIONS = [
  {
    id: 'r11',
    date: 'Lun. 11 janv.',
    reference: 'Jean 14.27',
    text: 'Avant mon examen, j’ai répété ce verset. Je n’étais pas moins stressé, mais je n’étais plus seul.',
  },
  {
    id: 'r08',
    date: 'Ven. 8 janv.',
    reference: 'Josué 1.1-9',
    text: 'Je repousse depuis des mois une conversation avec mon père. Aujourd’hui, je décide de lui parler.',
  },
]

export const PAST_HIGHLIGHTS = [
  { reference: 'Jean 14.27', text: 'Je vous laisse la paix, je vous donne ma paix.' },
  { reference: 'Josué 1.9', text: 'Fortifie-toi et prends courage ! Ne sois pas effrayé.' },
]

export type ScreenId =
  | 'today'
  | 'pause'
  | 'bible'
  | 'medite'
  | 'vis'
  | 'fin'
  | 'archives'
  | 'journal'
  | 'settings'

/** Notes affichées à côté du téléphone pendant la présentation. */
export const SCREEN_NOTES: Record<
  ScreenId,
  { label: string; promise: string; what: string; ux: string[] }
> = {
  today: {
    label: 'Accueil du jour',
    promise: '« Tu n’es pas seul »',
    what: 'Le jeune arrive directement sur la méditation du jour : image, titre, accroche et un seul bouton.',
    ux: [
      'Une seule action principale : « Commencer ».',
      'La série de jours et le nombre de jeunes donnent envie de revenir.',
      'La méditation est déjà sur le téléphone : elle s’ouvre même sans connexion.',
    ],
  },
  pause: {
    label: '1 · Fais une pause',
    promise: '« Je te guide »',
    what: 'Un temps de calme avant la lecture : silence guidé, chant facultatif, prière d’ouverture.',
    ux: [
      'Silence guidé d’une minute, qu’on peut mettre en pause ou passer.',
      'Le chant est facultatif et sa taille est affichée : on respecte les forfaits.',
      'Rien n’est imposé : le bouton « Continuer » reste toujours disponible.',
    ],
  },
  bible: {
    label: '2 · Lis la Bible',
    promise: '« Je te guide »',
    what: 'Le passage du jour, confortable à lire, verset par verset.',
    ux: [
      'Taille du texte réglable en un geste (Aa).',
      'Toucher un verset le surligne ; il est retrouvé dans le journal.',
      'Le contexte en 15 secondes est replié pour ne pas couper la lecture.',
    ],
  },
  medite: {
    label: '3 · Médite',
    promise: '« Je t’écoute »',
    what: 'Des questions, un espace pour répondre, et le commentaire du jour mis en avant.',
    ux: [
      'La réponse est enregistrée automatiquement sur le téléphone.',
      'Le commentaire n’est plus sauté : il est au cœur de l’écran.',
      'Renvoi vers la page du livre : l’app enrichit le livre, elle ne le remplace pas.',
    ],
  },
  vis: {
    label: '4 · Vis-le',
    promise: '« Je t’aide à tenir »',
    what: 'Un défi concret pour la journée, un rappel doux, et la prière de clôture.',
    ux: [
      'Le jeune choisit de relever le défi : c’est un engagement, pas une consigne.',
      'Il choisit l’heure du rappel, ou aucun rappel.',
      'La prière finale referme le rendez-vous.',
    ],
  },
  fin: {
    label: 'Partager',
    promise: '« Partage la lumière »',
    what: 'La méditation est accomplie : on célèbre la série et on partage en un geste.',
    ux: [
      'Partage pensé d’abord pour WhatsApp, le canal n°1 de notre public.',
      'Une image-verset prête à envoyer : chaque jeune fait connaître le RDV.',
      'La série augmente : la régularité est récompensée.',
    ],
  },
  archives: {
    label: 'Archives',
    promise: '« Je t’aide à tenir »',
    what: 'Toutes les méditations passées, pour rattraper un jour manqué ou revenir sur un thème.',
    ux: [
      'Les jours manqués sont signalés avec une action claire : « Rattraper ».',
      'Recherche par titre ou par passage biblique.',
      'Filtre rapide pour ne voir que les jours à rattraper.',
    ],
  },
  journal: {
    label: 'Mon journal',
    promise: '« Je t’écoute »',
    what: 'L’espace personnel : réflexions, versets surlignés et progression.',
    ux: [
      'Une suite de méditations devient un cheminement dans le temps.',
      'Tout ce que le jeune écrit reste sur son téléphone.',
      'La progression est visible sans être culpabilisante.',
    ],
  },
  settings: {
    label: 'Réglages',
    promise: '« Je te guide »',
    what: 'Des réglages simples et groupés : rappel, lecture, données, pays.',
    ux: [
      'Le rappel quotidien se règle à l’heure choisie par le jeune.',
      'L’économie de données est activée par défaut.',
      'Le pays permet d’adapter la communauté plus tard, sans compte obligatoire.',
    ],
  },
}

export const DEMO_ORDER: ScreenId[] = [
  'today',
  'pause',
  'bible',
  'medite',
  'vis',
  'fin',
  'journal',
  'archives',
  'settings',
]
