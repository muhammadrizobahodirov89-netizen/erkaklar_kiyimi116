import { useState } from 'react';
import { Plus } from 'lucide-react';
import { formatUZS, STORE_CATALOG } from '../data/catalog';
import type { Product, ProductCategory } from '../types';
import { ProductArtwork } from './ProductArtwork';

interface CatalogSectionProps {
  recommendedSizeLabel: string;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product, size: string) => void;
}

const CATEGORIES: ('Barchasi' | ProductCategory)[] = [
  'Barchasi',
  'Kostyum va Pijak',
  "Ko'ylak",
  'Shim',
  'Poyabzal',
  'Aksessuar',
];

export function CatalogSection({
  recommendedSizeLabel,
  onSelectProduct,
  onQuickAdd,
}: CatalogSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'Barchasi' | ProductCategory>(
    'Barchasi'
  );

  const filteredProducts =
    selectedCategory === 'Barchasi'
      ? STORE_CATALOG
      : STORE_CATALOG.filter((p) => p.category === selectedCategory);

  return (
    <section id="katalog" className="py-14 lg:py-16 border-b border-[#E2E5E9] bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-medium text-[#4A5056] mb-1.5">
              Mavjud kolleksiya · {filteredProducts.length} ta model
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#14171A] text-balance">
              Saralangan erkaklar kiyimlari
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Mahsulot kategoriyalari"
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProducts.map((product) => {
            const defaultSize = product.sizes.includes(recommendedSizeLabel)
              ? recommendedSizeLabel
              : product.sizes[0];

            return (
              <article
                key={product.id}
                className="group flex flex-col bg-white border border-[#E2E5E9] rounded-xl overflow-hidden transition-transform duration-200 ease-out hover:-translate-y-0.5"
              >
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="aspect-[4/3] w-full overflow-hidden bg-[#ECEEF1] cursor-pointer text-left"
                >
                  <ProductArtwork product={product} />
                </button>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#4A5056] mb-1.5">
                      <span className="truncate">
                        {product.category} · {product.fit}
                      </span>
                      {product.stockTag && (
                        <span className="font-medium text-[#1B365D] whitespace-nowrap shrink-0">
                          {product.stockTag}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="text-left cursor-pointer"
                    >
                      <h3 className="text-base font-semibold text-[#14171A] group-hover:text-[#1B365D] transition-colors mb-1.5">
                        {product.name}
                      </h3>
                    </button>

                    <p className="text-xs text-[#4A5056] line-clamp-2 mb-4">{product.fabric}</p>
                  </div>

                  <div className="pt-3.5 border-t border-[#E2E5E9] flex items-center justify-between gap-3">
                    <span className="text-[15px] font-semibold text-[#14171A] tabular-nums whitespace-nowrap">
                      {formatUZS(product.priceUZS)}
                    </span>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="px-3 py-1.5 text-xs font-medium text-[#4A5056] hover:text-[#14171A] transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Batafsil
                      </button>
                      <button
                        type="button"
                        onClick={() => onQuickAdd(product, defaultSize)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-white bg-[#1B365D] hover:bg-[#142947] rounded-md transition-colors whitespace-nowrap cursor-pointer"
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
