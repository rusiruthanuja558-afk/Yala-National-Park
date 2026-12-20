import { useState } from 'react';
import { ExternalLink, Layers, MapPin, ZoomIn, ZoomOut } from 'lucide-react';
import { PARK_BLOCKS, PARK_LOCATIONS } from '../data/parkData';
import { ParkLocation } from '../types/yala';
import { SafePhoto } from './SpecimenImage';

export function InteractiveParkMap() {
  const [selectedId, setSelectedId] = useState<string>('patanangala');
  const [showBlocks, setShowBlocks] = useState(true);
  const [showWater, setShowWater] = useState(true);
  const [showGates, setShowGates] = useState(true);
  const [showHeritage, setShowHeritage] = useState(true);
  const [zoom, setZoom] = useState(1);

  const selected: ParkLocation =
    PARK_LOCATIONS.find((l) => l.id === selectedId) || PARK_LOCATIONS[0];

  const visibleLocations = PARK_LOCATIONS.filter((loc) => {
    if (loc.type === 'gate' && !showGates) return false;
    if ((loc.type === 'heritage' || loc.type === 'town') && !showHeritage) return false;
    if ((loc.type === 'river' || loc.type === 'lagoon') && !showWater) return false;
    return true;
  });

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
      <div className="flex flex-col overflow-hidden rounded-2xl border border-[#D6E1DC] bg-[#F2F7FA] lg:col-span-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D6E1DC] bg-white px-5 py-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#122E21]">
            <Layers className="h-4 w-4 text-[#1E4D36]" />
            <span>Map Layers</span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setShowBlocks((v) => !v)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                showBlocks
                  ? 'bg-[#1E4D36] text-white'
                  : 'bg-[#F2F7FA] text-[#4B5952] hover:bg-[#E3EFF5]'
              }`}
            >
              Blocks I–V
            </button>
            <button
              type="button"
              onClick={() => setShowWater((v) => !v)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                showWater
                  ? 'bg-[#1E4D36] text-white'
                  : 'bg-[#F2F7FA] text-[#4B5952] hover:bg-[#E3EFF5]'
              }`}
            >
              Rivers &amp; Lagoons
            </button>
            <button
              type="button"
              onClick={() => setShowGates((v) => !v)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                showGates
                  ? 'bg-[#1E4D36] text-white'
                  : 'bg-[#F2F7FA] text-[#4B5952] hover:bg-[#E3EFF5]'
              }`}
            >
              Entrances
            </button>
            <button
              type="button"
              onClick={() => setShowHeritage((v) => !v)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                showHeritage
                  ? 'bg-[#1E4D36] text-white'
                  : 'bg-[#F2F7FA] text-[#4B5952] hover:bg-[#E3EFF5]'
              }`}
            >
              Nearby Sites
            </button>
            <div className="ml-2 flex items-center gap-1 border-l border-[#D6E1DC] pl-2">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(1, Number((z - 0.15).toFixed(2))))}
                aria-label="Zoom out map"
                className="rounded-md p-1 text-[#1A211E] hover:bg-[#E3EFF5]"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(1.6, Number((z + 0.15).toFixed(2))))}
                aria-label="Zoom in map"
                className="rounded-md p-1 text-[#1A211E] hover:bg-[#E3EFF5]"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#CFE6F1]">
          <div
            className="relative h-full w-full origin-center transition-transform duration-300"
            style={{ transform: `scale(${zoom})` }}
          >
            <svg
              viewBox="0 0 160 100"
              preserveAspectRatio="none"
              className="h-full w-full"
              role="img"
              aria-label="Schematic interactive map of Yala National Park blocks, rivers, entrances, and Indian Ocean coastline"
            >
              {/* Soft ocean wave bands */}
              <path d="M 0,88 Q 40,84 85,78 T 160,64 L 160,100 L 0,100 Z" fill="#C4DFEC" />
              <path d="M 0,94 Q 50,89 100,82 T 160,72 L 160,100 L 0,100 Z" fill="#B6D6E6" />

              {/* Full-bleed southeastern Sri Lanka landmass */}
              <path
                d="M 0,0 L 160,0 L 160,55 Q 144,61 130,66 Q 112,73 92,78 Q 68,83 42,87 Q 20,90 0,91 Z"
                fill="#F0ECE2"
                stroke="#CBBFA7"
                strokeWidth="0.6"
              />

              {/* Subtle topographic contours */}
              <path
                d="M 0,14 Q 36,9 72,16 T 160,10"
                fill="none"
                stroke="#DDD4C3"
                strokeWidth="0.35"
                strokeDasharray="2 2"
              />
              <path
                d="M 0,34 Q 42,27 84,35 T 160,26"
                fill="none"
                stroke="#DDD4C3"
                strokeWidth="0.35"
                strokeDasharray="2 2"
              />
              <path
                d="M 0,56 Q 38,49 76,58 T 160,46"
                fill="none"
                stroke="#DDD4C3"
                strokeWidth="0.35"
                strokeDasharray="2 2"
              />

              {/* Subtle Kumana NP eastern neighbor hint */}
              <polygon
                points="126,38 148,30 156,56 124,66"
                fill="#E2EAD9"
                fillOpacity="0.65"
                stroke="#8EA898"
                strokeWidth="0.4"
                strokeDasharray="1.5 1.5"
              />
              <text x="132" y="50" fontSize="2.6" fill="#4B5952" fontStyle="italic">
                Kumana NP
              </text>

              {/* Park Blocks I-V */}
              {showBlocks && (
                <g>
                  {/* Block V */}
                  <polygon
                    points="38,16 64,14 66,38 40,41"
                    fill="#CBE2D3"
                    fillOpacity="0.88"
                    stroke="#1E4D36"
                    strokeWidth="0.55"
                  />
                  <text x="45" y="30" fontSize="3.1" fill="#122E21" fontWeight="600">Block V</text>

                  {/* Block III */}
                  <polygon
                    points="64,14 98,12 96,46 66,48"
                    fill="#B9D7C4"
                    fillOpacity="0.88"
                    stroke="#1E4D36"
                    strokeWidth="0.55"
                  />
                  <text x="74" y="31" fontSize="3.2" fill="#122E21" fontWeight="600">Block III</text>

                  {/* Block IV */}
                  <polygon
                    points="98,12 126,18 122,42 96,46"
                    fill="#A8CCB6"
                    fillOpacity="0.82"
                    stroke="#1E4D36"
                    strokeWidth="0.55"
                  />
                  <text x="103" y="29" fontSize="3.0" fill="#122E21" fontWeight="600">Block IV</text>

                  {/* Block I */}
                  <polygon
                    points="46,56 88,51 92,77 48,84"
                    fill="#95C1A5"
                    fillOpacity="0.90"
                    stroke="#122E21"
                    strokeWidth="0.7"
                  />
                  <text x="58" y="65" fontSize="3.4" fill="#122E21" fontWeight="700">Block I</text>

                  {/* Block II */}
                  <polygon
                    points="88,51 124,42 120,68 92,77"
                    fill="#B0D3BC"
                    fillOpacity="0.85"
                    stroke="#1E4D36"
                    strokeWidth="0.55"
                  />
                  <text x="99" y="62" fontSize="3.2" fill="#122E21" fontWeight="600">Block II</text>
                </g>
              )}

              {/* Rivers and Lagoons */}
              {showWater && (
                <g>
                  {/* Menik Ganga */}
                  <path
                    d="M 60,0 C 66,18 76,34 86,52 C 90,62 92,70 94,77"
                    fill="none"
                    stroke="#3C8BB0"
                    strokeWidth="1.05"
                    strokeLinecap="round"
                  />
                  {/* Kumbukkan Oya */}
                  <path
                    d="M 118,0 C 122,18 126,34 127,48 C 126,56 124,62 122,68"
                    fill="none"
                    stroke="#3C8BB0"
                    strokeWidth="1.0"
                    strokeLinecap="round"
                  />
                  {/* Buttuwa Lagoon */}
                  <ellipse cx="69" cy="71" rx="4.2" ry="1.9" fill="#529FC3" stroke="#2D6E8C" strokeWidth="0.35" />
                </g>
              )}

              {/* Coast & orientation labels */}
              <text x="8" y="9" fontSize="2.7" fill="#4B5952" fontWeight="500">
                N ↑ · Schematic Park Orientation
              </text>
              <text x="108" y="88" fontSize="3.2" fill="#2A6582" letterSpacing="1.2" fontWeight="600">
                INDIAN OCEAN
              </text>
            </svg>

            {/* Interactive Pins */}
            {visibleLocations.map((loc) => {
              const isActive = loc.id === selected.id;
              const pinStyle =
                loc.type === 'gate'
                  ? 'bg-[#122E21] text-white'
                  : loc.type === 'heritage'
                    ? 'bg-[#7A542B] text-white'
                    : loc.type === 'town'
                      ? 'bg-[#4B5952] text-white'
                      : loc.type === 'lagoon' || loc.type === 'river'
                        ? 'bg-[#2C7294] text-white'
                        : 'bg-[#1E4D36] text-white';
              return (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => setSelectedId(loc.id)}
                  style={{ left: `${loc.coordinates.x}%`, top: `${loc.coordinates.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium shadow-md transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#122E21] ${pinStyle} ${
                    isActive ? 'z-20 scale-110 ring-2 ring-white' : 'z-10 hover:scale-105 opacity-95'
                  }`}
                  aria-label={`Inspect ${loc.name}`}
                >
                  <MapPin className="h-3 w-3 shrink-0" />
                  <span className="hidden whitespace-nowrap sm:inline">
                    {loc.name === 'Yala Wilderness Coast'
                      ? 'Yala Coast'
                      : loc.name === 'Magul Maha Viharaya'
                        ? 'Magul Maha'
                        : loc.name === 'Kumbukkan Oya'
                          ? 'Kumbukkan'
                          : loc.name.split(' ')[0]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#D6E1DC] bg-white px-5 py-2.5 text-xs text-[#4B5952]">
          <div className="flex flex-wrap items-center gap-4">
            <span>{PARK_BLOCKS.length} gazetted blocks · ~979 km²</span>
            <span aria-hidden="true">·</span>
            <span>Interactive schematic geography (not for live turn-by-turn navigation)</span>
          </div>
          <a
            href={`https://www.openstreetmap.org/?mlat=${selected.coordinates.lat}&mlon=${selected.coordinates.lng}#map=11/${selected.coordinates.lat}/${selected.coordinates.lng}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-[#1E4D36] hover:underline"
          >
            Open coordinates
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>

      {/* Inspector panel */}
      <aside className="flex flex-col overflow-hidden rounded-2xl border border-[#D6E1DC] bg-white lg:col-span-4">
        <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#D6E1DC]">
          <SafePhoto src={selected.photo} alt={selected.name} />
        </div>
        <div className="flex flex-1 flex-col p-6">
          <div className="text-xs font-mono text-[#1E4D36]">
            {selected.insidePark ? 'Inside Park Boundary' : 'Outside / Nearby Site'}
            {selected.block ? ` · ${selected.block}` : ''}
          </div>
          <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#122E21]">
            {selected.name}
          </h3>
          <p className="text-sm text-[#4B5952]">{selected.sinhalaName}</p>
          <p className="mt-1 font-mono text-[11px] text-[#4B5952] tabular-nums">
            {selected.coordinates.lat.toFixed(4)}° N, {selected.coordinates.lng.toFixed(4)}° E
          </p>

          <dl className="mt-5 space-y-3 border-t border-[#D6E1DC] pt-4 text-sm">
            <div>
              <dt className="text-xs font-semibold text-[#122E21]">Historical Context</dt>
              <dd className="mt-0.5 leading-relaxed text-[#4B5952]">{selected.history}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-[#122E21]">Geography</dt>
              <dd className="mt-0.5 leading-relaxed text-[#4B5952]">{selected.geography}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-[#122E21]">Natural Attractions</dt>
              <dd className="mt-0.5 leading-relaxed text-[#4B5952]">{selected.attractions}</dd>
            </div>
          </dl>

          <div className="mt-auto pt-5">
            <a
              href={`https://www.openstreetmap.org/?mlat=${selected.coordinates.lat}&mlon=${selected.coordinates.lng}#map=12/${selected.coordinates.lat}/${selected.coordinates.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1E4D36] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#122E21]"
            >
              View on OpenStreetMap
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </aside>
    </div>
  );
}
