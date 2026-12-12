import { useState } from 'react';
import type { GearProduct } from '../types';

interface ProductArtworkProps {
  product: GearProduct;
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
      className={`w-full h-full flex flex-col items-center justify-center relative overflow-hidden bg-[#ECEEF2] text-[#14171A] ${className}`}
    >
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(rgba(20,23,26,0.08) 1px, transparent 1px)',
          backgroundSize: '14px 14px',
        }}
      />
      <div className="relative z-10 flex flex-col items-center gap-2.5 px-5 text-center">
        <GearSchematicSVG type={product.schematicType} />
        <div className="font-mono-tech text-[11px] font-medium text-[#4A5056]">
          {product.brand} · {product.condition}
        </div>
      </div>
    </div>
  );
}

function GearSchematicSVG({ type }: { type: GearProduct['schematicType'] }) {
  if (type === 'light') {
    return (
      <svg width="96" height="84" viewBox="0 0 96 84" fill="none" aria-hidden="true">
        <rect x="26" y="18" width="44" height="30" rx="4" fill="#1E3A8A" fillOpacity="0.1" stroke="#14171A" strokeWidth="1.5" />
        <path d="M16 14L26 22V44L16 52V14Z" fill="#14171A" fillOpacity="0.08" stroke="#14171A" strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="52" cy="33" r="6" stroke="#1E3A8A" strokeWidth="1.5" />
        <path d="M48 48V74M48 64L34 76M48 64L62 76" stroke="#14171A" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg width="104" height="84" viewBox="0 0 104 84" fill="none" aria-hidden="true">
      <rect x="14" y="24" width="76" height="44" rx="5" fill="#1E3A8A" fillOpacity="0.08" stroke="#14171A" strokeWidth="1.5" />
      <path d="M36 24L41 14H63L68 24" stroke="#14171A" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="54" cy="46" r="15" fill="white" fillOpacity="0.7" stroke="#14171A" strokeWidth="1.5" />
      <circle cx="54" cy="46" r="9" stroke="#1E3A8A" strokeWidth="1.5" />
      <circle cx="54" cy="46" r="3" fill="#1E3A8A" />
      <rect x="22" y="19" width="9" height="5" rx="1" fill="#14171A" />
      <circle cx="79" cy="33" r="2.2" fill="#1E3A8A" />
    </svg>
  );
}
