import { useEffect, useState } from 'react';
import { DEFAULT_STORE_INFO } from './data/catalog';
import type {
  CartItem,
  ChatMessage,
  GearProduct,
  GearRequirementProfile,
  StoreInfo,
} from './types';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { StylistStudio } from './components/StylistStudio';
import { CatalogSection } from './components/CatalogSection';
import { SizeGuideSection } from './components/SizeGuideSection';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';

const STORE_INFO_KEY = 'kadrpro_store_info_v1';
const CART_STORAGE_KEY = 'kadrpro_cart_v1';

function createInitialWelcome(storeName: string): ChatMessage {
  return {
    id: 'welcome',
    role: 'model',
    text: `Assalomu alaykum! **${storeName}** foto va video texnika do'koniga xush kelibsiz. Men sizning shaxsiy konsultant-videografingizman.\n- Sizga eng to'g'ri kamera yoki obyektivni tanlashim uchun ayting-chi: **maqsadingiz nima** (to'y, YouTube/Reels, sayohat yoki studiya), ko'proq **foto olasizmi yoki video**, va **byudjetingiz** taxminan qancha?`,
    recommendedProductIds: [],
    comparisonProductIds: [],
    quickReplies: [
      "To'y va tadbirlar uchun $2,200 atrofida gibrid kamera kerak",
      'YouTube va Reels bloging uchun yengil kamera tavsiya qiling',
      'Sony A7 IV va Canon R6 Mark II farqini tushuntiring',
    ],
    timestamp: new Date().toISOString(),
  };
}

export default function App() {
  const [storeInfo, setStoreInfo] = useState<StoreInfo>(() => {
    try {
      const saved = localStorage.getItem(STORE_INFO_KEY);
      if (saved) return { ...DEFAULT_STORE_INFO, ...JSON.parse(saved) };
    } catch {
      // ignore storage errors
    }
    return DEFAULT_STORE_INFO;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return [];
  });

  const [profile, setProfile] = useState<GearRequirementProfile>({
    purpose: '',
    direction: 'Foto + Video',
    budgetUSD: 2200,
    conditionPref: 'Barchasi',
  });

  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    createInitialWelcome(storeInfo.name),
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<GearProduct | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [inputFocusTrigger, setInputFocusTrigger] = useState(0);

  useEffect(() => {
    try {
      localStorage.setItem(STORE_INFO_KEY, JSON.stringify(storeInfo));
    } catch {
      // ignore
    }
  }, [storeInfo]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  async function sendConsultantMessage(text: string, customProfile?: GearRequirementProfile) {
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text,
      timestamp: new Date().toISOString(),
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setChatError(null);
    setIsLoading(true);

    try {
      const res = await fetch('/api/stylist/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextMessages.map((m) => ({ role: m.role, text: m.text })),
          profile: customProfile || profile,
          storeInfo,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setChatError(data.error || "Javob olishda xatolik yuz berdi.");
        return;
      }

      const modelMsg: ChatMessage = {
        id: `model-${Date.now()}`,
        role: 'model',
        text: data.reply,
        recommendedProductIds: data.recommendedProductIds || [],
        comparisonProductIds: data.comparisonProductIds || [],
        quickReplies: data.quickReplies || [],
        timestamp: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, modelMsg]);
    } catch {
      setChatError("Server bilan aloqa o'rnatib bo'lmadi. Qayta urinib ko'ring.");
    } finally {
      setIsLoading(false);
    }
  }

  function handleResetChat() {
    setChatError(null);
    setMessages([createInitialWelcome(storeInfo.name)]);
  }

  function handleAddToCart(product: GearProduct, packageOption: string) {
    setCart((prev) => {
      const existing = prev.find(
        (i) => i.product.id === product.id && i.packageOption === packageOption
      );
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id && i.packageOption === packageOption
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { product, packageOption, quantity: 1 }];
    });
    setIsCartOpen(true);
  }

  function handleUpdateCartQty(productId: string, packageOption: string, delta: number) {
    setCart((prev) =>
      prev
        .map((i) =>
          i.product.id === productId && i.packageOption === packageOption
            ? { ...i, quantity: i.quantity + delta }
            : i
        )
        .filter((i) => i.quantity > 0)
    );
  }

  function handleRemoveCartItem(productId: string, packageOption: string) {
    setCart((prev) =>
      prev.filter((i) => !(i.product.id === productId && i.packageOption === packageOption))
    );
  }

  function handleAskConsultantAboutProduct(product: GearProduct) {
    const consultSection = document.getElementById('konsultant');
    consultSection?.scrollIntoView({ behavior: 'smooth' });
    sendConsultantMessage(
      `"${product.name}" uchun qaysi obyektiv, SD UHS-II karta, batareya, shtativ yoki mikrofonni komplektatsiya sifatida tavsiya qilasiz?`
    );
  }

  function handleAskCompareInChat(first: GearProduct, second: GearProduct) {
    const consultSection = document.getElementById('konsultant');
    consultSection?.scrollIntoView({ behavior: 'smooth' });
    sendConsultantMessage(
      `"${first.name}" va "${second.name}" modellarini sensor, video, avtofokus va narx bo'yicha xolis taqqoslab bering. Qaysi vaziyatda qaysi biri afzal?`
    );
  }

  function handleStartConsult() {
    const consultSection = document.getElementById('konsultant');
    consultSection?.scrollIntoView({ behavior: 'smooth' });
    setInputFocusTrigger((n) => n + 1);
  }

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FA] text-[#14171A]">
      <Header
        storeName={storeInfo.name}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        <Hero storeInfo={storeInfo} onStartConsult={handleStartConsult} />

        <StylistStudio
          storeInfo={storeInfo}
          onUpdateStoreInfo={setStoreInfo}
          onResetStoreInfo={() => setStoreInfo(DEFAULT_STORE_INFO)}
          profile={profile}
          onUpdateProfile={setProfile}
          messages={messages}
          isLoading={isLoading}
          error={chatError}
          onSendMessage={sendConsultantMessage}
          onResetChat={handleResetChat}
          onSelectProduct={setSelectedProduct}
          inputFocusTrigger={inputFocusTrigger}
        />

        <CatalogSection
          onSelectProduct={setSelectedProduct}
          onQuickAdd={handleAddToCart}
          onAskCompareInChat={handleAskCompareInChat}
        />

        <SizeGuideSection />
      </main>

      <Footer storeInfo={storeInfo} />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onAskConsultantAboutProduct={handleAskConsultantAboutProduct}
        onSelectProduct={setSelectedProduct}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        storeInfo={storeInfo}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => setCart([])}
      />
    </div>
  );
}
