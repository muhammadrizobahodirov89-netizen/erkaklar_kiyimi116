import { useState } from 'react';
import { X, Minus, Plus, Trash2, CheckCircle2 } from 'lucide-react';
import { formatUSD, formatUZS } from '../data/catalog';
import type { CartItem, DeliveryMethod, OrderReceipt, PaymentMethod, StoreInfo } from '../types';
import { ProductArtwork } from './ProductArtwork';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  storeInfo: StoreInfo;
  onClose: () => void;
  onUpdateQty: (productId: string, packageOption: string, delta: number) => void;
  onRemoveItem: (productId: string, packageOption: string) => void;
  onClearCart: () => void;
}

const PAYMENT_METHODS: PaymentMethod[] = [
  'Click',
  'Payme',
  'Uzum Nasiya',
  'Naqd',
  'Perechisleniye',
];
const DELIVERY_METHODS: DeliveryMethod[] = [
  'Toshkent (Bepul kuryer)',
  "Viloyatlar (Sug'urtalangan pochta 1-2 kun)",
  "Do'kondan olib ketish",
];

export function CartDrawer({
  isOpen,
  items,
  storeInfo,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Click');
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('Toshkent (Bepul kuryer)');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  if (!isOpen) return null;

  const totalUSD = items.reduce((sum, item) => sum + item.product.priceUSD * item.quantity, 0);
  const totalUZS = items.reduce((sum, item) => sum + item.product.priceUZS * item.quantity, 0);

  async function handleCheckout(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!customerName.trim() || !phone.trim()) {
      setError("Iltimos, ismingiz va telefon raqamingizni kiriting.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          phone,
          address: deliveryMethod === "Do'kondan olib ketish" ? storeInfo.address : address,
          paymentMethod,
          deliveryMethod,
          items: items.map((i) => ({
            productId: i.product.id,
            packageOption: i.packageOption,
            quantity: i.quantity,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Buyurtmani rasmiylashtirishda xatolik yuz berdi.");
      } else {
        setReceipt(data as OrderReceipt);
        onClearCart();
      }
    } catch {
      setError("Server bilan aloqa uzildi. Qayta urinib ko'ring.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45"
      role="dialog"
      aria-modal="true"
      aria-label="Savat va buyurtma"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[460px] bg-white h-full flex flex-col border-l border-[#E2E5E9]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#E2E5E9] flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-[#14171A]">
              {receipt ? 'Buyurtma tasdiqlandi' : 'Texnika savati'}
            </h2>
            {!receipt && (
              <p className="text-xs text-[#4A5056] tabular-nums">
                {items.reduce((acc, i) => acc + i.quantity, 0)} ta pozitsiya
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => {
              setReceipt(null);
              onClose();
            }}
            aria-label="Savatni yopish"
            className="p-2 text-[#4A5056] hover:text-[#14171A] rounded-lg cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {receipt ? (
            <div className="space-y-5">
              <div className="flex items-start gap-3 p-4 bg-[#F1F5F9] rounded-xl border border-[#D4D8DD]">
                <CheckCircle2 className="w-5 h-5 text-[#1E3A8A] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="font-mono-tech text-sm font-semibold text-[#14171A]">
                    Buyurtma #{receipt.orderId} qabul qilindi
                  </div>
                  <p className="text-xs text-[#4A5056] mt-1">{receipt.estimatedDelivery}</p>
                </div>
              </div>

              <div className="space-y-2 text-xs text-[#4A5056] border-b border-[#E2E5E9] pb-4">
                <div>
                  <span className="font-semibold text-[#14171A]">Mijoz: </span>
                  {receipt.customerName} ({receipt.phone})
                </div>
                <div>
                  <span className="font-semibold text-[#14171A]">Manzil: </span>
                  {receipt.address}
                </div>
                <div>
                  <span className="font-semibold text-[#14171A]">To&apos;lov turi: </span>
                  {receipt.paymentMethod}
                </div>
              </div>

              <div className="space-y-2.5">
                {receipt.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between text-sm text-[#14171A] gap-3"
                  >
                    <div className="min-w-0">
                      <div className="font-medium truncate">{item.name}</div>
                      <div className="text-xs text-[#4A5056] tabular-nums">
                        {item.packageOption} · {item.quantity} dona
                      </div>
                    </div>
                    <div className="font-mono-tech font-semibold whitespace-nowrap text-right">
                      {formatUSD(item.priceUSD * item.quantity)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-[#E2E5E9] flex items-baseline justify-between text-base font-semibold text-[#14171A]">
                <span>Jami summa</span>
                <div className="text-right">
                  <div className="font-mono-tech text-[#1E3A8A]">{formatUSD(receipt.totalUSD)}</div>
                  <div className="text-xs font-normal text-[#4A5056] tabular-nums">
                    {formatUZS(receipt.totalUZS)}
                  </div>
                </div>
              </div>

              <p className="text-xs text-[#4A5056]">
                Mutaxassisimiz tez orada {receipt.phone} raqamiga bog&apos;lanib, texnikani
                tekshirib berish va yetkazish vaqtini kelishib oladi. Aloqa: {storeInfo.contact}.
              </p>

              <button
                type="button"
                onClick={() => {
                  setReceipt(null);
                  onClose();
                }}
                className="w-full py-3 text-sm font-semibold text-white bg-[#1E3A8A] hover:bg-[#172D6B] rounded-lg transition-colors cursor-pointer"
              >
                Katalogga qaytish
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-sm font-medium text-[#14171A] mb-1.5">Savatingiz hozircha bo&apos;sh</p>
              <p className="text-xs text-[#4A5056]">
                Katalogdan kamera yoki komplektatsiya tanlang, yoxud mutaxassisimizdan byudjetingizga
                mos to&apos;plam yig&apos;ib berishini so&apos;rang.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="divide-y divide-[#E2E5E9]">
                {items.map((item) => (
                  <div
                    key={`${item.product.id}-${item.packageOption}`}
                    className="py-4 first:pt-0 flex gap-3.5"
                  >
                    <div className="w-20 h-16 rounded-lg overflow-hidden bg-[#ECEEF2] shrink-0">
                      <ProductArtwork product={item.product} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-[#14171A] truncate">
                        {item.product.name}
                      </div>
                      <div className="text-xs text-[#4A5056] truncate mt-0.5">
                        {item.packageOption}
                      </div>
                      <div className="font-mono-tech text-xs font-semibold text-[#1E3A8A] mt-0.5">
                        {formatUSD(item.product.priceUSD)} · {formatUZS(item.product.priceUZS)}
                      </div>

                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#D4D8DD] rounded-md">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQty(item.product.id, item.packageOption, -1)
                            }
                            aria-label="Kamaytirish"
                            className="p-1.5 text-[#4A5056] hover:text-[#14171A] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2.5 text-xs font-semibold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQty(item.product.id, item.packageOption, 1)
                            }
                            aria-label="Ko'paytirish"
                            className="p-1.5 text-[#4A5056] hover:text-[#14171A] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.product.id, item.packageOption)}
                          aria-label="O'chirish"
                          className="p-1.5 text-[#4A5056] hover:text-red-700 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <form
                id="checkout-form"
                onSubmit={handleCheckout}
                className="space-y-4 pt-4 border-t border-[#E2E5E9]"
              >
                <div>
                  <label className="block text-xs font-medium text-[#4A5056] mb-1">
                    Ismingiz
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Masalan: Azizbek Karimov"
                    className="w-full px-3 py-2 text-sm border border-[#D4D8DD] rounded-lg focus:outline-none focus:border-[#1E3A8A]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#4A5056] mb-1">
                    Telefon raqamingiz
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+998 90 987 65 43"
                    className="w-full px-3 py-2 text-sm border border-[#D4D8DD] rounded-lg focus:outline-none focus:border-[#1E3A8A]"
                  />
                </div>

                <div>
                  <div className="text-xs font-medium text-[#4A5056] mb-1.5">
                    Yetkazib berish usuli
                  </div>
                  <div className="grid grid-cols-1 gap-1.5">
                    {DELIVERY_METHODS.map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setDeliveryMethod(method)}
                        className={`px-3 py-2 text-xs font-medium rounded-lg border text-left transition-colors cursor-pointer ${
                          deliveryMethod === method
                            ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                            : 'bg-white text-[#14171A] border-[#D4D8DD]'
                        }`}
                      >
                        {method}
                      </button>
                    ))}
                  </div>
                </div>

                {deliveryMethod !== "Do'kondan olib ketish" && (
                  <div>
                    <label className="block text-xs font-medium text-[#4A5056] mb-1">
                      Yetkazib berish manzili
                    </label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Shahar, tuman, ko'cha va uy raqami"
                      className="w-full px-3 py-2 text-sm border border-[#D4D8DD] rounded-lg focus:outline-none focus:border-[#1E3A8A]"
                    />
                  </div>
                )}

                <div>
                  <div className="text-xs font-medium text-[#4A5056] mb-1.5">To&apos;lov turi</div>
                  <div className="flex flex-wrap gap-2">
                    {PAYMENT_METHODS.map((pm) => (
                      <button
                        key={pm}
                        type="button"
                        onClick={() => setPaymentMethod(pm)}
                        className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                          paymentMethod === pm
                            ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                            : 'bg-white text-[#14171A] border-[#D4D8DD]'
                        }`}
                      >
                        {pm}
                      </button>
                    ))}
                  </div>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg p-2.5"
                  >
                    {error}
                  </div>
                )}
              </form>
            </div>
          )}
        </div>

        {!receipt && items.length > 0 && (
          <div className="p-6 border-t border-[#E2E5E9] bg-[#F7F8FA]">
            <div className="flex items-baseline justify-between text-sm mb-3">
              <span className="text-[#4A5056]">Jami to&apos;lov</span>
              <div className="text-right">
                <div className="font-mono-tech text-base font-bold text-[#14171A]">
                  {formatUSD(totalUSD)}
                </div>
                <div className="text-xs text-[#4A5056] tabular-nums">{formatUZS(totalUZS)}</div>
              </div>
            </div>
            <button
              type="submit"
              form="checkout-form"
              disabled={submitting}
              className="w-full py-3 text-sm font-semibold text-white bg-[#1E3A8A] hover:bg-[#172D6B] disabled:opacity-50 rounded-lg transition-colors cursor-pointer"
            >
              {submitting ? 'Rasmiylashtirilmoqda...' : 'Buyurtmani tasdiqlash'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
