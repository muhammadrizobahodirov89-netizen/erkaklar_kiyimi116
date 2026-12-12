import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE_PATH } from '../data/catalog';
import type { StoreInfo } from '../types';
import { useState } from 'react';

interface HeroProps {
  storeInfo: StoreInfo;
  onStartConsult: () => void;
}

export function Hero({ storeInfo, onStartConsult }: HeroProps) {
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <section id="top" className="border-b border-[#E2E5E9] bg-[#F8F9FA]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#4A5056] mb-4">
                {storeInfo.name} · Shaxsiy stilist va erkaklar garderobi
              </p>

              <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] font-semibold text-[#14171A] text-balance mb-5">
                Qomatingizga aniq tushadigan didli erkaklar kiyimi
              </h1>

              <p className="text-[15px] sm:text-base leading-relaxed text-[#4A5056] max-w-[54ch] mb-8">
                Ofis, tantanali bazm yoki kundalik shahar uslubi uchun tajribali stilistimiz bilan
                o&apos;lchamingizni aniqlang, tayyor obrazlarni moslashtiring va 2 soatda
                qo&apos;lingizga oling.
              </p>

              <div className="flex flex-wrap items-center gap-4 mb-10">
                <button
                  type="button"
                  onClick={onStartConsult}
                  className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-white bg-[#1B365D] hover:bg-[#142947] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B365D]"
                >
                  <span>Stilist bilan suhbat</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
                <a
                  href="#katalog"
                  className="inline-flex items-center px-5 py-3 text-sm font-medium text-[#14171A] bg-white border border-[#D4D8DD] hover:border-[#14171A] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  Kolleksiyani ko&apos;rish
                </a>
              </div>
            </div>

            <div className="pt-6 border-t border-[#E2E5E9] grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-[#4A5056]">
              <div>
                <div className="font-semibold text-[#14171A] mb-0.5">Manzil</div>
                <div>{storeInfo.address}</div>
              </div>
              <div>
                <div className="font-semibold text-[#14171A] mb-0.5">Ish vaqti</div>
                <div>{storeInfo.hours}</div>
              </div>
              <div>
                <div className="font-semibold text-[#14171A] mb-0.5">To&apos;lov turlari</div>
                <div>{storeInfo.payment}</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="w-full h-[320px] sm:h-[400px] lg:h-full min-h-[380px] rounded-xl overflow-hidden border border-[#E2E5E9] bg-[#ECEEF1]">
              {!heroImgError ? (
                <img
                  src={HERO_IMAGE_PATH}
                  alt={`${storeInfo.name} erkaklar kiyim atelesi va kolleksiyasi`}
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-8 text-center bg-[#ECEEF1] text-[#14171A]">
                  <div>
                    <div className="font-display text-3xl font-semibold mb-2">{storeInfo.name}</div>
                    <p className="text-sm text-[#4A5056]">Klassik va zamonaviy erkaklar kiyimi</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
