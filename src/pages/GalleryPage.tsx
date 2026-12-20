import { useMemo, useState } from 'react';
import { Maximize2, Play } from 'lucide-react';
import { LightboxModal, VideoReelModal } from '../components/LightboxModal';
import { RevealHeading, ScrollReveal } from '../components/MotionPrimitives';
import { SafePhoto } from '../components/SpecimenImage';
import { GALLERY_ITEMS, VIDEO_SHOWCASE } from '../data/parkData';
import { TranslationPack } from '../data/translations';
import { GalleryItem } from '../types/yala';
import { filterGallery } from '../utils/yalaLogic';

interface GalleryPageProps {
  t: TranslationPack;
}

const CATEGORIES: (GalleryItem['category'] | 'All')[] = [
  'All',
  'Leopards',
  'Elephants',
  'Birds',
  'Landscapes',
  'Safari Jeeps',
  'Beaches',
  'Forests',
  'Sunsets',
];

export function GalleryPage({ t }: GalleryPageProps) {
  const [category, setCategory] = useState<GalleryItem['category'] | 'All'>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeVideo, setActiveVideo] = useState<(typeof VIDEO_SHOWCASE)[number] | null>(null);

  const visibleItems = useMemo(() => filterGallery(GALLERY_ITEMS, category), [category]);

  return (
    <div className="animate-page-enter">
      {/* Header */}
      <section className="border-b border-[#D6E1DC] bg-[#F2F7FA] pt-28 pb-14">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <p className="text-xs font-medium tracking-wider text-[#1E4D36] uppercase">
            Photo Archive · Visual Documentary Essays
          </p>
          <RevealHeading as="h1" className="text-gradient-forest mt-3 font-editorial text-4xl font-semibold md:text-5xl">
            {t.sections.galleryTitle}
          </RevealHeading>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#4B5952]">
            Filter high-resolution wildlife and landscape photographs across Yala’s dry-zone forests, lagoons, beaches, and open tracks. Click any photograph for full-screen preview.
          </p>
        </div>
      </section>

      {/* Filter & Masonry Photo Grid */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="flex flex-wrap gap-2 pb-8">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                  category === cat
                    ? 'bg-[#1E4D36] text-white'
                    : 'bg-[#F2F7FA] text-[#122E21] hover:bg-[#E3EFF5]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <ScrollReveal variant="stagger" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className={`tilt-card-shell group relative overflow-hidden rounded-2xl border border-[#D6E1DC] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4D36] ${
                  item.aspect === 'wide' ? 'sm:col-span-2 aspect-[16/9]' : 'aspect-[4/3]'
                }`}
                aria-label={`Open full preview of ${item.title}`}
              >
                <SafePhoto
                  src={item.photo}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="glass-overlay-bar absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white transition-transform duration-300">
                  <div>
                    <p className="text-[11px] text-white/85">
                      {item.category} · {item.location}
                    </p>
                    <h2 className="mt-1 font-editorial text-xl font-semibold">{item.title}</h2>
                  </div>
                  <span className="rounded-full bg-white/20 p-2 backdrop-blur-sm transition-transform group-hover:scale-110">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </div>
              </button>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* Video Documentary Showcase */}
      <section id="video-gallery" className="bg-[#F6F2EA] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-[#1E4D36] uppercase">
              Field Storyboards · Motion Essays
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#122E21] md:text-4xl">
              {t.sections.videoTitle}
            </h2>
            <p className="mt-3 text-sm text-[#4B5952]">
              Launch any visual documentary reel below to step through curated sequences depicting Yala’s leopards, elephants, lagoons, and undeveloped coastline.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {VIDEO_SHOWCASE.map((vid) => (
              <button
                key={vid.id}
                type="button"
                onClick={() => setActiveVideo(vid)}
                className="tilt-card-shell group flex flex-col overflow-hidden rounded-2xl border border-[#E8E0D2] bg-white text-left transition-shadow hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <SafePhoto
                    src={vid.thumbnail}
                    alt={vid.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/30 transition-colors group-hover:bg-black/40" />
                  <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#122E21] shadow-lg transition-transform group-hover:scale-110">
                    <Play className="ml-0.5 h-6 w-6 fill-current" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-mono text-[#1E4D36]">
                    {vid.category} · {vid.duration}
                  </p>
                  <h3 className="mt-2 font-editorial text-xl font-semibold text-[#122E21]">
                    {vid.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5952]">{vid.summary}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <LightboxModal
        items={visibleItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(idx) => setLightboxIndex(idx)}
      />

      <VideoReelModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </div>
  );
}
