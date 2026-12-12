import type { StoreInfo } from '../types';

interface FooterProps {
  storeInfo: StoreInfo;
}

export function Footer({ storeInfo }: FooterProps) {
  return (
    <footer id="dokon" className="bg-[#14171A] text-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-white/15">
          <div>
            <div className="font-display text-2xl font-semibold mb-3">{storeInfo.name}</div>
            <p className="text-xs text-white/75 leading-relaxed">
              Zamonaviy erkaklar garderobi, aniq o&apos;lcham tanlash va shaxsiy stilist
              konsultatsiyasi.
            </p>
          </div>

          <div>
            <div className="text-xs font-semibold text-white/90 mb-2.5">Manzil va ish vaqti</div>
            <p className="text-xs text-white/75 leading-relaxed mb-1.5">{storeInfo.address}</p>
            <p className="text-xs text-white/75">{storeInfo.hours}</p>
          </div>

          <div>
            <div className="text-xs font-semibold text-white/90 mb-2.5">Yetkazib berish</div>
            <p className="text-xs text-white/75 leading-relaxed">{storeInfo.delivery}</p>
          </div>

          <div>
            <div className="text-xs font-semibold text-white/90 mb-2.5">
              To&apos;lov va aloqa
            </div>
            <p className="text-xs text-white/75 leading-relaxed mb-1.5">{storeInfo.payment}</p>
            <p className="text-xs text-white font-medium">{storeInfo.contact}</p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <span>
            &copy; {new Date().getFullYear()} {storeInfo.name}. Barcha huquqlar himoyalangan.
          </span>
          <div className="flex items-center gap-6">
            <a href="#stilist" className="hover:text-white transition-colors">
              Stilist bilan suhbat
            </a>
            <a href="#katalog" className="hover:text-white transition-colors">
              Katalog
            </a>
            <a href="#olchamlar" className="hover:text-white transition-colors">
              O&apos;lcham jadvali
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
