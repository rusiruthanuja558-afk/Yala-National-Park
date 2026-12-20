import { useEffect, useState } from 'react';
import { Check, Share2, X } from 'lucide-react';
import { SpeciesRecord } from '../types/yala';
import { FieldGuidePlate, SafePhoto } from './SpecimenImage';

interface SpeciesModalProps {
  species: SpeciesRecord | null;
  onClose: () => void;
}

export function SpeciesModal({ species, onClose }: SpeciesModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!species) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [species, onClose]);

  if (!species) return null;

  const handleShare = async () => {
    const text = `${species.englishName} (${species.scientificName}) — ${species.sinhalaName} · Yala National Park`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const rows: { label: string; value: string }[] = [
    { label: 'Physical Characteristics', value: species.physicalCharacteristics },
    { label: 'Habitat', value: species.habitat },
    { label: 'Diet', value: species.diet },
    { label: 'Behaviour', value: species.behaviour },
    { label: 'Reproduction', value: species.reproduction },
    { label: 'Distribution', value: species.distribution },
    { label: 'IUCN Conservation Status', value: species.conservationStatus },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#122E21]/65 p-4 backdrop-blur-sm md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="species-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#D6E1DC] bg-white/95 px-6 py-4 backdrop-blur-sm">
          <div className="text-xs font-mono text-[#4B5952]">
            {species.category.toUpperCase()} · {species.subGroup}
            {species.endemic ? ' · Endemic to Sri Lanka' : ''}
            {species.migratory ? ' · Migratory' : ''}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#D6E1DC] px-3 py-1.5 text-xs font-medium text-[#1A211E] transition-colors hover:bg-[#F2F7FA]"
              aria-label={`Copy details for ${species.englishName}`}
            >
              {copied ? <Check className="h-3.5 w-3.5 text-[#1E4D36]" /> : <Share2 className="h-3.5 w-3.5" />}
              {copied ? 'Copied' : 'Share'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[#D6E1DC] p-1.5 text-[#1A211E] transition-colors hover:bg-[#F6F2EA]"
              aria-label="Close species profile"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="grid gap-8 p-6 md:grid-cols-12 md:p-8">
          <div className="md:col-span-5">
            <div className="aspect-[4/3] overflow-hidden rounded-xl border border-[#D6E1DC]">
              {species.featuredPhoto ? (
                <SafePhoto src={species.featuredPhoto} alt={species.englishName} />
              ) : (
                <FieldGuidePlate
                  symbol={species.plateSymbol}
                  scientificName={species.scientificName}
                  englishName={species.englishName}
                  category={species.category}
                />
              )}
            </div>

            <div className="mt-5 border-t border-[#D6E1DC] pt-4">
              <div className="text-xs text-[#4B5952]">Names Across Languages</div>
              <dl className="mt-2 space-y-2 text-sm">
                <div className="flex justify-between gap-4 border-b border-[#D6E1DC]/60 pb-1.5">
                  <dt className="text-[#4B5952]">English</dt>
                  <dd className="font-medium text-[#1A211E] text-right">{species.englishName}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-[#D6E1DC]/60 pb-1.5">
                  <dt className="text-[#4B5952]">සිංහල</dt>
                  <dd className="font-medium text-[#1A211E] text-right">{species.sinhalaName}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-[#D6E1DC]/60 pb-1.5">
                  <dt className="text-[#4B5952]">தமிழ்</dt>
                  <dd className="font-medium text-[#1A211E] text-right">{species.tamilName}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#4B5952]">Scientific</dt>
                  <dd className="font-editorial italic text-[#1E4D36] text-right">
                    {species.scientificName}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="md:col-span-7">
            <h2
              id="species-modal-title"
              className="font-editorial text-3xl font-semibold text-[#122E21]"
            >
              {species.englishName}
            </h2>
            <p className="mt-1 font-editorial text-lg italic text-[#1E4D36]">
              {species.scientificName}
            </p>
            <p className="mt-1 text-sm text-[#4B5952]">
              {species.sinhalaName} · {species.tamilName}
            </p>

            <dl className="mt-6 divide-y divide-[#D6E1DC]">
              {rows.map((row) => (
                <div key={row.label} className="grid gap-1 py-3 sm:grid-cols-12 sm:gap-4">
                  <dt className="text-xs font-semibold tracking-wide text-[#1E4D36] sm:col-span-4">
                    {row.label}
                  </dt>
                  <dd className="text-sm leading-relaxed text-[#1A211E] sm:col-span-8">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 rounded-xl bg-[#F2F7FA] p-5">
              <h3 className="text-sm font-semibold text-[#122E21]">Interesting Field Facts</h3>
              <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[#1A211E]">
                {species.interestingFacts.map((fact) => (
                  <li key={fact} className="flex gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1E4D36]" aria-hidden="true" />
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
