import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildVisitorChecklistText,
  calculateQuizScore,
  filterArticles,
  filterGallery,
  filterSpecies,
  sortRoutesByDistance,
  validateSafariInquiry,
} from './yalaLogic';
import { WILDLIFE_ENCYCLOPEDIA } from '../data/wildlife';
import { ARTICLES, GALLERY_ITEMS, QUIZ_QUESTIONS, TRAVEL_ROUTES } from '../data/parkData';

test('filterSpecies filters by category, Sinhala/English/scientific query, and endemic status', () => {
  const leopards = filterSpecies(WILDLIFE_ENCYCLOPEDIA, {
    category: 'mammals',
    query: 'Panthera pardus',
    status: 'all',
  });
  assert.equal(leopards.length, 1);
  assert.equal(leopards[0].id, 'sri-lankan-leopard');

  const sinhalaSearch = filterSpecies(WILDLIFE_ENCYCLOPEDIA, {
    category: 'all',
    query: 'කොටියා',
    status: 'all',
  });
  assert.equal(sinhalaSearch.length, 1);

  const endemicBirds = filterSpecies(WILDLIFE_ENCYCLOPEDIA, {
    category: 'birds',
    query: '',
    status: 'all',
    onlyEndemic: true,
  });
  assert.ok(endemicBirds.length >= 2);
});

test('filterGallery returns matching subset or all items', () => {
  assert.equal(filterGallery(GALLERY_ITEMS, 'All').length, GALLERY_ITEMS.length);
  const onlyLeopards = filterGallery(GALLERY_ITEMS, 'Leopards');
  assert.ok(onlyLeopards.length >= 1);
  assert.ok(onlyLeopards.every((item) => item.category === 'Leopards'));
});

test('filterArticles filters by category and text search', () => {
  const filtered = filterArticles(ARTICLES, 'Safari Guides', 'morning');
  assert.equal(filtered.length, 1);
  assert.equal(filtered[0].id, 'art-quiet-safari');
});

test('calculateQuizScore computes exact counts, percentages, and bands', () => {
  const allCorrect: Record<string, number> = {};
  for (const q of QUIZ_QUESTIONS) {
    allCorrect[q.id] = q.correctIndex;
  }
  const ranger = calculateQuizScore(QUIZ_QUESTIONS, allCorrect);
  assert.equal(ranger.correctCount, QUIZ_QUESTIONS.length);
  assert.equal(ranger.percentage, 100);
  assert.equal(ranger.band, 'Ranger');

  const noneCorrect = calculateQuizScore(QUIZ_QUESTIONS, {});
  assert.equal(noneCorrect.correctCount, 0);
  assert.equal(noneCorrect.band, 'Explorer');
});

test('sortRoutesByDistance sorts ascending without mutating original array', () => {
  const sorted = sortRoutesByDistance(TRAVEL_ROUTES);
  assert.ok(sorted[0].distanceKm <= sorted[1].distanceKm);
  assert.equal(sorted[0].from, 'Hambantota');
  assert.equal(TRAVEL_ROUTES[0].from, 'Hambantota');
});

test('validateSafariInquiry catches missing or invalid fields', () => {
  const bad = validateSafariInquiry({
    name: '',
    email: 'not-an-email',
    preferredDate: '',
    guests: 0,
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.name);
  assert.ok(bad.errors.email);
  assert.ok(bad.errors.preferredDate);
  assert.ok(bad.errors.guests);

  const good = validateSafariInquiry({
    name: 'Amaya Perera',
    email: 'amaya@example.com',
    preferredDate: '2027-03-14',
    guests: 4,
  });
  assert.equal(good.valid, true);
  assert.deepEqual(good.errors, {});
});

test('buildVisitorChecklistText produces comprehensive downloadable text', () => {
  const text = buildVisitorChecklistText();
  assert.ok(text.includes('YALA NATIONAL PARK'));
  assert.ok(text.includes('Passport or National Identity Card'));
  assert.ok(text.includes('https://www.dwc.gov.lk/'));
});
