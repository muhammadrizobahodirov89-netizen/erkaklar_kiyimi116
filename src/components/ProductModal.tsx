import { useState, useEffect } from 'react';
import { X, MessageSquare, ShoppingBag } from 'lucide-react';
import { formatUZS, STORE_CATALOG } from '../data/catalog';
import type { Product } from '../types';
import { ProductArtwork } from './ProductArtwork';

interface ProductModalProps {
  product: Product | null;
  recommendedSizeLabel: string;
  onClose: () => void;
  onAddToCart: (product: Product, size: string) => void;
  onAskStylistAboutProduct: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

export function ProductModal({
  product,
  recommendedSizeLabel,
  onClose,
  onAddToCart,
  onAskStylistAboutProduct,
  onSelectProduct,
}: ProductModalProps) {
  const [selectedSize, setSelectedSize] = useState<string>('');

  useEffect(() => {
    if (!product) return;
    if (product.sizes.includes(recommendedSizeLabel)) {
      setSelectedSize(recommendedSizeLabel);
    } else {
      setSelectedSize(product.sizes[0]);
    }
  }, [product, recommendedSizeLabel]);

  if (!product) return null;

  const pairings = product.pairWithIds
    .map((id) => STORE_CATALOG.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      onClick={onClose}
    >
      <div
        className="w-full max-w-[920px] bg-white rounded-xl border border-[#E2E5E9] overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E2E5E9]">
          <div className="text-xs font-medium text-[#4A5056]">
            {product.category} · {product.fit} · {product.color}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Yopish"
            className="p-2 text-[#4A5056] hover:text-[#14171A] rounded-lg cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-6 bg-[#ECEEF1] aspect-[4/3] md:aspect-auto md:min-h-[380px]">
            <ProductArtwork product={product} />
          </div>

          <div className="md:col-span-6 p-6 flex flex-col justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#14171A] mb-2">
                {product.name}
              </h3>
              <div className="text-lg font-semibold text-[#1B365D] tabular-nums mb-4">
                {formatUZS(product.priceUZS)}
              </div>

              <p className="text-sm text-[#4A5056] leading-relaxed mb-4">{product.description}</p>

              <div className="space-y-2 text-xs text-[#4A5056] py-3 border-y border-[#E2E5E9] mb-4">
                <div>
                  <span className="font-semibold text-[#14171A]">Mato tarkibi: </span>
                  {product.fabric}
                </div>
                <div>
                  <span className="font-semibold text-[#14171A]">Tadbir va fasl: </span>
                  {product.occasions.join(', ')} · {product.seasons.join(', ')}
                </div>
                <div>
                  <span className="font-semibold text-[#14171A]">Stilist tavsiyasi: </span>
                  {product.stylingNote}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="font-semibold text-[#14171A]">O&apos;lchamni tanlang</span>
                  {product.sizes.includes(recommendedSizeLabel) && (
                    <span className="text-[#1B365D] font-medium tabular-nums">
                      Sizga mos: {recommendedSizeLabel}
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`px-3 py-2 text-xs font-medium rounded-lg border tabular-nums transition-colors whitespace-nowrap cursor-pointer ${
                        selectedSize === size
                          ? 'bg-[#1B365D] text-white border-[#1B365D]'
                          : 'bg-white text-[#14171A] border-[#D4D8DD] hover:border-[#14171A]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, selectedSize || product.sizes[0]);
                  onClose();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#1B365D] hover:bg-[#142947] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Savatga qo&apos;shish</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onAskStylistAboutProduct(product);
                  onClose();
                }}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-[#14171A] bg-[#F1F3F5] hover:bg-[#E2E5E9] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Kombinatsiya so&apos;rash</span>
              </button>
            </div>
          </div>
        </div>

        {pairings.length > 0 && (
          <div className="px-6 py-4 bg-[#F8F9FA] border-t border-[#E2E5E9]">
            <div className="text-xs font-semibold text-[#14171A] mb-3">
              Stilist tavsiya etadigan mos juftliklar
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {pairings.map((pair) => (
                <button
                  key={pair.id}
                  type="button"
                  onClick={() => onSelectProduct(pair)}
                  className="flex items-center gap-3 p-2.5 bg-white border border-[#E2E5E9] hover:border-[#1B365D] rounded-lg text-left transition-colors cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-md overflow-hidden shrink-0 bg-[#ECEEF1]">
                    <ProductArtwork product={pair} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-[#14171A] truncate">{pair.name}</div>
                    <div className="text-xs text-[#1B365D] tabular-nums mt-0.5">
                      {formatUZS(pair.priceUZS)}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
