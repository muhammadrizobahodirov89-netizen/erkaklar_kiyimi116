import { useState } from 'react';
import type { Product } from '../types';

interface ProductArtworkProps {
  product: Product;
  className?: string;
}

export function ProductArtwork({ product, className = '' }: ProductArtworkProps) {
  const [imgError, setImgError] = useState(false);

  if (product.image && !imgError) {
    return (
      <img
        src={product.image}
        alt={product.name}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02] ${className}`}
      />
    );
  }

  return (
    <div
      className={`w-full h-full flex flex-col items-center justify-center relative overflow-hidden bg-[#ECEEF1] text-[#14171A] ${className}`}
    >
      <div
        className="absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, rgba(20,23,26,0.04) 0px, rgba(20,23,26,0.04) 1px, transparent 1px, transparent 10px)',
        }}
      />
      <div className="relative z-10 flex flex-col items-center gap-3 px-6 text-center">
        <GarmentSilhouetteSVG type={product.garmentSilhouette} swatchHex={product.swatchHex} />
        <div className="flex items-center gap-2 text-xs text-[#4A5056]">
          <span
            className="inline-block w-3 h-3 rounded-sm border border-black/15 shrink-0"
            style={{ backgroundColor: product.swatchHex }}
          />
          <span>{product.color}</span>
        </div>
      </div>
    </div>
  );
}

function GarmentSilhouetteSVG({
  type,
  swatchHex,
}: {
  type: Product['garmentSilhouette'];
  swatchHex: string;
}) {
  if (type === 'coat') {
    return (
      <svg width="96" height="96" viewBox="0 0 96 96" fill="none" aria-hidden="true">
        <path
          d="M34 14L48 22L62 14L76 24L84 62L72 65L68 38V82H28V38L24 65L12 62L20 24L34 14Z"
          fill={swatchHex}
          fillOpacity="0.16"
          stroke="#14171A"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M48 22V82M38 20L48 36L58 20" stroke="#14171A" strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="44" cy="48" r="1.5" fill="#14171A" />
        <circle cx="44" cy="58" r="1.5" fill="#14171A" />
      </svg>
    );
  }

  if (type === 'knitwear') {
    return (
      <svg width="96" height="96" viewBox="0 0 96 96" fill="none" aria-hidden="true">
        <path
          d="M35 16C39 22 57 22 61 16L76 26L84 50L72 54L67 37V78H29V37L24 54L12 50L20 26L35 16Z"
          fill={swatchHex}
          fillOpacity="0.18"
          stroke="#14171A"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M40 19L48 33L56 19M48 27V39" stroke="#14171A" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M29 73H67" stroke="#14171A" strokeWidth="1.2" strokeDasharray="2 2" />
      </svg>
    );
  }

  return (
    <svg width="96" height="96" viewBox="0 0 96 96" fill="none" aria-hidden="true">
      <path
        d="M36 15L48 21L60 15L75 24L84 52L73 56L67 36V79H29V36L23 56L12 52L21 24L36 15Z"
        fill={swatchHex}
        fillOpacity="0.18"
        stroke="#14171A"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M36 15L48 28L60 15M48 28V79" stroke="#14171A" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="48" cy="40" r="1.4" fill="#14171A" />
      <circle cx="48" cy="52" r="1.4" fill="#14171A" />
      <circle cx="48" cy="64" r="1.4" fill="#14171A" />
    </svg>
  );
}
