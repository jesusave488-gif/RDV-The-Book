export interface NationalCommunity {
  id: string
  name: string
  shortName: string
  flag: string
  pinCode: string
  activeYouthToday: number
  completionRate: number
  nationalTeamName: string
  whatsappNumber: string
  cities: string[]
}

export const NATIONAL_COMMUNITIES: NationalCommunity[] = [
  {
    id: 'global',
    name: 'Panafricain (Consolidé 14 Pays)',
    shortName: 'Tous les 14 pays',
    flag: '🌍',
    pinCode: '0000',
    activeYouthToday: 3240,
    completionRate: 88,
    nationalTeamName: 'Coordination Régionale LLB Afrique',
    whatsappNumber: '+229 97 00 12 34',
    cities: ['Cotonou', 'Abidjan', 'Kinshasa', 'Yaoundé', 'Lomé', 'Dakar'],
  },
  {
    id: 'benin',
    name: 'Communauté RDV Bénin',
    shortName: 'Bénin',
    flag: '🇧🇯',
    pinCode: '2290',
    activeYouthToday: 380,
    completionRate: 91,
    nationalTeamName: 'Secrétariat National LLB Bénin (Cotonou)',
    whatsappNumber: '+229 97 00 12 34',
    cities: ['Cotonou', 'Porto-Novo', 'Parakou', 'Abomey-Calavi'],
  },
  {
    id: 'cote-ivoire',
    name: 'Communauté RDV Côte d’Ivoire',
    shortName: 'Côte d’Ivoire',
    flag: '🇨🇮',
    pinCode: '2250',
    activeYouthToday: 490,
    completionRate: 93,
    nationalTeamName: 'Ligue pour la Lecture de la Bible Côte d’Ivoire (Abidjan)',
    whatsappNumber: '+225 07 48 00 00',
    cities: ['Abidjan', 'Bouaké', 'Yamoussoukro', 'San Pedro'],
  },
  {
    id: 'rdc',
    name: 'Communauté RDV RD Congo',
    shortName: 'RDC',
    flag: '🇨🇩',
    pinCode: '2430',
    activeYouthToday: 510,
    completionRate: 86,
    nationalTeamName: 'Centre LLB RDC (Kinshasa & Lubumbashi)',
    whatsappNumber: '+243 81 50 00 00',
    cities: ['Kinshasa', 'Lubumbashi', 'Goma', 'Kisangani'],
  },
  {
    id: 'cameroun',
    name: 'Communauté RDV Cameroun',
    shortName: 'Cameroun',
    flag: '🇨🇲',
    pinCode: '2370',
    activeYouthToday: 340,
    completionRate: 89,
    nationalTeamName: 'Secrétariat National LLB Cameroun (Yaoundé & Douala)',
    whatsappNumber: '+237 6 77 00 00',
    cities: ['Yaoundé', 'Douala', 'Bafoussam', 'Garoua'],
  },
  {
    id: 'togo',
    name: 'Communauté RDV Togo',
    shortName: 'Togo',
    flag: '🇹🇬',
    pinCode: '2280',
    activeYouthToday: 260,
    completionRate: 90,
    nationalTeamName: 'Siège LLB Togo (Lomé)',
    whatsappNumber: '+228 90 20 00 00',
    cities: ['Lomé', 'Kara', 'Kpalimé', 'Atakpamé', 'Sokodé'],
  },
  {
    id: 'senegal',
    name: 'Communauté RDV Sénégal',
    shortName: 'Sénégal',
    flag: '🇸🇳',
    pinCode: '2210',
    activeYouthToday: 180,
    completionRate: 85,
    nationalTeamName: 'Bureau LLB Sénégal (Dakar)',
    whatsappNumber: '+221 77 10 00 00',
    cities: ['Dakar', 'Thiès', 'Saint-Louis', 'Mbour'],
  },
  {
    id: 'burkina',
    name: 'Communauté RDV Burkina Faso',
    shortName: 'Burkina Faso',
    flag: '🇧🇫',
    pinCode: '2260',
    activeYouthToday: 210,
    completionRate: 88,
    nationalTeamName: 'Ligue LLB Burkina Faso (Ouagadougou)',
    whatsappNumber: '+226 70 30 00 00',
    cities: ['Ouagadougou', 'Bobo-Dioulasso', 'Koudougou'],
  },
  {
    id: 'guinee',
    name: 'Communauté RDV Guinée',
    shortName: 'Guinée',
    flag: '🇬🇳',
    pinCode: '2240',
    activeYouthToday: 140,
    completionRate: 84,
    nationalTeamName: 'Coordination LLB Guinée (Conakry)',
    whatsappNumber: '+224 62 20 00 00',
    cities: ['Conakry', 'Kindia', 'Labé', 'Nzérékoré'],
  },
  {
    id: 'gabon',
    name: 'Communauté RDV Gabon',
    shortName: 'Gabon',
    flag: '🇬🇦',
    pinCode: '2410',
    activeYouthToday: 155,
    completionRate: 87,
    nationalTeamName: 'Ligue LLB Gabon (Libreville)',
    whatsappNumber: '+241 77 40 00 00',
    cities: ['Libreville', 'Port-Gentil', 'Franceville'],
  },
  {
    id: 'congo',
    name: 'Communauté RDV Congo',
    shortName: 'Congo-Brazzaville',
    flag: '🇨🇬',
    pinCode: '2420',
    activeYouthToday: 175,
    completionRate: 86,
    nationalTeamName: 'Siège LLB Congo (Brazzaville & Pointe-Noire)',
    whatsappNumber: '+242 06 60 00 00',
    cities: ['Brazzaville', 'Pointe-Noire', 'Dolisie'],
  },
  {
    id: 'mali',
    name: 'Communauté RDV Mali',
    shortName: 'Mali',
    flag: '🇲🇱',
    pinCode: '2230',
    activeYouthToday: 120,
    completionRate: 83,
    nationalTeamName: 'Liaison LLB Mali (Bamako)',
    whatsappNumber: '+223 76 50 00 00',
    cities: ['Bamako', 'Sikasso', 'Ségou'],
  },
  {
    id: 'tchad',
    name: 'Communauté RDV Tchad',
    shortName: 'Tchad',
    flag: '🇹🇩',
    pinCode: '2350',
    activeYouthToday: 135,
    completionRate: 84,
    nationalTeamName: 'Secrétariat LLB Tchad (N’Djamena)',
    whatsappNumber: '+235 66 70 00 00',
    cities: ['N’Djamena', 'Moundou', 'Sarh'],
  },
  {
    id: 'madagascar',
    name: 'Communauté RDV Madagascar',
    shortName: 'Madagascar',
    flag: '🇲🇬',
    pinCode: '2610',
    activeYouthToday: 95,
    completionRate: 81,
    nationalTeamName: 'Centre LLB Antananarivo',
    whatsappNumber: '+261 34 00 00 00',
    cities: ['Antananarivo', 'Toamasina', 'Fianarantsoa'],
  },
  {
    id: 'niger',
    name: 'Communauté RDV Niger',
    shortName: 'Niger',
    flag: '🇳🇪',
    pinCode: '2270',
    activeYouthToday: 80,
    completionRate: 82,
    nationalTeamName: 'Mission LLB Niger (Niamey)',
    whatsappNumber: '+227 96 90 00 00',
    cities: ['Niamey', 'Maradi', 'Zinder'],
  },
]

export interface PastoralPrayerRequest {
  id: string
  author: string
  age: number
  city: string
  country: string
  countryId: string
  flag: string
  phone: string
  subject: string
  dateSubmitted: string
  isHandled: boolean
  prayedByTeam: boolean
  transmittedToNationalLigue: boolean
  nationalLigueWhatsApp: string
}

export interface PublicContribution {
  id: string
  author: string
  age: number
  city: string
  country: string
  countryId: string
  flag: string
  kind: 'reflection' | 'testimony' | 'prayer'
  stepTitle: string
  meditationTitle: string
  meditationDate: string
  content: string
  status: 'pending' | 'approved'
  isSpotlight?: boolean
  prayerCount?: number
  dateSubmitted: string
}

export const INITIAL_PASTORAL_REQUESTS: PastoralPrayerRequest[] = [
  {
    id: 'p1',
    author: 'Samuel Agossou',
    age: 20,
    city: 'Cotonou',
    country: 'Bénin',
    countryId: 'benin',
    flag: '🇧🇯',
    phone: '+229 97 12 34 56',
    nationalLigueWhatsApp: '+229 97 00 12 34',
    subject:
      'Je traverse un doute profond par rapport à mes études universitaires et ma foi. J’aimerais être soutenu dans la prière par l’équipe de la Ligue au Bénin.',
    dateSubmitted: 'Il y a 35 min',
    isHandled: false,
    prayedByTeam: false,
    transmittedToNationalLigue: false,
  },
  {
    id: 'p2',
    author: 'Grace Kouamé',
    age: 22,
    city: 'Abidjan',
    country: 'Côte d’Ivoire',
    countryId: 'cote-ivoire',
    flag: '🇨🇮',
    phone: '+225 07 48 11 22',
    nationalLigueWhatsApp: '+225 07 48 00 00',
    subject:
      'Ma mère est hospitalisée depuis 3 jours. Priez pour sa guérison et que Dieu fortifie notre famille.',
    dateSubmitted: 'Il y a 2h',
    isHandled: true,
    prayedByTeam: true,
    transmittedToNationalLigue: true,
  },
  {
    id: 'p3',
    author: 'Gloire Makiese',
    age: 19,
    city: 'Kinshasa',
    country: 'RDC',
    countryId: 'rdc',
    flag: '🇨🇩',
    phone: '+243 81 99 88 77',
    nationalLigueWhatsApp: '+243 81 50 00 00',
    subject:
      'Tentations fortes dans mon entourage et pression du quartier. J’ai besoin des prières de l’équipe de la Ligue pour tenir ferme.',
    dateSubmitted: 'Il y a 4h',
    isHandled: false,
    prayedByTeam: true,
    transmittedToNationalLigue: true,
  },
  {
    id: 'p4',
    author: 'Marcelle N’Dri',
    age: 21,
    city: 'Lomé',
    country: 'Togo',
    countryId: 'togo',
    flag: '🇹🇬',
    phone: '+228 90 44 33 22',
    nationalLigueWhatsApp: '+228 90 20 00 00',
    subject:
      'Recherche de stage après ma licence à Lomé. Je confie mon avenir professionnel à la prière fraternelle de la Ligue.',
    dateSubmitted: 'Hier',
    isHandled: false,
    prayedByTeam: false,
    transmittedToNationalLigue: false,
  },
  {
    id: 'p5',
    author: 'Aristide Zoungrana',
    age: 23,
    city: 'Ouagadougou',
    country: 'Burkina Faso',
    countryId: 'burkina',
    flag: '🇧🇫',
    phone: '+226 70 12 34 56',
    nationalLigueWhatsApp: '+226 70 30 00 00',
    subject:
      'Soutenez-moi dans la prière face aux incertitudes sécuritaires dans ma région natale. Que Dieu garde nos familles dans la paix.',
    dateSubmitted: 'Il y a 1h',
    isHandled: false,
    prayedByTeam: false,
    transmittedToNationalLigue: false,
  },
  {
    id: 'p6',
    author: 'Béatrice Mballa',
    age: 20,
    city: 'Douala',
    country: 'Cameroun',
    countryId: 'cameroun',
    flag: '🇨🇲',
    phone: '+237 6 99 88 77 66',
    nationalLigueWhatsApp: '+237 6 77 00 00',
    subject:
      'Désir de m’engager davantage dans le groupe biblique universitaire à Douala. Priez pour mon courage et mon témoignage.',
    dateSubmitted: 'Il y a 5h',
    isHandled: false,
    prayedByTeam: true,
    transmittedToNationalLigue: true,
  },
]

export const INITIAL_PUBLIC_CONTRIBUTIONS: PublicContribution[] = [
  {
    id: 'c1',
    author: 'Paul Mawuto Mensah',
    age: 22,
    city: 'Lomé',
    country: 'Togo',
    countryId: 'togo',
    flag: '🇹🇬',
    kind: 'testimony',
    stepTitle: 'Étape 4 (Prie & Agis)',
    meditationTitle: 'Choix radical',
    meditationDate: '31 août 2026',
    content:
      'Dans mon quartier à Lomé, j’ai décidé après cette méditation d’abandonner un groupe de jeunes qui m’entraînait dans les jeux d’argent. Ce matin, j’ai partagé mon repas avec un apprenti mécanicien. La paix dans mon cœur n’a pas de prix.',
    status: 'approved',
    isSpotlight: true,
    dateSubmitted: 'Il y a 1h',
  },
  {
    id: 'c2',
    author: 'Ablavi Sedjro',
    age: 19,
    city: 'Kpalimé',
    country: 'Togo',
    countryId: 'togo',
    flag: '🇹🇬',
    kind: 'reflection',
    stepTitle: 'Étape 3 (Médite)',
    meditationTitle: 'La vraie vigne (Jean 15)',
    meditationDate: '31 août 2026',
    content:
      'Le verset 5 me touche profondément : séparée de Jésus, je ne peux rien faire. À l’université pendant les révisions, je m’appuie sur Lui chaque matin avant mes cours.',
    status: 'approved',
    isSpotlight: false,
    dateSubmitted: 'Il y a 2h',
  },
  {
    id: 'c3',
    author: 'Koffi Agbeve',
    age: 20,
    city: 'Kara',
    country: 'Togo',
    countryId: 'togo',
    flag: '🇹🇬',
    kind: 'prayer',
    stepTitle: 'Étape 4 (Prie & Agis)',
    meditationTitle: 'Choix radical',
    meditationDate: '31 août 2026',
    content:
      'Priez pour ma recherche de stage à Kara et pour que Dieu donne la santé à mon grand-père qui est souffrant au village.',
    status: 'approved',
    prayerCount: 42,
    dateSubmitted: 'Il y a 3h',
  },
  {
    id: 'c4',
    author: 'Esther Kouamé',
    age: 21,
    city: 'Abidjan',
    country: 'Côte d’Ivoire',
    countryId: 'cote-ivoire',
    flag: '🇨🇮',
    kind: 'testimony',
    stepTitle: 'Étape 4 (Prie & Agis)',
    meditationTitle: 'Choix radical',
    meditationDate: '31 août 2026',
    content:
      'Témoigner de ma foi sur le campus d’Abidjan est parfois intimidant. Aujourd’hui, j’ai prié avec ma colocataire qui traverse un deuil. Dieu était présent.',
    status: 'approved',
    isSpotlight: true,
    dateSubmitted: 'Il y a 4h',
  },
  {
    id: 'c5',
    author: 'Samuel Agossou',
    age: 19,
    city: 'Cotonou',
    country: 'Bénin',
    countryId: 'benin',
    flag: '🇧🇯',
    kind: 'reflection',
    stepTitle: 'Étape 3 (Médite)',
    meditationTitle: 'Choix radical',
    meditationDate: '31 août 2026',
    content:
      'J’ai compris ce matin que porter du fruit demande d’être émondé par le Père. Les épreuves actuelles ne sont pas là pour me détruire, mais pour me purifier.',
    status: 'pending',
    isSpotlight: false,
    dateSubmitted: 'Il y a 25 min',
  },
]

export function getNationalCommunityById(id: string): NationalCommunity | undefined {
  return NATIONAL_COMMUNITIES.find((c) => c.id === id)
}

export function generateLigueMagicLink(countryId: string, pinCode?: string): string {
  const comm = getNationalCommunityById(countryId)
  const pin = pinCode || comm?.pinCode || '2026'
  return `/ligue?pays=${countryId}&pin=${pin}`
}
