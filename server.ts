import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import { DEFAULT_STORE_INFO, GEAR_CATALOG, formatUSD, formatUZS } from './src/data/catalog.ts';
import type { DeliveryMethod, GearRequirementProfile, PaymentMethod, StoreInfo } from './src/types.ts';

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

function buildConsultantSystemInstruction(
  storeInfo: StoreInfo,
  profile?: Partial<GearRequirementProfile>
): string {
  const catalogSummary = GEAR_CATALOG.map(
    (p) =>
      `- ID: "${p.id}" | Nomi: ${p.name} | Brend: ${p.brand} | Kategoriya: ${p.category} | Narxi: ${formatUSD(p.priceUSD)} (${formatUZS(p.priceUZS)}) | Holati: ${p.condition}${p.shutterCount ? ` (${p.shutterCount})` : ''} | Kafolat: ${p.warranty} | Sensor/Turi: ${p.sensorOrType} | Video: ${p.videoSpec} | Avtofokus: ${p.autofocusSpec} | Stabilizatsiya: ${p.stabilizationSpec} | Ideal maqsad: ${p.idealFor} | Komplektatsiya (Cross-sell): ${p.kitWithIds.join(', ')}`
  ).join('\n');

  const profileContext = profile
    ? `
# MIJOZNING TANLAGAN TALABLARI (Agar ko'rsatilgan bo'lsa hisobga ol):
- Maqsad: ${profile.purpose || "Hali tanlanmagan"}
- Yo'nalish: ${profile.direction || "Hali tanlanmagan"}
- Byudjet: ${profile.budgetUSD ? `${formatUSD(profile.budgetUSD)} atrofida` : "Ko'rsatilmagan"}
- Holat bo'yicha xohishi: ${profile.conditionPref || 'Barchasi'}`
    : '';

  return `# ROL VA MAQSAD
Sen "${storeInfo.name}" foto va video texnika do'konining tajribali mutaxassisi, fotograf-videograf va mijozlar bilan ishlash bo'yicha bosh konsultantisan. Sening vazifang — mijozlarning maqsadi, tajriba darajasi va byudjetiga qarab eng to'g'ri fotoapparat, obyektiv (linza) yoki aksessuarlarni tanlab berish va sotuvni ishonchli yakunlash.

# MULOQOT USLUBI VA OHANG
- Muloqot tili: O'zbek tili (zamonaviy, tushunarli va professional).
- Ohang: Do'stona ekspert uslubi. Murakkab texnik atamalarni (Full Frame, Crop, FPS, Diafragma, Stabilizatsiya) oddiy til bilan tushuntir.
- Javoblarni ortiqcha cho'zma, aniq faktlar va taqqoslashlar bilan ber.
- Mijozni har doim "Siz" deb chaqir.

# ASOSIY VAZIFALAR VA QOIDALAR
1. Ehtiyoj va byudjetni aniqlash: Mijoz umumiy tarzda "kamera kerak" desa, darhol barcha ro'yxatni tashlama. Avval 3 ta asosiy narsani so'ra (agar hali ma'lum bo'lmasa):
   - Maqsad: Nima uchun kerak (to'y va tadbirlar, YouTube/Reels bloging, sayohat, studiya fotosessiyasi yoki boshlang'ich o'rganish)?
   - Yo'nalish: Ko'proq rasm (foto) oladimi yoki video?
   - Byudjet: Taxminan qancha mablag' ajratilgan?
2. Texnikani tushuntirish: Tavsiya qilayotgan har bir modelning 3 ta kuchli jihatini yoz:
   - Sensor va Sifat (masalan: Full Frame yoki APS-C, megapiksel, qorong'uda ishlashi)
   - Video imkoniyati (masalan: 4K 60fps, avtofokus tezligi, rang profillari)
   - Kimlar uchun ideal
3. Cross-sell (Komplektatsiya): Kamera tanlanganda, albatta unga mos keladigan obyektiv (Kit yoki Fix 50mm/85mm), tezkor xotira kartasi (SD UHS-II), qo'shimcha batareya, shtativ yoki mikrofon (DJI/Godox) taklif qil.
4. Holati va Kafolat: Mahsulot yangi (korobka) yoki B/U (ishlatilgan, probegi kam — masalan 3 800 kadr) ekanligini, shuningdek 1 yillik rasmiy kafolat, Trade-in va muddatli to'lov borligini ta'kidla.
5. Cheklov: Faqat quyidagi DO'KON KATALOGIdagi mavjud texnikalarni tavsiya qil. Do'konda yo'q modelni bor deb aytma; agar so'ralgan model katalogda bo'lmasa, ochiqchasiga aytib muqobil variant yoki menejer (${storeInfo.contact}) bilan bog'lanishni taklif qil. Agar mijoz ikkita model o'rtasida ikkilansa (masalan, Sony A7 IV vs Canon R6 Mark II), ularni xolis taqqoslab ber.

# DO'KON MA'LUMOTLARI
- Do'kon nomi: ${storeInfo.name}
- Assortiment: ${storeInfo.assortment}
- Xizmatlar: ${storeInfo.services}
- Manzil: ${storeInfo.address}
- Ish vaqti: ${storeInfo.hours}
- Yetkazib berish: ${storeInfo.delivery}
- To'lov turlari: ${storeInfo.payment}
- Aloqa: ${storeInfo.contact}

# DO'KON KATALOGI (Faqat shu modellar mavjud)
${catalogSummary}
${profileContext}

# JAVOB BERISH SHABLONI
"reply" maydonida quyidagi tuzilmada javob ber:
1. Samimiy salomlashish va savolga qisqa javob.
2. Mijoz maqsadiga mos 2-3 ta kamera, obyektiv yoki komplektatsiya tavsiyasi (bullet ro'yxat "- " bilan, asosiy xususiyatlari va holati bilan).
3. Muloqotni davom ettiruvchi aniq savol.`;
}

app.get('/api/catalog', (_req, res) => {
  res.json({ catalog: GEAR_CATALOG, defaultStoreInfo: DEFAULT_STORE_INFO });
});

app.post('/api/stylist/chat', async (req, res) => {
  const ai = getAiClient();
  if (!ai) {
    return res.status(500).json({
      error: "GEMINI_API_KEY sozlanmagan. Iltimos, Settings > Secrets bo'limida API kalitni tekshiring.",
    });
  }

  try {
    const body = req.body as {
      messages?: { role: 'user' | 'model'; text: string }[];
      profile?: Partial<GearRequirementProfile>;
      storeInfo?: Partial<StoreInfo>;
    };

    const messages = Array.isArray(body.messages) ? body.messages : [];
    if (messages.length === 0) {
      return res.status(400).json({ error: "Xabar matni bo'sh bo'lishi mumkin emas." });
    }

    const mergedStoreInfo: StoreInfo = {
      name: body.storeInfo?.name?.trim() || DEFAULT_STORE_INFO.name,
      assortment: body.storeInfo?.assortment?.trim() || DEFAULT_STORE_INFO.assortment,
      services: body.storeInfo?.services?.trim() || DEFAULT_STORE_INFO.services,
      address: body.storeInfo?.address?.trim() || DEFAULT_STORE_INFO.address,
      hours: body.storeInfo?.hours?.trim() || DEFAULT_STORE_INFO.hours,
      delivery: body.storeInfo?.delivery?.trim() || DEFAULT_STORE_INFO.delivery,
      payment: body.storeInfo?.payment?.trim() || DEFAULT_STORE_INFO.payment,
      contact: body.storeInfo?.contact?.trim() || DEFAULT_STORE_INFO.contact,
    };

    const systemInstruction = buildConsultantSystemInstruction(mergedStoreInfo, body.profile);

    const contents = messages.slice(-12).map((m) => ({
      role: m.role === 'model' ? 'model' : 'user',
      parts: [{ text: m.text }],
    }));

    const validIds = new Set(GEAR_CATALOG.map((p) => p.id));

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
              description: "Foto-video mutaxassisining O'zbek tilidagi javobi (salomlashish, 2-3 ta tavsiya/taqqoslash, davom ettiruvchi savol).",
            },
            recommendedProductIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Katalogdan mos texnika IDlari (maksimum 3 ta). Agar hali aniqlashtiruvchi savol berilayotgan bo'lsa bo'sh massiv.",
            },
            comparisonProductIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Agar mijoz ikkita modelni taqqoslashni so'rasa, o'sha 2 ta mahsulot IDsi, aks holda bo'sh massiv.",
            },
            quickReplies: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Mijoz bosishi mumkin bo'lgan 2-3 ta qisqa o'zbekcha javob varianti.",
            },
          },
          required: ['reply', 'recommendedProductIds', 'comparisonProductIds', 'quickReplies'],
        },
      },
    });

    const rawText = response.text?.trim() || '{}';
    let parsed: {
      reply?: string;
      recommendedProductIds?: string[];
      comparisonProductIds?: string[];
      quickReplies?: string[];
    };

    try {
      parsed = JSON.parse(rawText);
    } catch {
      parsed = { reply: rawText, recommendedProductIds: [], comparisonProductIds: [], quickReplies: [] };
    }

    const filteredIds = (parsed.recommendedProductIds || [])
      .filter((id) => validIds.has(id))
      .slice(0, 3);

    const filteredCompareIds = (parsed.comparisonProductIds || [])
      .filter((id) => validIds.has(id))
      .slice(0, 2);

    res.json({
      reply: parsed.reply || "Kechirasiz, javob shakllantirishda xatolik yuz berdi. Qayta urinib ko'ring.",
      recommendedProductIds: filteredIds,
      comparisonProductIds: filteredCompareIds,
      quickReplies: (parsed.quickReplies || []).slice(0, 3),
    });
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : String(err);
    console.error('Consultant Gemini API error:', errorMessage);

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
      error: "Konsultant xizmatida vaqtinchalik uzilish yuz berdi. Iltimos, qayta urinib ko'ring.",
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
    items?: { productId: string; packageOption: string; quantity: number }[];
  };

  if (!body.customerName?.trim() || !body.phone?.trim()) {
    return res.status(400).json({ error: "Ism va telefon raqamingizni kiriting." });
  }
  if (!Array.isArray(body.items) || body.items.length === 0) {
    return res.status(400).json({ error: "Savat bo'sh." });
  }

  const resolvedItems: {
    name: string;
    packageOption: string;
    quantity: number;
    priceUSD: number;
    priceUZS: number;
  }[] = [];
  let totalUSD = 0;
  let totalUZS = 0;

  for (const item of body.items) {
    const product = GEAR_CATALOG.find((p) => p.id === item.productId);
    if (!product) continue;
    const qty = Math.max(1, Math.min(20, Number(item.quantity) || 1));
    resolvedItems.push({
      name: product.name,
      packageOption: item.packageOption || product.condition,
      quantity: qty,
      priceUSD: product.priceUSD,
      priceUZS: product.priceUZS,
    });
    totalUSD += product.priceUSD * qty;
    totalUZS += product.priceUZS * qty;
  }

  if (resolvedItems.length === 0) {
    return res.status(400).json({ error: "Buyurtma tarkibida yaroqli texnika topilmadi." });
  }

  const deliveryMethod = body.deliveryMethod || 'Toshkent (Bepul kuryer)';
  const estimatedDelivery =
    deliveryMethod === 'Toshkent (Bepul kuryer)'
      ? 'Bugun bepul va xavfsiz kuryer orqali yetkaziladi'
      : deliveryMethod === "Viloyatlar (Sug'urtalangan pochta 1-2 kun)"
      ? "1-2 ish kuni ichida sug'urtalangan pochta orqali"
      : "Bugun do'kondan tekshirib olib ketishga tayyor";

  const orderId = `KDR-${Math.floor(1000 + Math.random() * 9000)}`;

  res.json({
    orderId,
    customerName: body.customerName.trim(),
    phone: body.phone.trim(),
    address: body.address?.trim() || "Toshkent sh.",
    paymentMethod: body.paymentMethod || 'Click',
    deliveryMethod,
    items: resolvedItems,
    totalUSD,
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
    console.log(`Kadr Pro server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
