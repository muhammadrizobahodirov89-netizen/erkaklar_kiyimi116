import { useState, useEffect } from 'react';
import { X, MessageSquare, ShoppingBag, Plus } from 'lucide-react';
import { formatUSD, formatUZS, GEAR_CATALOG } from '../data/catalog';
import type { GearProduct } from '../types';
import { ProductArtwork } from './ProductArtwork';

interface ProductModalProps {
  product: GearProduct | null;
  onClose: () => void;
  onAddToCart: (product: GearProduct, packageOption: string) => void;
  onAskConsultantAboutProduct: (product: GearProduct) => void;
  onSelectProduct: (product: GearProduct) => void;
}

export function ProductModal({
  product,
  onClose,
  onAddToCart,
  onAskConsultantAboutProduct,
  onSelectProduct,
}: ProductModalProps) {
  const [selectedOption, setSelectedOption] = useState<string>('');

  useEffect(() => {
    if (!product) return;
    setSelectedOption(`${product.condition} · ${product.warranty}`);
  }, [product]);

  if (!product) return null;

  const packageOptions = [
    `${product.condition} · ${product.warranty}`,
    "Trade-in (Eski texnikani topshirish bilan)",
    "Uzum Nasiya (Muddatli to'lov)",
  ];

  const kitItems = product.kitWithIds
    .map((id) => GEAR_CATALOG.find((p) => p.id === id))
    .filter((p): p is GearProduct => Boolean(p));

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      onClick={onClose}
    >
      <div
        className="w-full max-w-[960px] bg-white rounded-xl border border-[#E2E5E9] overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E2E5E9]">
          <div className="text-xs font-medium text-[#4A5056]">
            {product.brand} · {product.category} · {product.condition}
            {product.shutterCount ? ` (${product.shutterCount})` : ''}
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
          <div className="md:col-span-5 bg-[#ECEEF2] aspect-[4/3] md:aspect-auto md:min-h-[400px]">
            <ProductArtwork product={product} />
          </div>

          <div className="md:col-span-7 p-6 flex flex-col justify-between gap-5">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#14171A] mb-2">
                {product.name}
              </h3>

              <div className="flex items-baseline gap-3 mb-4">
                <span className="font-mono-tech text-xl font-bold text-[#1E3A8A]">
                  {formatUSD(product.priceUSD)}
                </span>
                <span className="text-sm text-[#4A5056] tabular-nums">
                  ({formatUZS(product.priceUZS)})
                </span>
              </div>

              {/* 3 Required Expert Pillars */}
              <div className="space-y-2.5 text-xs text-[#4A5056] py-3.5 border-y border-[#E2E5E9] mb-4">
                <div>
                  <span className="font-semibold text-[#14171A]">1. Sensor va sifat: </span>
                  {product.threePillars.sensorQuality}
                </div>
                <div>
                  <span className="font-semibold text-[#14171A]">2. Video imkoniyati: </span>
                  {product.threePillars.videoCapability}
                </div>
                <div>
                  <span className="font-semibold text-[#14171A]">3. Kimlar uchun ideal: </span>
                  {product.threePillars.idealUser}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs mb-4">
                <div className="bg-[#F7F8FA] p-2.5 rounded-lg border border-[#E2E5E9]">
                  <div className="text-[#4A5056]">Avtofokus</div>
                  <div className="font-medium text-[#14171A] mt-0.5">{product.autofocusSpec}</div>
                </div>
                <div className="bg-[#F7F8FA] p-2.5 rounded-lg border border-[#E2E5E9]">
                  <div className="text-[#4A5056]">Stabilizatsiya</div>
                  <div className="font-medium text-[#14171A] mt-0.5">
                    {product.stabilizationSpec}
                  </div>
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold text-[#14171A] mb-2">
                  Xarid shartini tanlang
                </div>
                <div className="flex flex-wrap gap-2">
                  {packageOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSelectedOption(opt)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                        selectedOption === opt
                          ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                          : 'bg-white text-[#14171A] border-[#D4D8DD] hover:border-[#14171A]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, selectedOption);
                  onClose();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#1E3A8A] hover:bg-[#172D6B] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Savatga qo&apos;shish</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onAskConsultantAboutProduct(product);
                  onClose();
                }}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-[#14171A] bg-[#F1F3F5] hover:bg-[#E2E5E9] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Komplektatsiya so&apos;rash</span>
              </button>
            </div>
          </div>
        </div>

        {/* Cross-sell Komplektatsiya */}
        {kitItems.length > 0 && (
          <div className="px-6 py-4 bg-[#F7F8FA] border-t border-[#E2E5E9]">
            <div className="text-xs font-semibold text-[#14171A] mb-3">
              Tavsiya etilgan komplektatsiya (obyektiv, SD karta, stabilizator, chiroq)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {kitItems.map((kit) => (
                <div
                  key={kit.id}
                  className="flex items-center justify-between gap-2 p-2.5 bg-white border border-[#E2E5E9] rounded-lg"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProduct(kit)}
                    className="flex items-center gap-2.5 min-w-0 text-left cursor-pointer"
                  >
                    <div className="w-11 h-11 rounded-md overflow-hidden shrink-0 bg-[#ECEEF2]">
                      <ProductArtwork product={kit} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[#14171A] truncate hover:text-[#1E3A8A]">
                        {kit.name}
                      </div>
                      <div className="font-mono-tech text-xs text-[#1E3A8A] mt-0.5">
                        {formatUSD(kit.priceUSD)}
                      </div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => onAddToCart(kit, kit.condition)}
                    aria-label={`${kit.name} savatga qo'shish`}
                    className="p-1.5 text-[#1E3A8A] hover:bg-[#F1F5F9] rounded-md shrink-0 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
