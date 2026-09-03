export type EditorialStatus = 'Brouillon' | 'En relecture' | 'Validé' | 'Publié'

export interface AuthorProfile {
  id: string
  name: string
  role: string
  countryCode: string
  countryName: string
  avatar?: string
  email?: string
}

export interface CountryTeam {
  code: string
  name: string
  flag: string
  leadPastor: string
  city: string
  activeAuthors: number
}

export const PANAFRICAN_COUNTRIES: CountryTeam[] = [
  { code: 'ALL', name: 'Tous les pays', flag: '🌍', leadPastor: 'Coordination Régionale LLB', city: 'Régional', activeAuthors: 34 },
  { code: 'BJ', name: 'Bénin', flag: '🇧🇯', leadPastor: 'Ligue Bénin (Cotonou)', city: 'Cotonou', activeAuthors: 4 },
  { code: 'BF', name: 'Burkina Faso', flag: '🇧🇫', leadPastor: 'Ligue Burkina (Ouagadougou)', city: 'Ouagadougou', activeAuthors: 3 },
  { code: 'BI', name: 'Burundi', flag: '🇧🇮', leadPastor: 'Ligue Burundi (Bujumbura)', city: 'Bujumbura', activeAuthors: 2 },
  { code: 'CM', name: 'Cameroun', flag: '🇨🇲', leadPastor: 'Ligue Cameroun (Yaoundé / Douala)', city: 'Yaoundé', activeAuthors: 5 },
  { code: 'CF', name: 'Centrafrique', flag: '🇨🇫', leadPastor: 'Ligue Centrafrique (Bangui)', city: 'Bangui', activeAuthors: 2 },
  { code: 'CG', name: 'Congo-Brazzaville', flag: '🇨🇬', leadPastor: 'Ligue Congo (Brazzaville)', city: 'Brazzaville', activeAuthors: 2 },
  { code: 'CI', name: 'Côte d’Ivoire', flag: '🇨🇮', leadPastor: 'Pastorale Jeunesse LLB (Abidjan)', city: 'Abidjan', activeAuthors: 6 },
  { code: 'GA', name: 'Gabon', flag: '🇬🇦', leadPastor: 'Ligue Gabon (Libreville)', city: 'Libreville', activeAuthors: 2 },
  { code: 'GN', name: 'Guinée', flag: '🇬🇳', leadPastor: 'Ligue Guinée (Conakry)', city: 'Conakry', activeAuthors: 1 },
  { code: 'MG', name: 'Madagascar', flag: '🇲🇬', leadPastor: 'Ligue Madagascar (Antananarivo)', city: 'Antananarivo', activeAuthors: 3 },
  { code: 'ML', name: 'Mali', flag: '🇲🇱', leadPastor: 'Ligue Mali (Bamako)', city: 'Bamako', activeAuthors: 1 },
  { code: 'NE', name: 'Niger', flag: '🇳🇪', leadPastor: 'Ligue Niger (Niamey)', city: 'Niamey', activeAuthors: 1 },
  { code: 'CD', name: 'RD Congo', flag: '🇨🇩', leadPastor: 'Ligue RDC (Kinshasa & Lubumbashi)', city: 'Kinshasa', activeAuthors: 5 },
  { code: 'SN', name: 'Sénégal', flag: '🇸🇳', leadPastor: 'Ligue Sénégal (Dakar)', city: 'Dakar', activeAuthors: 2 },
  { code: 'TD', name: 'Tchad', flag: '🇹🇩', leadPastor: 'Ligue Tchad (N’Djamena)', city: 'N’Djamena', activeAuthors: 1 },
  { code: 'TG', name: 'Togo', flag: '🇹🇬', leadPastor: 'Équipe Jeunesse LLB Togo (Lomé)', city: 'Lomé', activeAuthors: 4 },
]

export const DEFAULT_AUTHORS: AuthorProfile[] = [
  { id: 'auth-1', name: 'Pasteur Marc K.', role: 'Auteur Jeunesse', countryCode: 'CI', countryName: 'Côte d’Ivoire' },
  { id: 'auth-2', name: 'Dr. Estelle N.', role: 'Théologienne & Rédactrice', countryCode: 'CM', countryName: 'Cameroun' },
  { id: 'auth-3', name: 'Pasteur David T.', role: 'Coordinateur Éditorial', countryCode: 'TG', countryName: 'Togo' },
  { id: 'auth-4', name: 'Chantal B.', role: 'Animatrice Biblique Ados', countryCode: 'BJ', countryName: 'Bénin' },
  { id: 'auth-5', name: 'Frère Samuel M.', role: 'Auteur & Pasteur Adjoint', countryCode: 'CD', countryName: 'RD Congo' },
  { id: 'auth-6', name: 'Équipe Éditoriale LLB', role: 'Comité Panafricain', countryCode: 'ALL', countryName: 'Tous les pays' },
]

export interface EditorialLog {
  id: string
  action: 'create' | 'edit' | 'submit' | 'validate' | 'publish'
  authorName: string
  countryName: string
  timestamp: string
  note?: string
}
