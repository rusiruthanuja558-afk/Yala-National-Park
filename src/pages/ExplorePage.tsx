import { useState } from 'react';
import { Download, ExternalLink, MapPin } from 'lucide-react';
import { InteractiveParkMap } from '../components/InteractiveParkMap';
import { RevealHeading, RippleButton, ScrollReveal } from '../components/MotionPrimitives';
import { SafePhoto } from '../components/SpecimenImage';
import {
  ACCOMMODATION_CATEGORIES,
  PARK_LOCATIONS,
  TRAVEL_ROUTES,
} from '../data/parkData';
import { TranslationPack } from '../data/translations';
import { buildVisitorChecklistText, sortRoutesByDistance } from '../utils/yalaLogic';

interface ExplorePageProps {
  t: TranslationPack;
}

export function ExplorePage({ t }: ExplorePageProps) {
  const [locationScope, setLocationScope] = useState<'all' | 'inside' | 'nearby'>('all');
  const sortedRoutes = sortRoutesByDistance(TRAVEL_ROUTES);

  const visibleLocations = PARK_LOCATIONS.filter((loc) => {
    if (locationScope === 'inside') return loc.insidePark;
    if (locationScope === 'nearby') return !loc.insidePark;
    return true;
  });

  const handleDownloadChecklist = () => {
    const content = buildVisitorChecklistText();
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'yala-national-park-visitor-checklist.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="animate-page-enter">
      {/* Header */}
      <section className="border-b border-[#D6E1DC] bg-[#F2F7FA] pt-28 pb-14">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <p className="text-xs font-medium tracking-wider text-[#1E4D36] uppercase">
            Interactive Map · Locations · Travel · Rules
          </p>
          <RevealHeading as="h1" className="text-gradient-forest mt-3 font-editorial text-4xl font-semibold md:text-5xl">
            {t.sections.locationsTitle}
          </RevealHeading>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#4B5952]">
            Explore Yala’s five park blocks, perennial rivers, coastal headlands, entrance gates, and surrounding cultural sites—clearly separating destinations inside the park boundary from nearby heritage towns.
          </p>
        </div>
      </section>

      {/* Interactive Map */}
      <section id="park-map" className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <InteractiveParkMap />
        </div>
      </section>

      {/* Famous Locations Directory */}
      <section id="destinations-list" className="bg-[#F6F2EA] py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium tracking-wider text-[#1E4D36] uppercase">
                Verified Park &amp; Regional Geography
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#122E21]">
                Iconic Waterholes, Rivers &amp; Nearby Heritage Sites
              </h2>
            </div>
            <div className="flex gap-2">
              {([
                { id: 'all', label: 'All Locations' },
                { id: 'inside', label: 'Inside Park' },
                { id: 'nearby', label: 'Outside / Nearby' },
              ] as const).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setLocationScope(tab.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                    locationScope === tab.id
                      ? 'bg-[#1E4D36] text-white'
                      : 'bg-white text-[#122E21] hover:bg-[#E3EFF5]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <ScrollReveal variant="stagger" className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleLocations.map((loc) => (
              <article
                key={loc.id}
                className="tilt-card-shell group flex flex-col overflow-hidden rounded-2xl border border-[#E8E0D2] bg-white transition-shadow hover:shadow-lg"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <SafePhoto
                    src={loc.photo}
                    alt={loc.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-1.5 text-xs text-[#1E4D36]">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>
                      {loc.insidePark ? 'Inside Park' : 'Nearby Attraction'}
                      {loc.block ? ` · ${loc.block}` : ''}
                    </span>
                  </div>
                  <h3 className="mt-2 font-editorial text-xl font-semibold text-[#122E21]">
                    {loc.name}
                  </h3>
                  <p className="text-xs text-[#4B5952]">{loc.sinhalaName}</p>
                  <p className="mt-3 text-xs leading-relaxed text-[#4B5952]">{loc.history}</p>
                  <p className="mt-auto border-t border-[#D6E1DC] pt-3 text-xs text-[#1A211E]">
                    {loc.attractions}
                  </p>
                </div>
              </article>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* How to Reach Yala */}
      <section id="travel-guide" className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <p className="text-xs font-medium tracking-wider text-[#1E4D36] uppercase">
            Driving Routes · Estimated Times
          </p>
          <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#122E21] md:text-4xl">
            {t.sections.travelTitle}
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-[#4B5952]">
            Distances and drive times below are approximate road estimates to Yala’s main Tissamaharama / Palatupana gateway and depend on traffic and weather.
          </p>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-[#D6E1DC]">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <thead className="bg-[#F2F7FA] text-xs font-semibold text-[#122E21]">
                <tr>
                  <th className="px-5 py-3.5">Departure Point</th>
                  <th className="px-5 py-3.5">Distance</th>
                  <th className="px-5 py-3.5">Est. Drive</th>
                  <th className="px-5 py-3.5">Primary Route</th>
                  <th className="px-5 py-3.5">Transport</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D6E1DC] bg-white">
                {sortedRoutes.map((route) => (
                  <tr key={route.from} className="hover:bg-[#F6F2EA]/50">
                    <td className="px-5 py-4 font-semibold text-[#122E21]">{route.from}</td>
                    <td className="px-5 py-4 font-mono text-xs text-[#1E4D36] tabular-nums">
                      ~{route.distanceKm} km
                    </td>
                    <td className="px-5 py-4 font-mono text-xs text-[#4B5952] tabular-nums">
                      {route.estimatedHours}
                    </td>
                    <td className="px-5 py-4 text-xs leading-relaxed text-[#4B5952]">
                      {route.routeSummary}
                    </td>
                    <td className="px-5 py-4 text-xs text-[#1A211E]">{route.transportOptions}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Accommodation Discovery */}
      <section id="stay-section" className="bg-[#E3EFF5] py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <p className="text-xs font-medium tracking-wider text-[#1E4D36] uppercase">
            Buffer Zone &amp; Nearby Towns
          </p>
          <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#122E21]">
            {t.sections.stayTitle}
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-[#4B5952]">
            Overnight stays range from forest-edge tented camps to family guesthouses around Tissamaharama, Kirinda, and Kataragama. Verify current availability and rates directly on official tourism listings.
          </p>
          <ScrollReveal variant="stagger" className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ACCOMMODATION_CATEGORIES.map((acc) => (
              <article
                key={acc.name}
                className="glass-surface tilt-card-shell flex flex-col rounded-2xl p-6"
              >
                <p className="text-xs text-[#1E4D36]">{acc.area}</p>
                <h3 className="mt-2 font-editorial text-xl font-semibold text-[#122E21]">
                  {acc.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4B5952]">{acc.highlights}</p>
                <a
                  href={acc.searchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-semibold text-[#1E4D36] hover:underline"
                >
                  Browse Official Sri Lanka Tourism Directory
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </article>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* Visitor Information, Rules & Checklist Download */}
      <section id="visitor-rules" className="bg-white py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-12 md:px-10">
          <div className="md:col-span-7">
            <p className="text-xs font-medium tracking-wider text-[#1E4D36] uppercase">
              Park Entry · Etiquette · Conservation Rules
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#122E21] md:text-4xl">
              {t.sections.visitorRulesTitle}
            </h2>
            <ul className="mt-6 space-y-3.5 text-sm leading-relaxed text-[#1A211E]">
              <li className="border-b border-[#D6E1DC] pb-3">
                <strong>Entry Permits &amp; Gates:</strong> Purchase official tickets at Palatupana, Katagamuwa, or Galge entrances (or via DWC’s official portal). Carry Passport or National Identity Card.
              </li>
              <li className="border-b border-[#D6E1DC] pb-3">
                <strong>Remain Inside Vehicles:</strong> Exiting your jeep is strictly prohibited except at designated rest stops such as Patanangala under tracker supervision.
              </li>
              <li className="border-b border-[#D6E1DC] pb-3">
                <strong>Zero Disturbance Policy:</strong> Do not shout, clap, blow horns, feed wildlife, drive off designated tracks, or crowd leopards and elephants.
              </li>
              <li className="border-b border-[#D6E1DC] pb-3">
                <strong>Waste &amp; Plastics:</strong> Leave zero litter. Carry reusable water bottles and take all wrappers and food containers out of the park.
              </li>
              <li>
                <strong>Prohibited Gear:</strong> Flash photography, alcohol, loudspeakers, firearms, and recreational drones are prohibited inside Yala National Park.
              </li>
            </ul>
          </div>

          <ScrollReveal variant="right" className="md:col-span-5">
            <div className="glass-surface rounded-2xl p-7">
              <h3 className="font-editorial text-2xl font-semibold text-[#122E21]">
                Printable Visitor Checklist
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5952]">
                Download a clean, offline-ready preparation list covering required documents, neutral clothing, optics, dust protection, and park etiquette before your early morning departure.
              </p>
              <RippleButton
                type="button"
                onClick={handleDownloadChecklist}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1E4D36] px-5 py-3 text-sm font-semibold text-white hover:bg-[#122E21]"
              >
                <Download className="h-4 w-4" />
                {t.cta.downloadChecklist}
              </RippleButton>
              <a
                href="https://www.dwc.gov.lk/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#D6E1DC] bg-white px-5 py-2.5 text-xs font-semibold text-[#122E21] hover:bg-[#F2F7FA]"
              >
                Verify Official DWC Notices
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
