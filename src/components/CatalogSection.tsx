import { useState } from 'react';
import { Plus, GitCompare, MessageSquare } from 'lucide-react';
import { formatUSD, formatUZS, GEAR_CATALOG } from '../data/catalog';
import type { GearCategory, GearProduct } from '../types';
import { ProductArtwork } from './ProductArtwork';

interface CatalogSectionProps {
  onSelectProduct: (product: GearProduct) => void;
  onQuickAdd: (product: GearProduct, packageOption: string) => void;
  onAskCompareInChat: (first: GearProduct, second: GearProduct) => void;
}

const CATEGORIES: ('Barchasi' | GearCategory)[] = [
  'Barchasi',
  'Kameralar',
  'Obyektivlar',
  'Dron va Stabilizator',
  'Chiroq va Audio',
  'Komplektatsiya',
];

export function CatalogSection({
  onSelectProduct,
  onQuickAdd,
  onAskCompareInChat,
}: CatalogSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'Barchasi' | GearCategory>('Barchasi');
  const [compareIds, setCompareIds] = useState<string[]>([]);

  const filteredProducts =
    selectedCategory === 'Barchasi'
      ? GEAR_CATALOG
      : GEAR_CATALOG.filter((p) => p.category === selectedCategory);

  function toggleCompare(id: string) {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 2) return [prev[1], id];
      return [...prev, id];
    });
  }

  const comparedItems = compareIds
    .map((id) => GEAR_CATALOG.find((p) => p.id === id))
    .filter((p): p is GearProduct => Boolean(p));

  return (
    <section id="katalog" className="py-14 lg:py-16 border-b border-[#E2E5E9] bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-medium text-[#4A5056] mb-1.5">
              Do&apos;kon zaxirasi · {filteredProducts.length} ta model · 1 yil rasmiy kafolat
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#14171A] text-balance">
              Foto va video texnika katalogi
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Texnika kategoriyalari"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F1F3F5] rounded-lg self-start"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-white text-[#14171A] shadow-xs'
                    : 'text-[#4A5056] hover:text-[#14171A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Side-by-side comparison workbench when user selects 1 or 2 items */}
        {comparedItems.length > 0 && (
          <div className="mb-8 bg-[#F7F8FA] border border-[#D4D8DD] rounded-xl p-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div>
                <div className="text-sm font-semibold text-[#14171A]">
                  Modellarni taqqoslash ({comparedItems.length}/2)
                </div>
                <p className="text-xs text-[#4A5056]">
                  {comparedItems.length === 1
                    ? "Taqqoslash uchun katalogdan yana 1 ta model tanlang."
                    : "Ikkala modelning texnik ko'rsatkichlari yonma-yon."}
                </p>
              </div>
              <div className="flex items-center gap-3">
                {comparedItems.length === 2 && (
                  <button
                    type="button"
                    onClick={() => onAskCompareInChat(comparedItems[0], comparedItems[1])}
                    className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-white bg-[#1E3A8A] hover:bg-[#172D6B] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <MessageSquare className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Mutaxassisdan xulosa so&apos;rash</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setCompareIds([])}
                  className="text-xs font-medium text-[#4A5056] hover:text-[#14171A] underline underline-offset-4 cursor-pointer"
                >
                  Tozalash
                </button>
              </div>
            </div>

            {comparedItems.length === 2 && (
              <div className="bg-white border border-[#E2E5E9] rounded-lg overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-[#E2E5E9] bg-[#F7F8FA]">
                      <th className="py-2.5 px-4 font-semibold text-[#4A5056]">Ko&apos;rsatkich</th>
                      <th className="py-2.5 px-4 font-semibold text-[#14171A]">
                        {comparedItems[0].name}
                      </th>
                      <th className="py-2.5 px-4 font-semibold text-[#14171A]">
                        {comparedItems[1].name}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E5E9]">
                    <tr>
                      <td className="py-2.5 px-4 text-[#4A5056] font-medium">Narxi va holati</td>
                      <td className="py-2.5 px-4 font-mono-tech font-semibold text-[#1E3A8A]">
                        {formatUSD(comparedItems[0].priceUSD)} · {comparedItems[0].condition}
                      </td>
                      <td className="py-2.5 px-4 font-mono-tech font-semibold text-[#1E3A8A]">
                        {formatUSD(comparedItems[1].priceUSD)} · {comparedItems[1].condition}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 text-[#4A5056] font-medium">Sensor / Turi</td>
                      <td className="py-2.5 px-4 text-[#14171A]">{comparedItems[0].sensorOrType}</td>
                      <td className="py-2.5 px-4 text-[#14171A]">{comparedItems[1].sensorOrType}</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 text-[#4A5056] font-medium">Video imkoniyati</td>
                      <td className="py-2.5 px-4 text-[#14171A]">{comparedItems[0].videoSpec}</td>
                      <td className="py-2.5 px-4 text-[#14171A]">{comparedItems[1].videoSpec}</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 text-[#4A5056] font-medium">Avtofokus</td>
                      <td className="py-2.5 px-4 text-[#14171A]">{comparedItems[0].autofocusSpec}</td>
                      <td className="py-2.5 px-4 text-[#14171A]">{comparedItems[1].autofocusSpec}</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 text-[#4A5056] font-medium">Stabilizatsiya</td>
                      <td className="py-2.5 px-4 text-[#14171A]">
                        {comparedItems[0].stabilizationSpec}
                      </td>
                      <td className="py-2.5 px-4 text-[#14171A]">
                        {comparedItems[1].stabilizationSpec}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProducts.map((product) => {
            const isCompared = compareIds.includes(product.id);

            return (
              <article
                key={product.id}
                className="group flex flex-col bg-white border border-[#E2E5E9] rounded-xl overflow-hidden transition-transform duration-200 ease-out hover:-translate-y-0.5"
              >
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="aspect-[4/3] w-full overflow-hidden bg-[#ECEEF2] cursor-pointer text-left"
                >
                  <ProductArtwork product={product} />
                </button>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#4A5056] mb-1.5">
                      <span className="truncate">
                        {product.brand} · {product.condition}
                        {product.shutterCount ? ` (${product.shutterCount})` : ''}
                      </span>
                      {product.tag && (
                        <span className="font-medium text-[#1E3A8A] whitespace-nowrap shrink-0">
                          {product.tag}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="text-left cursor-pointer"
                    >
                      <h3 className="text-base font-semibold text-[#14171A] group-hover:text-[#1E3A8A] transition-colors mb-1.5">
                        {product.name}
                      </h3>
                    </button>

                    <p className="font-mono-tech text-[11px] text-[#4A5056] mb-1.5 truncate">
                      {product.sensorOrType}
                    </p>
                    <p className="text-xs text-[#4A5056] line-clamp-2 mb-4">{product.videoSpec}</p>
                  </div>

                  <div className="pt-3.5 border-t border-[#E2E5E9] flex items-center justify-between gap-2">
                    <div>
                      <div className="font-mono-tech text-[15px] font-semibold text-[#14171A]">
                        {formatUSD(product.priceUSD)}
                      </div>
                      <div className="text-[11px] text-[#4A5056] tabular-nums">
                        {formatUZS(product.priceUZS)}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => toggleCompare(product.id)}
                        title="Taqqoslashga qo'shish"
                        className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                          isCompared
                            ? 'bg-[#14171A] text-white border-[#14171A]'
                            : 'bg-white text-[#4A5056] border-[#D4D8DD] hover:border-[#14171A] hover:text-[#14171A]'
                        }`}
                      >
                        <GitCompare className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{isCompared ? 'Tanlandi' : 'Taqqosla'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onQuickAdd(product, product.condition)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-white bg-[#1E3A8A] hover:bg-[#172D6B] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Savatga</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
