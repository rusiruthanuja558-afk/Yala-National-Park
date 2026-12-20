import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { RevealHeading, ScrollReveal } from '../components/MotionPrimitives';
import { FieldGuidePlate, SafePhoto } from '../components/SpecimenImage';
import { YALA_MEDIA } from '../data/media';
import { FLORA_LIST } from '../data/parkData';
import { TranslationPack } from '../data/translations';
import { WILDLIFE_ENCYCLOPEDIA } from '../data/wildlife';
import { ConservationStatus, SpeciesCategory, SpeciesRecord } from '../types/yala';
import { filterSpecies } from '../utils/yalaLogic';

interface WildlifePageProps {
  t: TranslationPack;
  onSelectSpecies: (species: SpeciesRecord) => void;
}

const CATEGORIES: { id: SpeciesCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All Species' },
  { id: 'mammals', label: 'Mammals (20)' },
  { id: 'birds', label: 'Birds (19)' },
  { id: 'reptiles', label: 'Reptiles (9)' },
  { id: 'other', label: 'Amphibians & Other (7)' },
];

const STATUSES: (ConservationStatus | 'all')[] = [
  'all',
  'Endangered',
  'Vulnerable',
  'Near Threatened',
  'Least Concern',
];

export function WildlifePage({ t, onSelectSpecies }: WildlifePageProps) {
  const [category, setCategory] = useState<SpeciesCategory | 'all'>('all');
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<ConservationStatus | 'all'>('all');
  const [onlyEndemic, setOnlyEndemic] = useState(false);

  const filtered = useMemo(
    () => filterSpecies(WILDLIFE_ENCYCLOPEDIA, { category, query, status, onlyEndemic }),
    [category, query, status, onlyEndemic],
  );

  const leopardRecord = WILDLIFE_ENCYCLOPEDIA.find((s) => s.id === 'sri-lankan-leopard')!;
  const elephantRecord = WILDLIFE_ENCYCLOPEDIA.find((s) => s.id === 'sri-lankan-elephant')!;

  return (
    <div className="animate-page-enter">
      {/* Page Header */}
      <section className="border-b border-[#D6E1DC] bg-[#F2F7FA] pt-28 pb-14">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <p className="text-xs font-medium tracking-wider text-[#1E4D36] uppercase">
            Biodiversity Database · 55 Verified Native Profiles
          </p>
          <RevealHeading as="h1" className="text-gradient-forest mt-3 font-editorial text-4xl font-semibold md:text-5xl">
            {t.sections.wildlifeTitle}
          </RevealHeading>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#4B5952]">
            Search across mammals, resident and migratory birds, reptiles, amphibians, fish, and butterflies inhabiting Yala National Park. Every profile includes English, Sinhala, Tamil, and scientific names alongside IUCN conservation statuses.
          </p>
        </div>
      </section>

      {/* COMPLETE WILDLIFE ENCYCLOPEDIA */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          {/* Controls */}
          <div className="glass-surface rounded-2xl p-5">
            <div className="flex flex-wrap items-center gap-2 border-b border-[#E8E0D2] pb-4">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                    category === cat.id
                      ? 'bg-[#1E4D36] text-white'
                      : 'bg-white text-[#122E21] hover:bg-[#E3EFF5]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="mt-4 grid gap-3 md:grid-cols-12 md:items-center">
              <div className="relative md:col-span-6">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4B5952]" />
                <label htmlFor="wildlife-search" className="sr-only">
                  Search wildlife species
                </label>
                <input
                  id="wildlife-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search English, Sinhala (කොටියා), Tamil, or scientific name..."
                  className="w-full rounded-lg border border-[#D6E1DC] bg-white py-2.5 pl-10 pr-4 text-sm text-[#1A211E] focus:border-[#1E4D36] focus:outline-none focus:ring-2 focus:ring-[#1E4D36]/20"
                />
              </div>

              <div className="flex items-center gap-2 md:col-span-3">
                <SlidersHorizontal className="h-4 w-4 shrink-0 text-[#4B5952]" />
                <label htmlFor="status-filter" className="sr-only">
                  Filter by conservation status
                </label>
                <select
                  id="status-filter"
                  value={status}
                  onChange={(e) => setStatus(e.target.value as ConservationStatus | 'all')}
                  className="w-full rounded-lg border border-[#D6E1DC] bg-white px-3 py-2.5 text-xs font-medium text-[#1A211E] focus:border-[#1E4D36] focus:outline-none"
                >
                  {STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st === 'all' ? 'All IUCN Statuses' : st}
                    </option>
                  ))}
                </select>
              </div>

              <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-[#122E21] md:col-span-3 md:justify-end">
                <input
                  type="checkbox"
                  checked={onlyEndemic}
                  onChange={(e) => setOnlyEndemic(e.target.checked)}
                  className="h-4 w-4 rounded border-[#D6E1DC] accent-[#1E4D36]"
                />
                <span>Endemic species only</span>
              </label>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between text-xs text-[#4B5952]">
            <span className="tabular-nums">
              Showing {filtered.length} of {WILDLIFE_ENCYCLOPEDIA.length} documented species
            </span>
            {(query || status !== 'all' || category !== 'all' || onlyEndemic) && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setStatus('all');
                  setCategory('all');
                  setOnlyEndemic(false);
                }}
                className="font-semibold text-[#1E4D36] hover:underline"
              >
                Reset filters
              </button>
            )}
          </div>

          {/* Grid */}
          {filtered.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-[#D6E1DC] bg-[#F2F7FA] p-12 text-center">
              <p className="font-editorial text-xl text-[#122E21]">No matching species found</p>
              <p className="mt-2 text-sm text-[#4B5952]">
                Try broadening your search term or resetting conservation filters.
              </p>
            </div>
          ) : (
            <ScrollReveal variant="stagger" className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((species) => (
                <button
                  key={species.id}
                  type="button"
                  onClick={() => onSelectSpecies(species)}
                  className="tilt-card-shell group flex flex-col overflow-hidden rounded-2xl border border-[#D6E1DC] bg-white text-left hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4D36]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#D6E1DC]">
                    {species.featuredPhoto ? (
                      <SafePhoto
                        src={species.featuredPhoto}
                        alt={species.englishName}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <FieldGuidePlate
                        symbol={species.plateSymbol}
                        scientificName={species.scientificName}
                        englishName={species.englishName}
                        category={species.category}
                      />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-[11px] font-medium text-[#4B5952]">
                      {species.subGroup} · {species.conservationStatus}
                      {species.endemic ? ' · Endemic' : ''}
                    </p>
                    <h3 className="mt-1.5 font-editorial text-xl font-semibold text-[#122E21] group-hover:text-[#1E4D36]">
                      {species.englishName}
                    </h3>
                    <p className="text-xs text-[#4B5952]">
                      {species.sinhalaName} · {species.tamilName}
                    </p>
                    <p className="mt-1 font-editorial text-xs italic text-[#1E4D36]">
                      {species.scientificName}
                    </p>
                    <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-[#4B5952]">
                      {species.habitat}
                    </p>
                    <span className="mt-auto pt-4 text-xs font-semibold text-[#1E4D36]">
                      Open full profile →
                    </span>
                  </div>
                </button>
              ))}
            </ScrollReveal>
          )}
        </div>
      </section>

      {/* SPECIAL LEOPARD FEATURE */}
      <section id="leopard-feature" className="bg-[#F6F2EA] py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <p className="text-xs font-medium tracking-wider text-[#1E4D36] uppercase">
            Endemic Apex Predator
          </p>
          <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#122E21] md:text-4xl">
            {t.sections.leopardKingTitle}
          </h2>
          <p className="mt-1 font-editorial text-xl italic text-[#1E4D36]">
            Panthera pardus kotiya · ශ්‍රී ලංකා කොටියා
          </p>

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-[#E8E0D2]">
                <SafePhoto src={YALA_MEDIA.leopard} alt="Sri Lankan leopard in Block I" />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="aspect-[16/10] overflow-hidden rounded-xl border border-[#E8E0D2]">
                  <SafePhoto src={YALA_MEDIA.heroLandscape} alt="Yala rocky leopard habitat" />
                </div>
                <div className="aspect-[16/10] overflow-hidden rounded-xl border border-[#E8E0D2]">
                  <SafePhoto src={YALA_MEDIA.safariJeep} alt="Responsible leopard tracking track" />
                </div>
              </div>
            </div>
            <div className="space-y-4 text-sm leading-relaxed text-[#4B5952] lg:col-span-5">
              <p>
                Yala Block I sustains one of the highest recorded densities of wild leopards anywhere on Earth. Without lions, tigers, or spotted hyenas competing for prey, Sri Lankan leopards evolved into confident ground hunters with slightly larger body frames than mainland peers.
              </p>
              <p>
                <strong>Hunting &amp; Territory:</strong> Stalking quietly through thorn scrub and granite boulder crevices, they ambush spotted deer, sambar, wild boar, and langurs. Adult males defend large territories overlapping multiple female home ranges.
              </p>
              <p>
                <strong>Conservation Threats:</strong> Habitat fragmentation along buffer zones, wire snares placed outside park boundaries, vehicular crowding, and human-wildlife conflict threaten long-term genetic health.
              </p>
              <button
                type="button"
                onClick={() => onSelectSpecies(leopardRecord)}
                className="mt-2 rounded-lg bg-[#1E4D36] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#122E21]"
              >
                View Complete Leopard Dossier
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ELEPHANTS OF YALA */}
      <section id="elephants-section" className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-12 md:items-center md:px-10">
          <div className="md:col-span-6">
            <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-[#D6E1DC]">
              <SafePhoto src={YALA_MEDIA.elephant} alt="Sri Lankan elephants wading across Yala lagoon" />
            </div>
          </div>
          <div className="md:col-span-6">
            <p className="text-xs font-medium tracking-wider text-[#1E4D36] uppercase">
              Elephas maximus maximus · Endangered
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#122E21] md:text-4xl">
              {t.sections.elephantsTitle}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4B5952] md:text-base">
              Matriarchal herds led by elder cows navigate ancestral seasonal trails between Menik Ganga, Kumbukkan Oya, and inland tanks. Adults consume up to 150 kg of vegetation daily and rely on undisturbed migration corridors extending into Lunugamvehera.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#4B5952] md:text-base">
              When observing elephants from a safari jeep, keep engines low, avoid blocking the path toward water or calves, and always yield respectfully when a bull elephant moves onto the track.
            </p>
            <button
              type="button"
              onClick={() => onSelectSpecies(elephantRecord)}
              className="mt-6 rounded-lg border border-[#1E4D36] px-5 py-2.5 text-sm font-semibold text-[#1E4D36] hover:bg-[#F2F7FA]"
            >
              Open Elephant Profile
            </button>
          </div>
        </div>
      </section>

      {/* BIRDS OF YALA */}
      <section id="birds-section" className="bg-[#E3EFF5] py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid gap-10 md:grid-cols-12 md:items-center">
            <div className="md:col-span-6">
              <p className="text-xs font-medium tracking-wider text-[#1E4D36] uppercase">
                Resident · Endemic · Migratory Avifauna
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#122E21] md:text-4xl">
                {t.sections.birdsTitle}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#4B5952] md:text-base">
                Positioned at the southern edge of the Central Asian Flyway, Yala records more than 215 bird species across tidal flats, freshwater lagoons, and towering dry-zone canopies.
              </p>
              <ul className="mt-5 grid gap-2 text-sm text-[#122E21] sm:grid-cols-2">
                <li>· Buttuwa Lagoon — wading storks &amp; pelicans</li>
                <li>· Menik Ganga — fish owls &amp; hornbills</li>
                <li>· Patanangala Coast — white-bellied sea eagles</li>
                <li>· Block V — tranquil forest birding</li>
              </ul>
            </div>
            <div className="md:col-span-6">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-[#C7DBE5]">
                <SafePhoto src={YALA_MEDIA.birdsLagoon} alt="Painted storks and Indian peafowl in Yala" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FLORA & PLANT LIFE */}
      <section id="flora-section" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <p className="text-xs font-medium tracking-wider text-[#1E4D36] uppercase">
            Botanical Atlas · Dry-Zone Forests &amp; Wetlands
          </p>
          <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#122E21] md:text-4xl">
            {t.sections.floraTitle}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#4B5952]">
            From towering riverine kumbuk canopies and fruit-laden palu trees to salt-tolerant dune grasses and mangroves, Yala’s plant communities govern every food chain in the park.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FLORA_LIST.map((plant) => (
              <article
                key={plant.id}
                className="flex flex-col rounded-2xl border border-[#D6E1DC] bg-[#F6F2EA] p-6"
              >
                <p className="text-xs font-medium text-[#1E4D36]">{plant.zone}</p>
                <h3 className="mt-2 font-editorial text-xl font-semibold text-[#122E21]">
                  {plant.englishName}
                </h3>
                <p className="text-xs text-[#4B5952]">
                  {plant.sinhalaName} · <span className="italic">{plant.scientificName}</span>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#4B5952]">{plant.importance}</p>
                <p className="mt-auto border-t border-[#E8E0D2] pt-3 text-xs text-[#1A211E]">
                  {plant.note}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
