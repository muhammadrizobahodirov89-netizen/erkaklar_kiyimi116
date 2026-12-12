import { useEffect, useState } from 'react';
import { calculateMensSize, DEFAULT_STORE_INFO } from './data/catalog';
import type {
  CartItem,
  ChatMessage,
  CustomerProfile,
  Product,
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

const STORE_INFO_KEY = 'sarbon_store_info_v1';
const CART_STORAGE_KEY = 'sarbon_cart_v1';

function createInitialWelcome(storeName: string): ChatMessage {
  return {
    id: 'welcome',
    role: 'model',
    text: `Assalomu alaykum! **${storeName}** do'koniga xush kelibsiz. Men sizning shaxsiy stilist-konsultantingizman.\n- Qaysi tadbir (ofis, kundalik, to'y/bazm) va fasl uchun kiyim qidirayapsiz?\n- Agar aniq o'lchamingizni bilmasangiz, bo'yingiz (sm) va vazningizni (kg) ayting — mos bichim va to'liq obraz tanlab beraman.`,
    recommendedProductIds: [],
    quickReplies: [
      'Ofis uchun kostyum va ko‘ylak kerak',
      'Kundalik smart-casual to‘plam tavsiya qiling',
      'O‘lchamimni aniqlab bering',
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

  const [profile, setProfile] = useState<CustomerProfile>({
    heightCm: 178,
    weightKg: 76,
    occasion: '',
    season: '',
    fit: 'Classic',
  });

  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    createInitialWelcome(storeInfo.name),
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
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

  const recommendedSize = calculateMensSize(profile.heightCm, profile.weightKg, profile.fit);

  async function sendStylistMessage(text: string, customProfile?: CustomerProfile) {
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
        detectedSize: data.detectedSize || null,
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

  function handleAddToCart(product: Product, size: string) {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id && i.size === size);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id && i.size === size
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { product, size, quantity: 1 }];
    });
    setIsCartOpen(true);
  }

  function handleUpdateCartQty(productId: string, size: string, delta: number) {
    setCart((prev) =>
      prev
        .map((i) =>
          i.product.id === productId && i.size === size
            ? { ...i, quantity: i.quantity + delta }
            : i
        )
        .filter((i) => i.quantity > 0)
    );
  }

  function handleRemoveCartItem(productId: string, size: string) {
    setCart((prev) => prev.filter((i) => !(i.product.id === productId && i.size === size)));
  }

  function handleAskStylistAboutProduct(product: Product) {
    const stylistSection = document.getElementById('stilist');
    stylistSection?.scrollIntoView({ behavior: 'smooth' });
    sendStylistMessage(
      `"${product.name}" bilan qanday shim, poyabzal va aksessuarlarni uyg'unlashtirib kiyishni tavsiya qilasiz?`
    );
  }

  function handleStartConsult() {
    const stylistSection = document.getElementById('stilist');
    stylistSection?.scrollIntoView({ behavior: 'smooth' });
    setInputFocusTrigger((n) => n + 1);
  }

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-[#14171A]">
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
          onSendMessage={sendStylistMessage}
          onResetChat={handleResetChat}
          onSelectProduct={setSelectedProduct}
          inputFocusTrigger={inputFocusTrigger}
        />

        <CatalogSection
          recommendedSizeLabel={recommendedSize.label}
          onSelectProduct={setSelectedProduct}
          onQuickAdd={handleAddToCart}
        />

        <SizeGuideSection />
      </main>

      <Footer storeInfo={storeInfo} />

      <ProductModal
        product={selectedProduct}
        recommendedSizeLabel={recommendedSize.label}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onAskStylistAboutProduct={handleAskStylistAboutProduct}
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
