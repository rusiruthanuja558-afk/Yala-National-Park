import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, X } from 'lucide-react';
import { GalleryItem } from '../types/yala';
import { SafePhoto } from './SpecimenImage';

interface LightboxModalProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [activeIndex, items.length, onClose, onChangeIndex]);

  if (activeIndex === null || !items[activeIndex]) return null;
  const item = items[activeIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0C1D15]/95 p-4 backdrop-blur-sm md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`Photo preview: ${item.title}`}
      onClick={onClose}
    >
      <div className="flex w-full max-w-6xl items-center justify-between pb-4 text-white">
        <div className="text-xs font-mono text-white/75">
          {activeIndex + 1} / {items.length} · {item.category} · {item.location}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close photo preview"
          className="rounded-lg border border-white/25 p-2 text-white hover:bg-white/10"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div
        className="relative flex max-h-[70vh] w-full max-w-6xl flex-1 items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
          aria-label="Previous photograph"
          className="absolute left-2 z-10 rounded-full bg-black/50 p-2.5 text-white hover:bg-black/75 md:left-4"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>

        <SafePhoto
          src={item.photo}
          alt={item.title}
          className="max-h-[70vh] w-auto rounded-xl object-contain shadow-2xl"
        />

        <button
          type="button"
          onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
          aria-label="Next photograph"
          className="absolute right-2 z-10 rounded-full bg-black/50 p-2.5 text-white hover:bg-black/75 md:right-4"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>

      <div className="mt-4 max-w-3xl text-center text-white" onClick={(e) => e.stopPropagation()}>
        <h3 className="font-editorial text-xl font-semibold">{item.title}</h3>
        <p className="mt-1 text-sm text-white/80">{item.caption}</p>
        <p className="mt-2 font-mono text-xs text-white/60">Typical field exposure: {item.exifHint}</p>
      </div>
    </div>
  );
}

interface VideoReelModalProps {
  video: {
    id: string;
    title: string;
    category: string;
    duration: string;
    frames: string[];
    captions: string[];
  } | null;
  onClose: () => void;
}

export function VideoReelModal({ video, onClose }: VideoReelModalProps) {
  const [frameIndex, setFrameIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    setFrameIndex(0);
    setPlaying(true);
  }, [video]);

  useEffect(() => {
    if (!video || !playing) return;
    const timer = setInterval(() => {
      setFrameIndex((i) => (i + 1) % video.frames.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [video, playing]);

  useEffect(() => {
    if (!video) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [video, onClose]);

  if (!video) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C1D15]/92 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl overflow-hidden rounded-2xl bg-[#122E21] text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/15 px-6 py-4">
          <div>
            <p className="text-xs text-white/70">{video.category} · Visual Documentary Essay</p>
            <h3 className="font-editorial text-xl font-semibold">{video.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close documentary reel"
            className="rounded-lg border border-white/20 p-1.5 text-white hover:bg-white/10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="relative aspect-[16/9] w-full overflow-hidden bg-black">
          <SafePhoto
            src={video.frames[frameIndex]}
            alt={video.captions[frameIndex]}
            className={`h-full w-full object-cover transition-opacity duration-700 ${
              playing ? 'hero-reel-motion' : ''
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6">
            <p className="max-w-2xl text-sm leading-relaxed text-white/95 md:text-base">
              {video.captions[frameIndex]}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between px-6 py-4">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-2 rounded-lg bg-white/15 px-4 py-2 text-xs font-medium text-white hover:bg-white/25"
          >
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {playing ? 'Pause Storyboard' : 'Play Storyboard'}
          </button>
          <div className="flex items-center gap-2">
            {video.frames.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setFrameIndex(idx)}
                aria-label={`Jump to chapter ${idx + 1}`}
                className={`h-2 rounded-full transition-all ${
                  idx === frameIndex ? 'w-8 bg-white' : 'w-2 bg-white/40 hover:bg-white/70'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
