import {
  ArticleRecord,
  ConservationStatus,
  GalleryItem,
  QuizQuestion,
  SafariInquiry,
  SpeciesCategory,
  SpeciesRecord,
  TravelRoute,
} from '../types/yala';

export interface SpeciesFilterOptions {
  category: SpeciesCategory | 'all';
  query: string;
  status: ConservationStatus | 'all';
  onlyEndemic?: boolean;
}

export function filterSpecies(
  species: SpeciesRecord[],
  options: SpeciesFilterOptions,
): SpeciesRecord[] {
  const normalizedQuery = options.query.trim().toLowerCase();

  return species.filter((item) => {
    if (options.category !== 'all' && item.category !== options.category) {
      return false;
    }
    if (options.status !== 'all' && item.conservationStatus !== options.status) {
      return false;
    }
    if (options.onlyEndemic && !item.endemic) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    const searchable = [
      item.englishName,
      item.sinhalaName,
      item.tamilName,
      item.scientificName,
      item.subGroup,
      item.habitat,
      item.diet,
    ]
      .join(' ')
      .toLowerCase();
    return searchable.includes(normalizedQuery);
  });
}

export function filterGallery(
  items: GalleryItem[],
  category: GalleryItem['category'] | 'All',
): GalleryItem[] {
  if (category === 'All') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

export function filterArticles(
  articles: ArticleRecord[],
  category: ArticleRecord['category'] | 'All',
  query: string,
): ArticleRecord[] {
  const q = query.trim().toLowerCase();
  return articles.filter((article) => {
    if (category !== 'All' && article.category !== category) {
      return false;
    }
    if (!q) {
      return true;
    }
    return (
      article.title.toLowerCase().includes(q) ||
      article.excerpt.toLowerCase().includes(q) ||
      article.category.toLowerCase().includes(q)
    );
  });
}

export interface QuizScoreResult {
  correctCount: number;
  totalQuestions: number;
  percentage: number;
  band: 'Ranger' | 'Naturalist' | 'Explorer';
}

export function calculateQuizScore(
  questions: QuizQuestion[],
  selectedAnswers: Record<string, number>,
): QuizScoreResult {
  const totalQuestions = questions.length;
  if (totalQuestions === 0) {
    return { correctCount: 0, totalQuestions: 0, percentage: 0, band: 'Explorer' };
  }
  let correctCount = 0;
  for (const question of questions) {
    if (selectedAnswers[question.id] === question.correctIndex) {
      correctCount += 1;
    }
  }
  const percentage = Math.round((correctCount / totalQuestions) * 100);
  let band: QuizScoreResult['band'] = 'Explorer';
  if (percentage >= 80) {
    band = 'Ranger';
  } else if (percentage >= 50) {
    band = 'Naturalist';
  }
  return { correctCount, totalQuestions, percentage, band };
}

export function sortRoutesByDistance(routes: TravelRoute[]): TravelRoute[] {
  return [...routes].sort((a, b) => a.distanceKm - b.distanceKm);
}

export function validateSafariInquiry(input: {
  name: string;
  email: string;
  preferredDate: string;
  guests: number;
}): { valid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};
  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!input.preferredDate.trim()) {
    errors.preferredDate = 'Please select a preferred date.';
  }
  if (!Number.isFinite(input.guests) || input.guests < 1 || input.guests > 12) {
    errors.guests = 'Guests per inquiry must be between 1 and 12.';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export function formatInquirySummary(inquiry: SafariInquiry): string {
  return `${inquiry.safariType} · ${inquiry.guests} guest${inquiry.guests === 1 ? '' : 's'} · ${inquiry.preferredDate}`;
}

export function buildVisitorChecklistText(): string {
  return [
    'YALA NATIONAL PARK — VISITOR PREPARATION CHECKLIST',
    'Discover the Wild Heart of Sri Lanka.',
    '=================================================',
    '',
    'DOCUMENTS & ENTRY',
    '[ ] Passport or National Identity Card (required for park ticket issuance)',
    '[ ] Official Department of Wildlife Conservation (DWC) entry ticket / permit',
    '[ ] Confirm gate opening status & annual Block I closure notice before travel',
    '',
    'CLOTHING & PROTECTION',
    '[ ] Neutral-toned, breathable cotton clothing (olive, beige, khaki, soft brown)',
    '[ ] Wide-brimmed hat and polarized sunglasses for open-top safari vehicles',
    '[ ] Reef-safe sunscreen & lightweight scarf/buff for dusty tracks',
    '[ ] Light rain jacket (especially October to January)',
    '',
    'OPTICS & FIELD GEAR',
    '[ ] Binoculars (8x42 or 10x42 recommended for birding & distant leopards)',
    '[ ] Camera with telephoto zoom (100-400mm or equivalent) + extra batteries/cards',
    '[ ] Beanbag or soft cushion for resting lenses on the jeep rail',
    '[ ] Reusable water bottle (avoid single-use plastics inside the park)',
    '',
    'RESPONSIBLE PARK ETIQUETTE',
    '[ ] Remain seated inside the vehicle at all times except designated areas',
    '[ ] Maintain quiet observation; do not call, clap, or whistle at animals',
    '[ ] Never feed wildlife or leave litter anywhere inside the park',
    '[ ] Keep flash off and drones strictly outside park boundaries',
    '[ ] Ask your driver to keep respectful viewing distances & turn off engine when parked',
    '',
    'Official Reference: Department of Wildlife Conservation Sri Lanka — https://www.dwc.gov.lk/',
    'Note: Wildlife sightings can never be guaranteed; patience and quiet observation reward every drive.',
  ].join('\n');
}
