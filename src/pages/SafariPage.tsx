import { useState } from 'react';
import { Camera, Compass, Info, ShieldCheck } from 'lucide-react';
import {
  RevealHeading,
  RippleButton,
  ScrollReveal,
  TiltGlassCard,
} from '../components/MotionPrimitives';
import { SafePhoto } from '../components/SpecimenImage';
import { YALA_MEDIA } from '../data/media';
import { MONTHLY_CALENDAR, SAFARI_EXPERIENCES } from '../data/parkData';
import { TranslationPack } from '../data/translations';

interface SafariPageProps {
  t: TranslationPack;
  onOpenInquiry: (safariType?: string) => void;
}

export function SafariPage({ t, onOpenInquiry }: SafariPageProps) {
  const [activeMonthIdx, setActiveMonthIdx] = useState(5); // June default
  const activeMonth = MONTHLY_CALENDAR[activeMonthIdx];
  const maxRainfall = Math.max(...MONTHLY_CALENDAR.map((m) => m.rainfallMm));

  return (
    <div className="animate-page-enter">
      {/* Header */}
      <section className="border-b border-[#D6E1DC] bg-[#F2F7FA] pt-28 pb-14">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <p className="text-xs font-medium tracking-wider text-[#1E4D36] uppercase">
            Game Drives · Seasonal Guide · Photography
          </p>
          <RevealHeading as="h1" className="text-gradient-forest mt-3 font-editorial text-4xl font-semibold md:text-5xl">
            {t.sections.safariTitle}
          </RevealHeading>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#4B5952]">
            Explore eight distinct ways to experience Yala’s wilderness. Note that this platform provides planning information only—it does not display fabricated safari prices or confirm official ticket bookings.
          </p>
        </div>
      </section>

      {/* 8 Safari Categories */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <ScrollReveal variant="stagger" className="grid gap-8 md:grid-cols-2">
            {SAFARI_EXPERIENCES.map((exp) => (
              <TiltGlassCard
                key={exp.id}
                className="group flex flex-col rounded-2xl border border-[#D6E1DC] bg-white"
              >
                <div className="aspect-[16/9] overflow-hidden border-b border-[#D6E1DC]">
                  <SafePhoto
                    src={exp.photo}
                    alt={exp.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-mono text-[#1E4D36]">
                    {exp.duration} · {exp.schedule}
                  </p>
                  <h2 className="mt-2 font-editorial text-2xl font-semibold text-[#122E21]">
                    {exp.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5952]">{exp.description}</p>
                  <dl className="mt-4 space-y-2 border-t border-[#D6E1DC] pt-4 text-xs">
                    <div>
                      <dt className="font-semibold text-[#122E21]">Possible Sightings</dt>
                      <dd className="text-[#4B5952]">{exp.possibleSightings}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#122E21]">Recommended Gear</dt>
                      <dd className="text-[#4B5952]">{exp.equipment}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#122E21]">Photography Opportunity</dt>
                      <dd className="text-[#4B5952]">{exp.photographyTips}</dd>
                    </div>
                  </dl>
                  <div className="mt-auto pt-5">
                    <RippleButton
                      type="button"
                      onClick={() => onOpenInquiry(exp.name)}
                      className="rounded-lg bg-[#1E4D36] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#122E21]"
                    >
                      Inquire About {exp.name}
                    </RippleButton>
                  </div>
                </div>
              </TiltGlassCard>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* Safari Jeep Information */}
      <section className="bg-[#F6F2EA] py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-12 md:items-center md:px-10">
          <div className="md:col-span-6">
            <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-[#E8E0D2]">
              <SafePhoto src={YALA_MEDIA.safariJeep} alt="Open-top 4x4 safari jeep on sandy Yala track" />
            </div>
          </div>
          <div className="md:col-span-6">
            <p className="text-xs font-medium tracking-wider text-[#1E4D36] uppercase">
              Vehicles · Trackers · Safety
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#122E21]">
              {t.sections.jeepTitle}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4B5952]">
              Registered Yala safari jeeps are elevated open-top 4x4 utility vehicles fitted with tiered cushioned seating for unobstructed panoramic views and roll-up canvas sides for rain or dust protection.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-[#1A211E]">
              <li className="flex gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#1E4D36]" />
                <span>Seating rows typically accommodate 4–6 passengers comfortably with ample lens space.</span>
              </li>
              <li className="flex gap-2.5">
                <Compass className="mt-0.5 h-4 w-4 shrink-0 text-[#1E4D36]" />
                <span>Experienced local drivers and trackers interpret pugmarks, alarm calls, and terrain safely.</span>
              </li>
              <li className="flex gap-2.5">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1E4D36]" />
                <span>Responsible driving keeps dust minimal, respects speed limits, and shuts engines off at calm sightings.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Interactive Best Time to Visit Calendar */}
      <section id="season-section" className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-wider text-[#1E4D36] uppercase">
              Monthly Climate &amp; Viewing Calendar
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#122E21] md:text-4xl">
              {t.sections.seasonTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4B5952]">
              Select any month below to inspect typical dry-zone rainfall, temperatures, wildlife viewing dynamics, and seasonal park maintenance notes. Wildlife sightings can never be guaranteed.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-12">
            {MONTHLY_CALENDAR.map((m, idx) => (
              <button
                key={m.month}
                type="button"
                onClick={() => setActiveMonthIdx(idx)}
                className={`flex flex-col items-center rounded-xl border p-2.5 transition-colors ${
                  idx === activeMonthIdx
                    ? 'border-[#1E4D36] bg-[#1E4D36] text-white'
                    : 'border-[#D6E1DC] bg-[#F2F7FA] text-[#122E21] hover:bg-[#E3EFF5]'
                }`}
              >
                <span className="text-xs font-semibold">{m.short}</span>
                <div className="mt-2 flex h-12 w-3 items-end overflow-hidden rounded-full bg-black/10">
                  <div
                    className={`w-full rounded-full ${
                      idx === activeMonthIdx ? 'bg-white' : 'bg-[#4C96B8]'
                    }`}
                    style={{ height: `${Math.max(10, Math.round((m.rainfallMm / maxRainfall) * 100))}%` }}
                  />
                </div>
                <span className="mt-1 font-mono text-[10px] tabular-nums opacity-85">
                  {m.rainfallMm}mm
                </span>
              </button>
            ))}
          </div>

          <div className="glass-surface mt-8 rounded-2xl p-6 md:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#C7DBE5] pb-4">
              <div>
                <p className="text-xs font-medium text-[#1E4D36]">{activeMonth.season}</p>
                <h3 className="mt-1 font-editorial text-3xl font-semibold text-[#122E21]">
                  {activeMonth.month} in Yala
                </h3>
              </div>
              <div className="flex gap-6 text-sm tabular-nums">
                <div>
                  <span className="block text-[11px] text-[#4B5952]">Typical Rainfall</span>
                  <strong className="text-[#122E21]">{activeMonth.rainfallMm} mm</strong>
                </div>
                <div>
                  <span className="block text-[11px] text-[#4B5952]">Temperature</span>
                  <strong className="text-[#122E21]">{activeMonth.avgTempC}</strong>
                </div>
              </div>
            </div>

            <dl className="mt-5 grid gap-5 text-sm md:grid-cols-3">
              <div>
                <dt className="text-xs font-semibold text-[#1E4D36]">Wildlife Viewing</dt>
                <dd className="mt-1 leading-relaxed text-[#1A211E]">{activeMonth.viewing}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-[#1E4D36]">Birdwatching</dt>
                <dd className="mt-1 leading-relaxed text-[#1A211E]">{activeMonth.birding}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-[#1E4D36]">Photography Light</dt>
                <dd className="mt-1 leading-relaxed text-[#1A211E]">{activeMonth.photography}</dd>
              </div>
            </dl>

            {activeMonth.closureNote && (
              <p className="mt-5 rounded-xl bg-[#F6F2EA] p-4 text-xs font-medium text-[#7A542B] border border-[#E8E0D2]">
                Seasonal Advisory: {activeMonth.closureNote}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Photography & Videography Guide */}
      <section id="photography-guide" className="bg-[#E3EFF5] py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="flex items-center gap-2 text-xs font-medium tracking-wider text-[#1E4D36] uppercase">
            <Camera className="h-4 w-4" />
            <span>Field Craft &amp; Camera Ethics</span>
          </div>
          <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#122E21] md:text-4xl">
            {t.sections.photoGuideTitle}
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <article className="rounded-2xl border border-[#C7DBE5] bg-white p-6">
              <h3 className="font-editorial text-lg font-semibold text-[#122E21]">Recommended Lenses</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4B5952]">
                100–400mm or 200–600mm telephoto zooms excel for leopards and birds, paired with a 24–70mm lens for granite landscapes and lagoon sunrises.
              </p>
            </article>
            <article className="rounded-2xl border border-[#C7DBE5] bg-white p-6">
              <h3 className="font-editorial text-lg font-semibold text-[#122E21]">Suggested Settings</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4B5952]">
                Start at 1/1000s for moving wildlife or birds in flight, f/5.6–f/8 for crisp plumage detail, and Auto ISO capped thoughtfully in early forest shadows.
              </p>
            </article>
            <article className="rounded-2xl border border-[#C7DBE5] bg-white p-6">
              <h3 className="font-editorial text-lg font-semibold text-[#122E21]">Dust &amp; Light Discipline</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4B5952]">
                Keep lens changes minimal on dusty tracks, use a soft beanbag on the side rail instead of tripods, and avoid midday overhead glare.
              </p>
            </article>
            <article className="rounded-2xl border border-[#C7DBE5] bg-white p-6">
              <h3 className="font-editorial text-lg font-semibold text-[#122E21]">Strict Drone Ban</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4B5952]">
                Unmanned aerial vehicles (drones) and flash photography are strictly prohibited inside Sri Lankan national parks to safeguard distressed wildlife.
              </p>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
