import { useState } from 'react';
import {
  Bird,
  Bug,
  Compass,
  Feather,
  Fish,
  Footprints,
  Leaf,
  Mountain,
  Shell,
  Trees,
  Waves,
} from 'lucide-react';
import { SpeciesRecord } from '../types/yala';

interface SafePhotoProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fallbackTitle?: string;
}

export function SafePhoto({
  src,
  alt,
  className = 'h-full w-full object-cover',
  loading = 'lazy',
  fallbackTitle,
}: SafePhotoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#E3EFF5] via-[#F6F2EA] to-[#DDE8E2] p-6 text-center text-[#1E4D36]">
        <Mountain className="mb-2 h-8 w-8 opacity-60" strokeWidth={1.5} />
        <p className="font-editorial text-sm font-semibold">{fallbackTitle || alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

interface FieldGuidePlateProps {
  symbol: SpeciesRecord['plateSymbol'];
  scientificName: string;
  englishName: string;
  category: SpeciesRecord['category'];
}

export function FieldGuidePlate({
  symbol,
  scientificName,
  englishName,
  category,
}: FieldGuidePlateProps) {
  const bgClass =
    category === 'birds'
      ? 'bg-gradient-to-br from-[#EFF6FA] to-[#E2EEF4]'
      : category === 'reptiles'
        ? 'bg-gradient-to-br from-[#F2F4EE] to-[#E4EAE0]'
        : category === 'other'
          ? 'bg-gradient-to-br from-[#F4F6F5] to-[#E4ECEA]'
          : 'bg-gradient-to-br from-[#F6F2EA] to-[#ECE5D7]';

  const renderIcon = () => {
    const props = { className: 'h-14 w-14 text-[#1E4D36]/80', strokeWidth: 1.25 };
    switch (symbol) {
      case 'cat':
      case 'bear':
      case 'deer':
      case 'boar':
      case 'canid':
      case 'bovid':
      case 'elephant':
      case 'primate':
      case 'small-mammal':
        return <Footprints {...props} />;
      case 'otter':
      case 'fish':
        return <Fish {...props} />;
      case 'stork':
      case 'waterbird':
        return <Waves {...props} />;
      case 'peafowl':
      case 'hornbill':
        return <Feather {...props} />;
      case 'eagle':
      case 'owl':
      case 'kingfisher':
        return <Bird {...props} />;
      case 'turtle':
        return <Shell {...props} />;
      case 'croc':
      case 'snake':
      case 'lizard':
        return <Trees {...props} />;
      case 'butterfly':
      case 'dragonfly':
      case 'frog':
        return <Bug {...props} />;
      default:
        return <Leaf {...props} />;
    }
  };

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden p-5 ${bgClass}`}
    >
      <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[#4B5952]">
        <span>Field Plate</span>
        <span>{category}</span>
      </div>

      <div className="my-auto flex flex-col items-center justify-center py-4 text-center">
        <div className="mb-3 flex h-24 w-24 items-center justify-center rounded-full border border-[#1E4D36]/15 bg-white/60">
          {renderIcon()}
        </div>
        <p className="font-editorial text-sm italic text-[#1E4D36]">{scientificName}</p>
      </div>

      <div className="flex items-center justify-between border-t border-[#1E4D36]/10 pt-2.5 text-[11px] text-[#4B5952]">
        <span className="truncate">{englishName}</span>
        <Compass className="h-3.5 w-3.5 shrink-0 opacity-60" strokeWidth={1.5} />
      </div>
    </div>
  );
}
