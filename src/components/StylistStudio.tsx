import { useEffect, useRef, useState } from 'react';
import { Send, RotateCcw, Ruler, Store, Check } from 'lucide-react';
import { calculateMensSize, formatUZS, STORE_CATALOG } from '../data/catalog';
import type {
  ChatMessage,
  CustomerProfile,
  FitStyle,
  OccasionType,
  Product,
  SeasonType,
  StoreInfo,
} from '../types';
import { ProductArtwork } from './ProductArtwork';

interface StylistStudioProps {
  storeInfo: StoreInfo;
  onUpdateStoreInfo: (next: StoreInfo) => void;
  onResetStoreInfo: () => void;
  profile: CustomerProfile;
  onUpdateProfile: (next: CustomerProfile) => void;
  messages: ChatMessage[];
  isLoading: boolean;
  error: string | null;
  onSendMessage: (text: string, customProfile?: CustomerProfile) => void;
  onResetChat: () => void;
  onSelectProduct: (product: Product) => void;
  inputFocusTrigger: number;
}

const OCCASIONS: OccasionType[] = ['Ofis', 'Kundalik', "To'y/Bazm", 'Sport'];
const SEASONS: SeasonType[] = ['Bahor-Yoz', 'Kuz-Qish', 'Barcha fasllar'];
const FITS: FitStyle[] = ['Slim fit', 'Classic', 'Oversize'];

const STARTER_PROMPTS = [
  "Ofis va uchrashuvlar uchun klassik ko'rinish yig'moqchiman",
  "Bo'yim 178 sm, vaznim 76 kg. Qaysi o'lcham mos keladi?",
  "Yozgi tadbir uchun nafas oladigan ko'ylak va shim kerak",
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
}: StylistStudioProps) {
  const [input, setInput] = useState('');
  const [activeSideTab, setActiveSideTab] = useState<'profile' | 'store'>('profile');
  const [savedNotice, setSavedNotice] = useState(false);
  const chatScrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const recommendedSize = calculateMensSize(profile.heightCm, profile.weightKg, profile.fit);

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

  function handleSendProfileToStylist() {
    const parts = [
      `Mening bo'yim ${profile.heightCm} sm, vaznim ${profile.weightKg} kg.`,
      profile.occasion ? `Tadbir: ${profile.occasion}.` : null,
      profile.season ? `Fasl: ${profile.season}.` : null,
      `Yoqtirgan bichim: ${profile.fit}.`,
      "Menga mos o'lcham va to'liq kiyim kombinatsiyasi tavsiya qiling.",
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
    <section id="stilist" className="py-14 lg:py-16 border-b border-[#E2E5E9] bg-[#F8F9FA]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium text-[#4A5056] mb-1.5">
              Shaxsiy konsultatsiya va o&apos;lcham tanlash
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#14171A] text-balance">
              Stilist bilan jonli suhbat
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
          <div className="lg:col-span-7 flex flex-col bg-white border border-[#E2E5E9] rounded-xl overflow-hidden min-h-[560px] max-h-[680px]">
            <div className="px-5 py-3.5 border-b border-[#E2E5E9] flex items-center justify-between gap-4 bg-white">
              <div>
                <div className="text-sm font-semibold text-[#14171A]">
                  {storeInfo.name} Bosh Stilisti
                </div>
                <div className="text-xs text-[#4A5056]">
                  O&apos;zbek tilida individual maslahat · O&apos;lcham va kombinatsiya
                </div>
              </div>
              <div className="text-xs text-[#4A5056] tabular-nums whitespace-nowrap shrink-0">
                {storeInfo.hours}
              </div>
            </div>

            <div
              ref={chatScrollRef}
              className="flex-1 overflow-y-auto px-5 py-5 space-y-5 bg-[#F8F9FA]/50"
            >
              {messages.map((msg) => {
                const recommendedProducts = (msg.recommendedProductIds || [])
                  .map((id) => STORE_CATALOG.find((p) => p.id === id))
                  .filter((p): p is Product => Boolean(p));

                const isUser = msg.role === 'user';

                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[88%] rounded-xl px-4 py-3 text-[15px] leading-relaxed ${
                        isUser
                          ? 'bg-[#1B365D] text-white'
                          : 'bg-white text-[#14171A] border border-[#E2E5E9]'
                      }`}
                    >
                      <FormattedMessageText text={msg.text} isUser={isUser} />

                      {msg.detectedSize && !isUser && (
                        <div className="mt-3 pt-2.5 border-t border-[#E2E5E9] flex items-center gap-2 text-xs font-medium text-[#1B365D]">
                          <Ruler className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span className="tabular-nums">
                            Tavsiya etilgan o&apos;lcham: {msg.detectedSize}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Recommended products cross-sell strip */}
                    {recommendedProducts.length > 0 && (
                      <div className="mt-3 w-full max-w-[94%] grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {recommendedProducts.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => onSelectProduct(item)}
                            className="group flex items-center gap-3 p-2.5 bg-white border border-[#E2E5E9] hover:border-[#1B365D] rounded-lg text-left transition-colors cursor-pointer"
                          >
                            <div className="w-16 h-14 rounded-md overflow-hidden shrink-0 bg-[#ECEEF1]">
                              <ProductArtwork product={item} />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="text-xs text-[#4A5056] truncate">
                                {item.category} · {item.fit}
                              </div>
                              <div className="text-sm font-semibold text-[#14171A] truncate">
                                {item.name}
                              </div>
                              <div className="text-xs font-medium text-[#1B365D] tabular-nums mt-0.5">
                                {formatUZS(item.priceUZS)}
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Quick reply suggestions on the latest assistant message */}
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
                              className="px-3 py-1.5 text-xs font-medium text-[#1B365D] bg-white border border-[#D4D8DD] hover:border-[#1B365D] rounded-lg transition-colors cursor-pointer text-left"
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
                    Stilist javob tayyorlamoqda...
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

            {/* Starter Prompts when chat only has welcome message */}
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
                placeholder="Savolingizni yozing (masalan: to'y uchun kostyum yoki o'lcham tanlash)..."
                disabled={isLoading}
                className="flex-1 min-w-0 px-3.5 py-2.5 text-sm text-[#14171A] placeholder:text-[#7A8189] bg-[#F8F9FA] border border-[#D4D8DD] rounded-lg focus:outline-none focus:border-[#1B365D]"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                aria-label="Xabar yuborish"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#1B365D] hover:bg-[#142947] disabled:opacity-45 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Yuborish</span>
                <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </form>
          </div>

          {/* Right 5 cols: Size Finder & Store Settings */}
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
                  <Ruler className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>O&apos;lcham va uslub</span>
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
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="flex items-center justify-between text-xs font-medium text-[#4A5056] mb-1.5">
                        <label htmlFor="height-input">Bo&apos;yingiz (sm)</label>
                        <span className="font-semibold text-[#14171A] tabular-nums">
                          {profile.heightCm} sm
                        </span>
                      </div>
                      <input
                        id="height-input"
                        type="range"
                        min={158}
                        max={205}
                        value={profile.heightCm}
                        onChange={(e) =>
                          onUpdateProfile({ ...profile, heightCm: Number(e.target.value) })
                        }
                        className="w-full accent-[#1B365D] cursor-pointer"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-xs font-medium text-[#4A5056] mb-1.5">
                        <label htmlFor="weight-input">Vazningiz (kg)</label>
                        <span className="font-semibold text-[#14171A] tabular-nums">
                          {profile.weightKg} kg
                        </span>
                      </div>
                      <input
                        id="weight-input"
                        type="range"
                        min={52}
                        max={128}
                        value={profile.weightKg}
                        onChange={(e) =>
                          onUpdateProfile({ ...profile, weightKg: Number(e.target.value) })
                        }
                        className="w-full accent-[#1B365D] cursor-pointer"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="text-xs font-medium text-[#4A5056] mb-2">
                      Yoqtirgan tikilish uslubi (Fit)
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {FITS.map((fit) => (
                        <button
                          key={fit}
                          type="button"
                          onClick={() => onUpdateProfile({ ...profile, fit })}
                          className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                            profile.fit === fit
                              ? 'bg-[#1B365D] text-white border-[#1B365D]'
                              : 'bg-white text-[#14171A] border-[#D4D8DD] hover:border-[#14171A]'
                          }`}
                        >
                          {fit}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="text-xs font-medium text-[#4A5056] mb-2">Tadbir turi</div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {OCCASIONS.map((occ) => (
                        <button
                          key={occ}
                          type="button"
                          onClick={() =>
                            onUpdateProfile({
                              ...profile,
                              occasion: profile.occasion === occ ? '' : occ,
                            })
                          }
                          className={`px-2.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                            profile.occasion === occ
                              ? 'bg-[#1B365D] text-white border-[#1B365D]'
                              : 'bg-white text-[#14171A] border-[#D4D8DD] hover:border-[#14171A]'
                          }`}
                        >
                          {occ}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="text-xs font-medium text-[#4A5056] mb-2">Fasl</div>
                    <div className="grid grid-cols-3 gap-2">
                      {SEASONS.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() =>
                            onUpdateProfile({
                              ...profile,
                              season: profile.season === s ? '' : s,
                            })
                          }
                          className={`px-2.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                            profile.season === s
                              ? 'bg-[#1B365D] text-white border-[#1B365D]'
                              : 'bg-white text-[#14171A] border-[#D4D8DD] hover:border-[#14171A]'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Size Result Box (no nested rounded box clutter: clean hairline surface) */}
                  <div className="pt-4 border-t border-[#E2E5E9]">
                    <div className="flex items-baseline justify-between gap-4 mb-1.5">
                      <span className="text-xs font-medium text-[#4A5056]">
                        Sizga mos taxminiy o&apos;lcham
                      </span>
                      <span className="font-display text-2xl font-semibold text-[#1B365D] tabular-nums">
                        {recommendedSize.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-[#4A5056] tabular-nums mb-2">
                      <span>Ko&apos;krak: {recommendedSize.chestCm}</span>
                      <span aria-hidden="true">·</span>
                      <span>Bel: {recommendedSize.waistCm}</span>
                    </div>
                    <p className="text-xs text-[#4A5056] leading-relaxed">{recommendedSize.note}</p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSaveStoreEdit} className="space-y-3.5">
                  <p className="text-xs text-[#4A5056] leading-relaxed">
                    Do&apos;kon ma&apos;lumotlarini o&apos;zgartirsangiz, AI stilist darhol yangi
                    ma&apos;lumotlar asosida javob beradi.
                  </p>

                  <div>
                    <label className="block text-xs font-medium text-[#4A5056] mb-1">
                      Do&apos;kon nomi
                    </label>
                    <input
                      type="text"
                      value={storeInfo.name}
                      onChange={(e) => onUpdateStoreInfo({ ...storeInfo, name: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-[#D4D8DD] rounded-lg focus:outline-none focus:border-[#1B365D]"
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
                      className="w-full px-3 py-2 text-sm border border-[#D4D8DD] rounded-lg focus:outline-none focus:border-[#1B365D]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
                        className="w-full px-3 py-2 text-sm border border-[#D4D8DD] rounded-lg focus:outline-none focus:border-[#1B365D]"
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
                        className="w-full px-3 py-2 text-sm border border-[#D4D8DD] rounded-lg focus:outline-none focus:border-[#1B365D]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#4A5056] mb-1">
                      Yetkazib berish shartlari
                    </label>
                    <input
                      type="text"
                      value={storeInfo.delivery}
                      onChange={(e) =>
                        onUpdateStoreInfo({ ...storeInfo, delivery: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border border-[#D4D8DD] rounded-lg focus:outline-none focus:border-[#1B365D]"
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
                      className="w-full px-3 py-2 text-sm border border-[#D4D8DD] rounded-lg focus:outline-none focus:border-[#1B365D]"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={onResetStoreInfo}
                      className="text-xs font-medium text-[#4A5056] hover:text-[#14171A] underline underline-offset-4 cursor-pointer"
                    >
                      Standart holatga qaytarish
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1B365D] hover:bg-[#142947] rounded-lg transition-colors cursor-pointer"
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
                onClick={handleSendProfileToStylist}
                disabled={isLoading}
                className="mt-5 w-full px-4 py-3 text-sm font-semibold text-white bg-[#1B365D] hover:bg-[#142947] disabled:opacity-50 rounded-lg transition-colors cursor-pointer"
              >
                Parametrlarni stilistga yuborish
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
        const isBullet = trimmed.startsWith('- ') || trimmed.startsWith('• ') || trimmed.startsWith('* ');
        const cleanLine = isBullet ? trimmed.slice(2) : trimmed;

        if (isBullet) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-1">
              <span
                className={`mt-2 w-1 h-1 rounded-full shrink-0 ${
                  isUser ? 'bg-white/80' : 'bg-[#1B365D]'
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
