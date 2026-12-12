import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE_PATH } from '../data/catalog';
import type { StoreInfo } from '../types';

interface HeroProps {
  storeInfo: StoreInfo;
  onStartConsult: () => void;
}

export function Hero({ storeInfo, onStartConsult }: HeroProps) {
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <section id="top" className="border-b border-[#E2E5E9] bg-[#F7F8FA]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium text-[#4A5056] mb-3.5">
                {storeInfo.name} · Foto va video texnika markazi
              </p>

              <h1 className="text-[clamp(2.15rem,3.8vw,3.3rem)] leading-[1.1] font-bold text-[#14171A] text-balance mb-5">
                Maqsadingiz va byudjetingizga mos aniq foto-video texnika
              </h1>

              <p className="text-[15px] sm:text-base leading-relaxed text-[#4A5056] max-w-[54ch] mb-8">
                To&apos;y va tadbirlar, YouTube/Reels yoki studiya syomkasi uchun eng to&apos;g&apos;ri
                kamera, obyektiv va komplektatsiyani tajribali fotograf-konsultant bilan tanlang.
              </p>

              <div className="flex flex-wrap items-center gap-4 mb-10">
                <button
                  type="button"
                  onClick={onStartConsult}
                  className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-white bg-[#1E3A8A] hover:bg-[#172D6B] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
                >
                  <span>Mutaxassis bilan maslahat</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
                <a
                  href="#katalog"
                  className="inline-flex items-center px-5 py-3 text-sm font-semibold text-[#14171A] bg-white border border-[#D4D8DD] hover:border-[#14171A] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  Katalogni ko&apos;rish
                </a>
              </div>
            </div>

            <div className="pt-6 border-t border-[#E2E5E9] grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-[#4A5056]">
              <div>
                <div className="font-semibold text-[#14171A] mb-0.5">Assortiment</div>
                <div>Sony · Canon · Nikon · Fujifilm · DJI · Godox</div>
              </div>
              <div>
                <div className="font-semibold text-[#14171A] mb-0.5">Kafolat va xizmat</div>
                <div>1 yil rasmiy kafolat · Trade-in · Nasiya</div>
              </div>
              <div>
                <div className="font-semibold text-[#14171A] mb-0.5">Ish vaqti</div>
                <div>{storeInfo.hours}</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="w-full h-[320px] sm:h-[400px] lg:h-full min-h-[380px] rounded-xl overflow-hidden border border-[#E2E5E9] bg-[#ECEEF2]">
              {!heroImgError ? (
                <img
                  src={HERO_IMAGE_PATH}
                  alt={`${storeInfo.name} foto va video texnika shourumi`}
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-8 text-center bg-[#ECEEF2] text-[#14171A]">
                  <div>
                    <div className="text-2xl font-bold mb-2">{storeInfo.name}</div>
                    <p className="text-sm text-[#4A5056]">Professional foto va video texnika</p>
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
