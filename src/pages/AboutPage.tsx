import { useState } from 'react';
import { RevealHeading, ScrollReveal } from '../components/MotionPrimitives';
import { SafePhoto } from '../components/SpecimenImage';
import { YALA_MEDIA } from '../data/media';
import { ECOSYSTEMS, HISTORY_TIMELINE, PARK_BLOCKS, PARK_LOCATIONS } from '../data/parkData';
import { TranslationPack } from '../data/translations';

interface AboutPageProps {
  t: TranslationPack;
}

export function AboutPage({ t }: AboutPageProps) {
  const [selectedBlockId, setSelectedBlockId] = useState(PARK_BLOCKS[0].id);
  const activeBlock = PARK_BLOCKS.find((b) => b.id === selectedBlockId) || PARK_BLOCKS[0];
  const heritageSites = PARK_LOCATIONS.filter((l) => l.type === 'heritage');

  return (
    <div className="animate-page-enter">
      {/* Header Band */}
      <section className="border-b border-[#D6E1DC] bg-[#F2F7FA] pt-28 pb-16">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <p className="text-xs font-medium tracking-wider text-[#1E4D36] uppercase">
            History · Geography · Ecosystems
          </p>
          <RevealHeading as="h1" className="text-gradient-forest mt-3 font-editorial text-4xl font-semibold md:text-5xl">
            {t.sections.aboutTitle}
          </RevealHeading>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#4B5952]">
            {t.sections.aboutLead}
          </p>
        </div>
      </section>

      {/* Geography & Climate Brief */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-12 md:px-10">
          <div className="space-y-4 text-sm leading-relaxed text-[#4B5952] md:col-span-7 md:text-base">
            <h2 className="font-editorial text-2xl font-semibold text-[#122E21] md:text-3xl">
              An Ancient Dry-Zone Landscape Meeting the Sea
            </h2>
            <p>
              Located in southeastern Sri Lanka across the Southern and Uva Provinces, Yala—officially proclaimed Ruhunu National Park in 1938—encompasses approximately 979 square kilometres divided into five administrative blocks. Together with adjacent Strict Natural Reserves and Kumana National Park, it anchors one of Asia’s most vital dry-zone conservation complexes.
            </p>
            <p>
              Mean annual rainfall averages roughly 500–775 mm, concentrated heavily during the northeast monsoon between October and January. From May through September, scorching dry winds shrink inland waterholes, turning restored ancient irrigation tanks and perennial rivers such as Menik Ganga and Kumbukkan Oya into lifelines for wildlife.
            </p>
            <p>
              යාල ජාතික වනෝද්‍යානය (රුහුණු ජාතික වනෝද්‍යානය) ශ්‍රී ලංකාවේ දෙවන විශාලතම ජාතික වනෝද්‍යානයයි. වියළි මෝසම් වනාන්තර, කලපු, තෘණ භූමි, ගල් තලා සහ වෙරළබඩ පරිසර පද්ධති එක්ව සුවිශේෂී ජෛව විවිධත්වයක් මෙහි නිර්මාණය කරයි.
            </p>
          </div>

          <div className="md:col-span-5">
            <dl className="divide-y divide-[#D6E1DC] rounded-2xl border border-[#D6E1DC] bg-[#F6F2EA] p-6 text-sm">
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#4B5952]">Official Name</dt>
                <dd className="font-semibold text-[#122E21] text-right">Ruhunu (Yala) National Park</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#4B5952]">Provinces</dt>
                <dd className="font-semibold text-[#122E21] text-right">Southern &amp; Uva</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#4B5952]">Total Park Area</dt>
                <dd className="font-semibold text-[#122E21] tabular-nums">~979 km²</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#4B5952]">Elevation</dt>
                <dd className="font-semibold text-[#122E21] tabular-nums">0 – 120 m above sea level</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#4B5952]">Annual Rainfall</dt>
                <dd className="font-semibold text-[#122E21] tabular-nums">~500 – 775 mm</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#4B5952]">Managing Authority</dt>
                <dd className="font-semibold text-[#122E21] text-right">DWC Sri Lanka</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Interactive Historical Timeline */}
      <section className="bg-[#F6F2EA] py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <p className="text-xs font-medium tracking-wider text-[#1E4D36] uppercase">
            Chronicle of Protection
          </p>
          <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#122E21]">
            Historical Timeline
          </h2>
          <ScrollReveal variant="stagger" className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {HISTORY_TIMELINE.map((event) => (
              <article
                key={event.year}
                className="glass-surface flex flex-col rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-1"
              >
                <span className="font-mono text-sm font-medium text-[#1E4D36] tabular-nums">
                  {event.year}
                </span>
                <h3 className="mt-2 font-editorial text-xl font-semibold text-[#122E21]">
                  {event.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4B5952]">{event.description}</p>
              </article>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* Five Park Blocks Interactive Explorer */}
      <section id="blocks-section" className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-wider text-[#1E4D36] uppercase">
              Administrative Zones
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#122E21] md:text-4xl">
              {t.sections.blocksTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4B5952]">
              Access rules, entrance gates, terrain conditions, and annual maintenance closures differ substantially across Yala’s five blocks. Always verify current access with the Department of Wildlife Conservation before entering.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {PARK_BLOCKS.map((block) => (
              <button
                key={block.id}
                type="button"
                onClick={() => setSelectedBlockId(block.id)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
                  activeBlock.id === block.id
                    ? 'bg-[#1E4D36] text-white'
                    : 'bg-[#F2F7FA] text-[#122E21] hover:bg-[#E3EFF5]'
                }`}
              >
                {block.code} · {block.areaKm2} km²
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-8 rounded-2xl border border-[#D6E1DC] bg-[#F2F7FA] p-6 md:grid-cols-12 md:p-8">
            <div className="md:col-span-5">
              <div className="aspect-[4/3] overflow-hidden rounded-xl border border-[#D6E1DC]">
                <SafePhoto src={activeBlock.photo} alt={`${activeBlock.code} — ${activeBlock.name}`} />
              </div>
              <p className="mt-3 text-xs font-medium text-[#1E4D36]">{activeBlock.status}</p>
            </div>
            <div className="md:col-span-7">
              <h3 className="font-editorial text-3xl font-semibold text-[#122E21]">
                {activeBlock.code}: {activeBlock.name}
              </h3>
              <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-semibold text-[#1E4D36]">Location</dt>
                  <dd className="mt-1 text-[#1A211E] leading-relaxed">{activeBlock.location}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#1E4D36]">Geographical Area</dt>
                  <dd className="mt-1 text-[#1A211E] tabular-nums">{activeBlock.areaKm2} km² · {activeBlock.geography}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#1E4D36]">Natural Environment</dt>
                  <dd className="mt-1 text-[#1A211E] leading-relaxed">{activeBlock.environment}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#1E4D36]">Signature Wildlife</dt>
                  <dd className="mt-1 text-[#1A211E] leading-relaxed">{activeBlock.wildlife}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#1E4D36]">Important Attractions</dt>
                  <dd className="mt-1 text-[#1A211E] leading-relaxed">{activeBlock.attractions}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#1E4D36]">Safari &amp; Access Info</dt>
                  <dd className="mt-1 text-[#1A211E] leading-relaxed">{activeBlock.safariInfo} {activeBlock.accessibility}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Ten Ecosystems */}
      <section id="ecosystems-section" className="bg-[#E3EFF5] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <p className="text-xs font-medium tracking-wider text-[#1E4D36] uppercase">
            Natural Environments
          </p>
          <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#122E21] md:text-4xl">
            {t.sections.ecosystemsTitle}
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ECOSYSTEMS.map((eco) => (
              <article
                key={eco.id}
                className="overflow-hidden rounded-2xl border border-[#C7DBE5] bg-white"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <SafePhoto src={eco.photo} alt={eco.name} />
                </div>
                <div className="p-6">
                  <h3 className="font-editorial text-xl font-semibold text-[#122E21]">{eco.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5952]">{eco.description}</p>
                  <p className="mt-3 border-t border-[#D6E1DC] pt-3 text-xs text-[#1E4D36]">
                    Key species: {eco.keySpecies}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Cultural Heritage */}
      <section id="heritage-section" className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <p className="text-xs font-medium tracking-wider text-[#1E4D36] uppercase">
            Ancient Ruhuna Heritage
          </p>
          <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#122E21] md:text-4xl">
            {t.sections.heritageTitle}
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {heritageSites.map((site) => (
              <article
                key={site.id}
                className="overflow-hidden rounded-2xl border border-[#D6E1DC] bg-[#F6F2EA]"
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <SafePhoto src={site.photo} alt={site.name} />
                </div>
                <div className="p-7">
                  <p className="text-xs text-[#1E4D36]">
                    Nearby Cultural Sanctuary · {site.sinhalaName}
                  </p>
                  <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#122E21]">
                    {site.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4B5952]">{site.history}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5952]">{site.attractions}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 overflow-hidden rounded-2xl border border-[#D6E1DC] bg-[#F2F7FA] p-6 md:flex md:items-center md:gap-8 md:p-8">
            <div className="aspect-[16/9] w-full shrink-0 overflow-hidden rounded-xl md:w-72">
              <SafePhoto src={YALA_MEDIA.heroLandscape} alt="Ancient tank and granite hills in Ruhuna" />
            </div>
            <div className="mt-5 md:mt-0">
              <h3 className="font-editorial text-2xl font-semibold text-[#122E21]">
                A Historical Balance Between Humans &amp; Nature
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4B5952]">
                Centuries before modern conservation law, Sri Lankan rulers built interconnected village tanks (wewa) paired with forested watersheds—allowing paddy cultivation and wild ecosystems to endure dry-zone droughts side by side. Today, Yala’s biodiversity continues to rely upon those enduring ancient reservoirs.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
