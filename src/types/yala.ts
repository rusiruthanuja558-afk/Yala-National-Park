export type Language = 'en' | 'si' | 'ta';

export type PageId =
  | 'home'
  | 'about'
  | 'wildlife'
  | 'safari'
  | 'explore'
  | 'gallery'
  | 'conservation'
  | 'journal';

export type SpeciesCategory = 'mammals' | 'birds' | 'reptiles' | 'other';

export type ConservationStatus =
  | 'Critically Endangered'
  | 'Endangered'
  | 'Vulnerable'
  | 'Near Threatened'
  | 'Least Concern';

export interface SpeciesRecord {
  id: string;
  englishName: string;
  sinhalaName: string;
  tamilName: string;
  scientificName: string;
  category: SpeciesCategory;
  subGroup: string;
  conservationStatus: ConservationStatus;
  endemic?: boolean;
  migratory?: boolean;
  featuredPhoto?: string;
  plateSymbol:
    | 'cat'
    | 'elephant'
    | 'bear'
    | 'deer'
    | 'boar'
    | 'canid'
    | 'bovid'
    | 'primate'
    | 'small-mammal'
    | 'otter'
    | 'stork'
    | 'peafowl'
    | 'eagle'
    | 'owl'
    | 'kingfisher'
    | 'hornbill'
    | 'waterbird'
    | 'croc'
    | 'snake'
    | 'lizard'
    | 'turtle'
    | 'frog'
    | 'butterfly'
    | 'dragonfly'
    | 'fish';
  physicalCharacteristics: string;
  habitat: string;
  diet: string;
  behaviour: string;
  reproduction: string;
  distribution: string;
  interestingFacts: string[];
}

export interface ParkBlock {
  id: string;
  code: string;
  name: string;
  areaKm2: number;
  status: string;
  location: string;
  geography: string;
  landscape: string;
  wildlife: string;
  environment: string;
  attractions: string;
  safariInfo: string;
  accessibility: string;
  photo: string;
}

export interface ParkLocation {
  id: string;
  name: string;
  sinhalaName: string;
  insidePark: boolean;
  type: 'landmark' | 'heritage' | 'river' | 'lagoon' | 'coast' | 'gate' | 'town';
  coordinates: { x: number; y: number; lat: number; lng: number };
  block?: string;
  history: string;
  geography: string;
  attractions: string;
  photo: string;
}

export interface FloraRecord {
  id: string;
  englishName: string;
  sinhalaName: string;
  scientificName: string;
  zone: string;
  habitat: string;
  importance: string;
  note: string;
}

export interface EcosystemRecord {
  id: string;
  name: string;
  description: string;
  keySpecies: string;
  photo: string;
}

export interface SafariExperience {
  id: string;
  name: string;
  duration: string;
  schedule: string;
  description: string;
  experience: string;
  possibleSightings: string;
  equipment: string;
  photographyTips: string;
  guidelines: string;
  photo: string;
}

export interface MonthlyWeather {
  month: string;
  short: string;
  season: 'Dry Season' | 'Inter-Monsoon' | 'Northeast Monsoon';
  rainfallMm: number;
  avgTempC: string;
  viewing: string;
  birding: string;
  photography: string;
  closureNote?: string;
}

export interface TravelRoute {
  from: string;
  distanceKm: number;
  estimatedHours: string;
  routeSummary: string;
  roadNotes: string;
  transportOptions: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category:
    | 'Leopards'
    | 'Elephants'
    | 'Birds'
    | 'Landscapes'
    | 'Safari Jeeps'
    | 'Beaches'
    | 'Forests'
    | 'Sunsets';
  caption: string;
  location: string;
  photo: string;
  aspect: 'wide' | 'tall' | 'square';
  exifHint: string;
}

export interface ArticleRecord {
  id: string;
  title: string;
  category:
    | 'Leopard Stories'
    | 'Elephant Stories'
    | 'Safari Guides'
    | 'Photography Tips'
    | 'Travel Guides'
    | 'Conservation'
    | 'Education';
  readTime: string;
  editionLabel: string;
  excerpt: string;
  body: string[];
  photo: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SafariInquiry {
  id: string;
  name: string;
  email: string;
  safariType: string;
  preferredDate: string;
  guests: number;
  blockPreference: string;
  notes: string;
  submittedAt: string;
}
