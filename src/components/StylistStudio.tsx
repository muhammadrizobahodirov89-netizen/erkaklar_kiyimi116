import { useEffect, useRef, useState } from 'react';
import { Send, RotateCcw, SlidersHorizontal, Store, Check } from 'lucide-react';
import { formatUSD, formatUZS, GEAR_CATALOG } from '../data/catalog';
import type {
  ChatMessage,
  GearProduct,
  GearRequirementProfile,
  ShootingDirection,
  ShootingPurpose,
  StoreInfo,
} from '../types';
import { ProductArtwork } from './ProductArtwork';

interface ConsultantStudioProps {
  storeInfo: StoreInfo;
  onUpdateStoreInfo: (next: StoreInfo) => void;
  onResetStoreInfo: () => void;
  profile: GearRequirementProfile;
  onUpdateProfile: (next: GearRequirementProfile) => void;
  messages: ChatMessage[];
  isLoading: boolean;
  error: string | null;
  onSendMessage: (text: string, customProfile?: GearRequirementProfile) => void;
  onResetChat: () => void;
  onSelectProduct: (product: GearProduct) => void;
  inputFocusTrigger: number;
}

const PURPOSES: ShootingPurpose[] = [
  "To'y va tadbirlar",
  'YouTube / Reels',
  'Sayohat',
  'Studiya foto',
  "Boshlang'ich",
];
const DIRECTIONS: ShootingDirection[] = ['Foto + Video', 'Video', 'Foto'];
const CONDITIONS: GearRequirementProfile['conditionPref'][] = [
  'Barchasi',
  'Yangi (Korobka)',
  'B/U (Kam probeg)',
];

const STARTER_PROMPTS = [
  "To'y va tadbirlar uchun $2,000–$2,500 atrofida kamera kerak",
  "YouTube va Reels bloging uchun yengil kamera tavsiya qiling",
  "Sony A7 IV va Canon EOS R6 Mark II o'rtasida qaysi biri yaxshi?",
];

export function StylistStudio({
  storeInfo,
  onUpdateStoreInfo,
  onResetStoreInfo,
  profile,
  onUpdateProfile,
  messages,
  isLoading,
  error,
  onSendMessage,
  onResetChat,
  onSelectProduct,
  inputFocusTrigger,
}: ConsultantStudioProps) {
  const [input, setInput] = useState('');
  const [activeSideTab, setActiveSideTab] = useState<'profile' | 'store'>('profile');
  const [savedNotice, setSavedNotice] = useState(false);
  const chatScrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const matchingCount = GEAR_CATALOG.filter((item) => {
    const budgetOk = item.priceUSD <= profile.budgetUSD + 250;
    const condOk =
      profile.conditionPref === 'Barchasi' || item.condition === profile.conditionPref;
    const purposeOk = !profile.purpose || item.purposes.includes(profile.purpose);
    const dirOk = item.directions.includes(profile.direction);
    return budgetOk && condOk && purposeOk && dirOk;
  }).length;

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  useEffect(() => {
    if (inputFocusTrigger > 0) {
      inputRef.current?.focus();
    }
  }, [inputFocusTrigger]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;
    setInput('');
    onSendMessage(trimmed);
  }

  function handleSendProfileToConsultant() {
    const parts = [
      profile.purpose ? `Maqsadim: ${profile.purpose}.` : "Maqsadim bo'yicha maslahat kerak.",
      `Yo'nalish: ${profile.direction}.`,
      `Byudjetim taxminan ${formatUSD(profile.budgetUSD)}.`,
      profile.conditionPref !== 'Barchasi' ? `Holat xohishi: ${profile.conditionPref}.` : null,
      "Menga mos kamera va to'liq komplektatsiya tavsiya qiling.",
    ]
      .filter(Boolean)
      .join(' ');
    onSendMessage(parts, profile);
  }

  function handleSaveStoreEdit(e: React.FormEvent) {
    e.preventDefault();
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  }

  return (
    <section id="konsultant" className="py-14 lg:py-16 border-b border-[#E2E5E9] bg-[#F7F8FA]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium text-[#4A5056] mb-1.5">
              Fotograf-videograf konsultatsiyasi · Aniq taqqoslash va komplektatsiya
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#14171A] text-balance">
              Mutaxassis bilan jonli suhbat
            </h2>
          </div>

          <button
            type="button"
            onClick={onResetChat}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#4A5056] hover:text-[#14171A] bg-white border border-[#E2E5E9] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Suhbatni yangilash</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left 7 cols: Chat Workbench */}
          <div className="lg:col-span-7 flex flex-col bg-white border border-[#E2E5E9] rounded-xl overflow-hidden min-h-[580px] max-h-[700px]">
            <div className="px-5 py-3.5 border-b border-[#E2E5E9] flex items-center justify-between gap-4 bg-white">
              <div>
                <div className="text-sm font-semibold text-[#14171A]">
                  {storeInfo.name} Bosh Konsultanti
                </div>
                <div className="text-xs text-[#4A5056]">
                  Full Frame, Crop, FPS va obyektiv tanlashda oddiy tilda yordam
                </div>
              </div>
              <div className="font-mono-tech text-xs text-[#4A5056] whitespace-nowrap shrink-0">
                {storeInfo.hours}
              </div>
            </div>

            <div
              ref={chatScrollRef}
              className="flex-1 overflow-y-auto px-5 py-5 space-y-5 bg-[#F7F8FA]/60"
            >
              {messages.map((msg) => {
                const recommendedProducts = (msg.recommendedProductIds || [])
                  .map((id) => GEAR_CATALOG.find((p) => p.id === id))
                  .filter((p): p is GearProduct => Boolean(p));

                const comparedProducts = (msg.comparisonProductIds || [])
                  .map((id) => GEAR_CATALOG.find((p) => p.id === id))
                  .filter((p): p is GearProduct => Boolean(p));

                const isUser = msg.role === 'user';

                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[90%] rounded-xl px-4 py-3 text-[15px] leading-relaxed ${
                        isUser
                          ? 'bg-[#1E3A8A] text-white'
                          : 'bg-white text-[#14171A] border border-[#E2E5E9]'
                      }`}
                    >
                      <FormattedMessageText text={msg.text} isUser={isUser} />
                    </div>

                    {/* Inline Side-by-Side Comparison when AI compares 2 models */}
                    {comparedProducts.length === 2 && (
                      <div className="mt-3 w-full max-w-[96%] bg-white border border-[#E2E5E9] rounded-xl overflow-x-auto">
                        <table className="w-full text-left border-collapse text-xs">
                          <thead>
                            <tr className="border-b border-[#E2E5E9] bg-[#F7F8FA]">
                              <th className="py-2.5 px-3 font-semibold text-[#4A5056]">Parametr</th>
                              <th className="py-2.5 px-3 font-semibold text-[#14171A]">
                                {comparedProducts[0].name}
                              </th>
                              <th className="py-2.5 px-3 font-semibold text-[#14171A]">
                                {comparedProducts[1].name}
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#E2E5E9]">
                            <tr>
                              <td className="py-2 px-3 text-[#4A5056] font-medium">Narxi</td>
                              <td className="py-2 px-3 font-mono-tech font-semibold text-[#1E3A8A]">
                                {formatUSD(comparedProducts[0].priceUSD)}
                              </td>
                              <td className="py-2 px-3 font-mono-tech font-semibold text-[#1E3A8A]">
                                {formatUSD(comparedProducts[1].priceUSD)}
                              </td>
                            </tr>
                            <tr>
                              <td className="py-2 px-3 text-[#4A5056] font-medium">Sensor</td>
                              <td className="py-2 px-3 text-[#14171A]">
                                {comparedProducts[0].sensorOrType}
                              </td>
                              <td className="py-2 px-3 text-[#14171A]">
                                {comparedProducts[1].sensorOrType}
                              </td>
                            </tr>
                            <tr>
                              <td className="py-2 px-3 text-[#4A5056] font-medium">Video</td>
                              <td className="py-2 px-3 text-[#14171A]">
                                {comparedProducts[0].videoSpec}
                              </td>
                              <td className="py-2 px-3 text-[#14171A]">
                                {comparedProducts[1].videoSpec}
                              </td>
                            </tr>
                            <tr>
                              <td className="py-2 px-3 text-[#4A5056] font-medium">Stabilizatsiya</td>
                              <td className="py-2 px-3 text-[#14171A]">
                                {comparedProducts[0].stabilizationSpec}
                              </td>
                              <td className="py-2 px-3 text-[#14171A]">
                                {comparedProducts[1].stabilizationSpec}
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    )}

                    {/* Recommended gear & komplektatsiya cards */}
                    {recommendedProducts.length > 0 && (
                      <div className="mt-3 w-full max-w-[96%] grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {recommendedProducts.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => onSelectProduct(item)}
                            className="group flex items-center gap-3 p-2.5 bg-white border border-[#E2E5E9] hover:border-[#1E3A8A] rounded-lg text-left transition-colors cursor-pointer"
                          >
                            <div className="w-16 h-14 rounded-md overflow-hidden shrink-0 bg-[#ECEEF2]">
                              <ProductArtwork product={item} />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="text-[11px] text-[#4A5056] truncate">
                                {item.brand} · {item.condition}
                              </div>
                              <div className="text-sm font-semibold text-[#14171A] truncate">
                                {item.name}
                              </div>
                              <div className="font-mono-tech text-xs font-semibold text-[#1E3A8A] mt-0.5">
                                {formatUSD(item.priceUSD)}{' '}
                                <span className="font-sans font-normal text-[#4A5056]">
                                  · {formatUZS(item.priceUZS)}
                                </span>
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Quick reply buttons */}
                    {!isUser &&
                      msg.id === messages[messages.length - 1]?.id &&
                      msg.quickReplies &&
                      msg.quickReplies.length > 0 &&
                      !isLoading && (
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {msg.quickReplies.map((qr) => (
                            <button
                              key={qr}
                              type="button"
                              onClick={() => onSendMessage(qr)}
                              className="px-3 py-1.5 text-xs font-medium text-[#1E3A8A] bg-white border border-[#D4D8DD] hover:border-[#1E3A8A] rounded-lg transition-colors cursor-pointer text-left"
                            >
                              {qr}
                            </button>
                          ))}
                        </div>
                      )}
                  </div>
                );
              })}

              {isLoading && (
                <div className="flex items-start">
                  <div className="bg-white border border-[#E2E5E9] rounded-xl px-4 py-3 text-sm text-[#4A5056]">
                    Mutaxassis texnik ko&apos;rsatkichlarni solishtirmoqda...
                  </div>
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  className="bg-red-50 border border-red-200 text-red-800 rounded-lg px-4 py-3 text-sm"
                >
                  {error}
                </div>
              )}
            </div>

            {messages.length <= 1 && !isLoading && (
              <div className="px-5 py-2.5 border-t border-[#E2E5E9] bg-white flex flex-wrap gap-2">
                {STARTER_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => onSendMessage(prompt)}
                    className="px-3 py-1.5 text-xs font-medium text-[#4A5056] hover:text-[#14171A] bg-[#F1F3F5] hover:bg-[#E6E9ED] rounded-md transition-colors cursor-pointer text-left"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="p-3.5 border-t border-[#E2E5E9] bg-white flex items-center gap-2.5"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Savolingizni yozing (masalan: Sony A7 IV vs Canon R6 II yoki byudjet)..."
                disabled={isLoading}
                className="flex-1 min-w-0 px-3.5 py-2.5 text-sm text-[#14171A] placeholder:text-[#7A8189] bg-[#F7F8FA] border border-[#D4D8DD] rounded-lg focus:outline-none focus:border-[#1E3A8A]"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                aria-label="Xabar yuborish"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#1E3A8A] hover:bg-[#172D6B] disabled:opacity-45 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Yuborish</span>
                <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </form>
          </div>

          {/* Right 5 cols: Need & Budget Selector + Store Settings */}
          <div className="lg:col-span-5 bg-white border border-[#E2E5E9] rounded-xl p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1 p-1 bg-[#F1F3F5] rounded-lg mb-5">
                <button
                  type="button"
                  onClick={() => setActiveSideTab('profile')}
                  className={`flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    activeSideTab === 'profile'
                      ? 'bg-white text-[#14171A] shadow-xs'
                      : 'text-[#4A5056] hover:text-[#14171A]'
                  }`}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Ehtiyoj va Byudjet</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSideTab('store')}
                  className={`flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    activeSideTab === 'store'
                      ? 'bg-white text-[#14171A] shadow-xs'
                      : 'text-[#4A5056] hover:text-[#14171A]'
                  }`}
                >
                  <Store className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Do&apos;kon sozlamalari</span>
                </button>
              </div>

              {activeSideTab === 'profile' ? (
                <div className="space-y-5">
                  <div>
                    <div className="text-xs font-medium text-[#4A5056] mb-2">
                      1. Asosiy maqsadingiz
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {PURPOSES.map((purpose) => (
                        <button
                          key={purpose}
                          type="button"
                          onClick={() =>
                            onUpdateProfile({
                              ...profile,
                              purpose: profile.purpose === purpose ? '' : purpose,
                            })
                          }
                          className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                            profile.purpose === purpose
                              ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                              : 'bg-white text-[#14171A] border-[#D4D8DD] hover:border-[#14171A]'
                          }`}
                        >
                          {purpose}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="text-xs font-medium text-[#4A5056] mb-2">
                      2. Asosiy yo&apos;nalish
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {DIRECTIONS.map((dir) => (
                        <button
                          key={dir}
                          type="button"
                          onClick={() => onUpdateProfile({ ...profile, direction: dir })}
                          className={`px-2.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                            profile.direction === dir
                              ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                              : 'bg-white text-[#14171A] border-[#D4D8DD] hover:border-[#14171A]'
                          }`}
                        >
                          {dir}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs font-medium text-[#4A5056] mb-1.5">
                      <label htmlFor="budget-slider">3. Ajratilgan byudjet</label>
                      <span className="font-mono-tech font-semibold text-[#1E3A8A]">
                        {formatUSD(profile.budgetUSD)}
                      </span>
                    </div>
                    <input
                      id="budget-slider"
                      type="range"
                      min={400}
                      max={3500}
                      step={50}
                      value={profile.budgetUSD}
                      onChange={(e) =>
                        onUpdateProfile({ ...profile, budgetUSD: Number(e.target.value) })
                      }
                      className="w-full accent-[#1E3A8A] cursor-pointer"
                    />
                    <div className="flex justify-between font-mono-tech text-[11px] text-[#7A8189] mt-1">
                      <span>$400</span>
                      <span>$1 500</span>
                      <span>$3 500</span>
                    </div>
                  </div>

                  <div>
                    <div className="text-xs font-medium text-[#4A5056] mb-2">
                      Texnika holati
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {CONDITIONS.map((cond) => (
                        <button
                          key={cond}
                          type="button"
                          onClick={() => onUpdateProfile({ ...profile, conditionPref: cond })}
                          className={`px-2 py-2 text-[11px] font-medium rounded-lg border transition-colors whitespace-nowrap truncate cursor-pointer ${
                            profile.conditionPref === cond
                              ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                              : 'bg-white text-[#14171A] border-[#D4D8DD] hover:border-[#14171A]'
                          }`}
                        >
                          {cond}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#E2E5E9]">
                    <div className="flex items-baseline justify-between gap-4 mb-1">
                      <span className="text-xs font-medium text-[#4A5056]">
                        Katalogdagi mos variantlar
                      </span>
                      <span className="font-mono-tech text-lg font-semibold text-[#1E3A8A]">
                        {matchingCount} ta model
                      </span>
                    </div>
                    <p className="text-xs text-[#4A5056] leading-relaxed">
                      Barcha texnikalarga 1 yillik rasmiy kafolat, Trade-in va Uzum Nasiya mavjud.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSaveStoreEdit} className="space-y-3">
                  <p className="text-xs text-[#4A5056] leading-relaxed">
                    Do&apos;kon ma&apos;lumotlarini tahrirlasangiz, konsultant darhol yangi
                    shartlar bilan ishlaydi.
                  </p>

                  <div>
                    <label className="block text-xs font-medium text-[#4A5056] mb-1">
                      Do&apos;kon nomi
                    </label>
                    <input
                      type="text"
                      value={storeInfo.name}
                      onChange={(e) => onUpdateStoreInfo({ ...storeInfo, name: e.target.value })}
                      className="w-full px-3 py-1.5 text-sm border border-[#D4D8DD] rounded-lg focus:outline-none focus:border-[#1E3A8A]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#4A5056] mb-1">
                      Manzil va mo&apos;ljal
                    </label>
                    <input
                      type="text"
                      value={storeInfo.address}
                      onChange={(e) =>
                        onUpdateStoreInfo({ ...storeInfo, address: e.target.value })
                      }
                      className="w-full px-3 py-1.5 text-sm border border-[#D4D8DD] rounded-lg focus:outline-none focus:border-[#1E3A8A]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-xs font-medium text-[#4A5056] mb-1">
                        Ish vaqti
                      </label>
                      <input
                        type="text"
                        value={storeInfo.hours}
                        onChange={(e) =>
                          onUpdateStoreInfo({ ...storeInfo, hours: e.target.value })
                        }
                        className="w-full px-3 py-1.5 text-sm border border-[#D4D8DD] rounded-lg focus:outline-none focus:border-[#1E3A8A]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#4A5056] mb-1">
                        Aloqa / Telegram
                      </label>
                      <input
                        type="text"
                        value={storeInfo.contact}
                        onChange={(e) =>
                          onUpdateStoreInfo({ ...storeInfo, contact: e.target.value })
                        }
                        className="w-full px-3 py-1.5 text-sm border border-[#D4D8DD] rounded-lg focus:outline-none focus:border-[#1E3A8A]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#4A5056] mb-1">
                      Yetkazib berish
                    </label>
                    <input
                      type="text"
                      value={storeInfo.delivery}
                      onChange={(e) =>
                        onUpdateStoreInfo({ ...storeInfo, delivery: e.target.value })
                      }
                      className="w-full px-3 py-1.5 text-sm border border-[#D4D8DD] rounded-lg focus:outline-none focus:border-[#1E3A8A]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#4A5056] mb-1">
                      To&apos;lov turlari
                    </label>
                    <input
                      type="text"
                      value={storeInfo.payment}
                      onChange={(e) =>
                        onUpdateStoreInfo({ ...storeInfo, payment: e.target.value })
                      }
                      className="w-full px-3 py-1.5 text-sm border border-[#D4D8DD] rounded-lg focus:outline-none focus:border-[#1E3A8A]"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={onResetStoreInfo}
                      className="text-xs font-medium text-[#4A5056] hover:text-[#14171A] underline underline-offset-4 cursor-pointer"
                    >
                      Standartga qaytarish
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1E3A8A] hover:bg-[#172D6B] rounded-lg transition-colors cursor-pointer"
                    >
                      {savedNotice ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Saqlandi</span>
                        </>
                      ) : (
                        <span>Saqlash</span>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>

            {activeSideTab === 'profile' && (
              <button
                type="button"
                onClick={handleSendProfileToConsultant}
                disabled={isLoading}
                className="mt-5 w-full px-4 py-3 text-sm font-semibold text-white bg-[#1E3A8A] hover:bg-[#172D6B] disabled:opacity-50 rounded-lg transition-colors cursor-pointer"
              >
                Parametrlarni mutaxassisga yuborish
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function FormattedMessageText({ text, isUser }: { text: string; isUser: boolean }) {
  const lines = text.split('\n').filter((line) => line.trim().length > 0);

  return (
    <div className="space-y-2">
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        const isBullet =
          trimmed.startsWith('- ') || trimmed.startsWith('• ') || trimmed.startsWith('* ');
        const cleanLine = isBullet ? trimmed.slice(2) : trimmed;

        if (isBullet) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-1">
              <span
                className={`mt-2 w-1 h-1 rounded-full shrink-0 ${
                  isUser ? 'bg-white/80' : 'bg-[#1E3A8A]'
                }`}
                aria-hidden="true"
              />
              <span>{renderBoldSegments(cleanLine)}</span>
            </div>
          );
        }

        return <p key={idx}>{renderBoldSegments(cleanLine)}</p>;
      })}
    </div>
  );
}

function renderBoldSegments(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={i}>{part}</span>;
  });
}
