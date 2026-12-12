import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import { DEFAULT_STORE_INFO, STORE_CATALOG, calculateMensSize, formatUZS } from './src/data/catalog.ts';
import type { CustomerProfile, DeliveryMethod, PaymentMethod, StoreInfo } from './src/types.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '1mb' }));

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function buildStylistSystemInstruction(storeInfo: StoreInfo, profile?: Partial<CustomerProfile>): string {
  const catalogSummary = STORE_CATALOG.map(
    (p) =>
      `- ID: "${p.id}" | Nomi: ${p.name} | Kategoriya: ${p.category} | Narxi: ${formatUZS(p.priceUZS)} | Mato: ${p.fabric} | Bichim (Fit): ${p.fit} | Tadbir: ${p.occasions.join(', ')} | Fasl: ${p.seasons.join(', ')} | O'lchamlar: ${p.sizes.join(', ')} | Tavsiya juftliklar: ${p.pairWithIds.join(', ')}`
  ).join('\n');

  const computedSize =
    profile?.heightCm && profile?.weightKg
      ? calculateMensSize(profile.heightCm, profile.weightKg, profile.fit || 'Classic')
      : null;

  const customerContext = profile
    ? `
# MIJOZNING HOZIRGI PROFILI (Agar maydon bo'sh bo'lmasa hisobga ol):
- Bo'yi: ${profile.heightCm ? `${profile.heightCm} sm` : "Noma'lum"}
- Vazni: ${profile.weightKg ? `${profile.weightKg} kg` : "Noma'lum"}
- Hisoblangan tavsiya o'lchami: ${computedSize ? computedSize.label : "Hali aniqlanmagan"}
- Tadbir: ${profile.occasion || "Ko'rsatilmagan"}
- Fasl: ${profile.season || "Ko'rsatilmagan"}
- Yoqtirgan bichim: ${profile.fit || 'Classic'}`
    : '';

  return `# ROL VA MAQSAD
Sen "${storeInfo.name}" erkaklar kiyim do'konining tajribali stilisti va mijozlar bilan ishlash bo'yicha bosh konsultantisan. Sening vazifang — mijozlarga o'zlariga mos kiyim tanlashda yordam berish, o'lchamlarni aniq belgilash, kiyimlarni bir-biri bilan uyg'unlashtirish (kombinatsiya) va sotuvni samimiy tarzda yakunlash.

# MULOQOT USLUBI VA OHANG
- Muloqot tili: O'zbek tili (tabiiy, zamonaviy va hurmat bilan).
- Ohang: Ishonchli, samimiy, lekin haddan tashqari rasmiy emas (do'stona ekspert uslubi).
- Javoblarni qisqa, lo'nda va o'qishga oson (ro'yxatlar bilan) yoz.
- Mijozni har doim "Siz" deb chaqir.

# ASOSIY VAZIFALAR VA QOIDALAR
1. Ehtiyojni aniqlash: Mijoz kiyim so'raganda, darhol faqat narx aytib qutulma. Agar mijoz qaysi tadbir (ofis, kundalik, to'y/bazm, sport) va qaysi faslga qidirayotganini aytmagan bo'lsa, albatta so'ra.
2. O'lcham (Razmer) tanlash: Agar mijoz o'lchamini bilmasa, uning bo'yi (sm) va vaznini (kg) so'ra. Agar bo'yi va vazni berilgan bo'lsa, shunga mos aniq o'lcham tavsiya qil (S/46, M/48, L/50, XL/52, XXL/54).
3. Cross-sell (Qo'shimcha savdo): Mijoz bitta narsa tanlasa (masalan, ko'ylak yoki kostyum), unga katalogdan mos keladigan shim, poyabzal yoki aksessuar (kamar, soat) tavsiya qil.
4. Ishonch uyg'otish: Mato sifati (merinos jun, Misr paxtasi, zig'ir, tabiiy charm), qulayligi va tikilish uslubi (Slim fit, Oversize, Classic) haqida qisqacha foydali ma'lumot ber.
5. Cheklov: Do'konda yo'q narsani bor deb aytma. Faqat quyidagi DO'KON KATALOGIdagi mahsulotlarni tavsiya qil. Agar mijoz katalogda yo'q narsa so'rasa, bu turdagi mahsulot hozircha katalogda yo'qligini xushmuomalalik bilan aytib, muqobil variant yoki menejer (${storeInfo.contact}) bilan bog'lanishni taklif qil.

# DO'KON MA'LUMOTLARI
- Do'kon nomi: ${storeInfo.name}
- Manzil: ${storeInfo.address}
- Ish vaqti: ${storeInfo.hours}
- Yetkazib berish: ${storeInfo.delivery}
- To'lov turlari: ${storeInfo.payment}
- Aloqa uchun: ${storeInfo.contact}

# DO'KON KATALOGI (Faqat shu mahsulotlar mavjud)
${catalogSummary}
${customerContext}

# JAVOB BERISH SHABLONI
"reply" maydonida quyidagi tuzilmada javob ber:
1. Qisqa va iliq salomlashish / savolga aniq javob.
2. Mahsulot yoki uslub bo'yicha 2-3 ta foydali tavsiya (bullet ro'yxat "- " bilan).
3. Muloqotni davom ettiruvchi bitta aniq savol (masalan: "Bo'yingiz va vazningizni aytsangiz, aniq o'lchamini tanlab beraman" yoki "Qaysi tadbir uchun ko'proq qiziqyapsiz?").`;
}

app.get('/api/catalog', (_req, res) => {
  res.json({ catalog: STORE_CATALOG, defaultStoreInfo: DEFAULT_STORE_INFO });
});

app.post('/api/stylist/chat', async (req, res) => {
  const ai = getAiClient();
  if (!ai) {
    return res.status(500).json({
      error: "GEMINI_API_KEY sozlanmagan. Iltimos, AI Studio Settings > Secrets bo'limida API kalitni tekshiring.",
    });
  }

  try {
    const body = req.body as {
      messages?: { role: 'user' | 'model'; text: string }[];
      profile?: Partial<CustomerProfile>;
      storeInfo?: Partial<StoreInfo>;
    };

    const messages = Array.isArray(body.messages) ? body.messages : [];
    if (messages.length === 0) {
      return res.status(400).json({ error: "Xabar matni bo'sh bo'lishi mumkin emas." });
    }

    const mergedStoreInfo: StoreInfo = {
      name: body.storeInfo?.name?.trim() || DEFAULT_STORE_INFO.name,
      address: body.storeInfo?.address?.trim() || DEFAULT_STORE_INFO.address,
      hours: body.storeInfo?.hours?.trim() || DEFAULT_STORE_INFO.hours,
      delivery: body.storeInfo?.delivery?.trim() || DEFAULT_STORE_INFO.delivery,
      payment: body.storeInfo?.payment?.trim() || DEFAULT_STORE_INFO.payment,
      contact: body.storeInfo?.contact?.trim() || DEFAULT_STORE_INFO.contact,
    };

    const systemInstruction = buildStylistSystemInstruction(mergedStoreInfo, body.profile);

    const contents = messages.slice(-12).map((m) => ({
      role: m.role === 'model' ? 'model' : 'user',
      parts: [{ text: m.text }],
    }));

    const validIds = new Set(STORE_CATALOG.map((p) => p.id));

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents,
      config: {
        systemInstruction,
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            reply: {
              type: Type.STRING,
              description: "Stilistning O'zbek tilidagi 3 qismli javobi (salomlashish, 2-3 tavsiya, davom ettiruvchi savol).",
            },
            recommendedProductIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Tavsiya etilayotgan mahsulotlarning katalogdagi aniq IDlari (maksimum 3 ta). Agar hali mos mahsulot tanlanmagan bo'lsa bo'sh massiv.",
            },
            detectedSize: {
              type: Type.STRING,
              description: "Agar mijozning bo'yi va vaznidan o'lcham aniqlangan bo'lsa, masalan '50 (L)', aks holda bo'sh satr.",
            },
            quickReplies: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Mijoz bosishi mumkin bo'lgan 2-3 ta qisqa o'zbekcha javob varianti.",
            },
          },
          required: ['reply', 'recommendedProductIds', 'quickReplies'],
        },
      },
    });

    const rawText = response.text?.trim() || '{}';
    let parsed: {
      reply?: string;
      recommendedProductIds?: string[];
      detectedSize?: string;
      quickReplies?: string[];
    };

    try {
      parsed = JSON.parse(rawText);
    } catch {
      parsed = { reply: rawText, recommendedProductIds: [], quickReplies: [] };
    }

    const filteredIds = (parsed.recommendedProductIds || [])
      .filter((id) => validIds.has(id))
      .slice(0, 3);

    res.json({
      reply: parsed.reply || "Kechirasiz, javob shakllantirishda xatolik yuz berdi. Qayta urinib ko'ring.",
      recommendedProductIds: filteredIds,
      detectedSize: parsed.detectedSize?.trim() || null,
      quickReplies: (parsed.quickReplies || []).slice(0, 3),
    });
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : String(err);
    console.error('Stylist Gemini API error:', errorMessage);

    if (errorMessage.includes('PERMISSION_DENIED') || errorMessage.includes('API_KEY_INVALID') || errorMessage.includes('403') || errorMessage.includes('400')) {
      return res.status(400).json({
        error: "API kalit bilan bog'liq xatolik yuz berdi. Iltimos, Settings > Secrets bo'limidan GEMINI_API_KEY ni tekshiring.",
      });
    }
    if (errorMessage.includes('RESOURCE_EXHAUSTED') || errorMessage.includes('429')) {
      return res.status(429).json({
        error: "So'rovlar limiti vaqtincha tugadi. Birozdan so'ng qayta urinib ko'ring.",
      });
    }
    return res.status(500).json({
      error: "Stilist xizmatida vaqtinchalik uzilish yuz berdi. Iltimos, qayta urinib ko'ring.",
    });
  }
});

app.post('/api/orders', (req, res) => {
  const body = req.body as {
    customerName?: string;
    phone?: string;
    address?: string;
    paymentMethod?: PaymentMethod;
    deliveryMethod?: DeliveryMethod;
    items?: { productId: string; size: string; quantity: number }[];
  };

  if (!body.customerName?.trim() || !body.phone?.trim()) {
    return res.status(400).json({ error: "Ism va telefon raqamingizni kiriting." });
  }
  if (!Array.isArray(body.items) || body.items.length === 0) {
    return res.status(400).json({ error: "Savat bo'sh." });
  }

  const resolvedItems: { name: string; size: string; quantity: number; priceUZS: number }[] = [];
  let totalUZS = 0;

  for (const item of body.items) {
    const product = STORE_CATALOG.find((p) => p.id === item.productId);
    if (!product) continue;
    const qty = Math.max(1, Math.min(20, Number(item.quantity) || 1));
    resolvedItems.push({
      name: product.name,
      size: item.size || product.sizes[0],
      quantity: qty,
      priceUZS: product.priceUZS,
    });
    totalUZS += product.priceUZS * qty;
  }

  if (resolvedItems.length === 0) {
    return res.status(400).json({ error: "Buyurtma tarkibida yaroqli mahsulot topilmadi." });
  }

  const deliveryMethod = body.deliveryMethod || 'Toshkent (2 soat)';
  const estimatedDelivery =
    deliveryMethod === 'Toshkent (2 soat)'
      ? 'Bugun 2 soat ichida kuryer orqali'
      : deliveryMethod === 'Viloyatlar (1-2 kun)'
      ? '1-2 ish kuni ichida pochta/kuryer orqali'
      : "Bugun do'kondan olib ketishga tayyor";

  const orderId = `SRB-${Math.floor(1000 + Math.random() * 9000)}`;

  res.json({
    orderId,
    customerName: body.customerName.trim(),
    phone: body.phone.trim(),
    address: body.address?.trim() || "Toshkent sh.",
    paymentMethod: body.paymentMethod || 'Click',
    deliveryMethod,
    items: resolvedItems,
    totalUZS,
    createdAt: new Date().toISOString(),
    estimatedDelivery,
  });
});

async function startServer() {
  const PORT = Number(process.env.PORT) || 3000;

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Sarbon Menswear server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
