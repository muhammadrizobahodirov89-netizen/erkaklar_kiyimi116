import type { GearProduct, StoreInfo } from '../types';

export const DEFAULT_STORE_INFO: StoreInfo = {
  name: 'Kadr Pro',
  assortment: 'Sony, Canon, Nikon, Fujifilm, DJI (dron va stabilizatorlar), Godox (chiroqlar), obyektivlar',
  services: "Trade-in (eski kamerani yangisiga almashtirish), Muddatli to'lov (Nasiya), 1 yillik rasmiy kafolat",
  address: "Toshkent sh., Shayxontohur tumani, Navoiy ko'chasi, 24 (Mo'ljal: Malika / Xadra)",
  hours: 'Har kuni 10:00 dan 21:00 gacha',
  delivery: "Toshkent bo'ylab bepul va xavfsiz kuryerlik xizmati, viloyatlarga sug'urtalangan pochta orqali 1-2 kunda",
  payment: "Naqd, Click, Payme, Uzum Nasiya, Bank o'tkazmasi (Perechisleniye)",
  contact: '+998 90 987 65 43 · @kadrpro_uz',
};

export const HERO_IMAGE_PATH = '/src/assets/images/hero_camera_studio_1797090000205.jpg';

export const GEAR_CATALOG: GearProduct[] = [
  {
    id: 'sony-a7iv-kit',
    name: 'Sony Alpha 7 IV + 24-70mm f/2.8 GM II',
    brand: 'Sony',
    category: 'Kameralar',
    priceUSD: 2350,
    priceUZS: 29850000,
    condition: 'Yangi (Korobka)',
    warranty: '1 yillik rasmiy kafolat',
    sensorOrType: '33 MP Full Frame Exmor R',
    videoSpec: '4K 60fps · 10-bit 4:2:2 · S-Log3',
    autofocusSpec: '759 nuqtali Real-Time Eye AF (Odamlarga va hayvonlarga)',
    stabilizationSpec: '5.5 stop 5-o‘qli IBIS (Aktiv rejim)',
    idealFor: "To'y, tijorat video va universal foto-video syomka",
    purposes: ["To'y va tadbirlar", 'YouTube / Reels', 'Studiya foto'],
    directions: ['Foto + Video', 'Video', 'Foto'],
    threePillars: {
      sensorQuality:
        "33 MP Full Frame (to'liq kadr) sensori qorong'u to'yxonalarda ham shovqinsiz, tiniq va boy rangli kadrlar beradi.",
      videoCapability:
        '10-bit 4:2:2 rang chuqurligi va 4K 60fps yozuvi montajda ranglarni professional darajada bo‘yash imkonini beradi.',
      idealUser:
        "To'y videograflari, tijorat fotograf va YouTube kontent yaratuvchilar uchun eng ishonchli universal gibrid.",
    },
    image: '/src/assets/images/product_sony_a7iv_1797090001331.jpg',
    schematicType: 'mirrorless',
    kitWithIds: ['sony-fe-85-gm', 'dji-rs4-mic-bundle', 'prime-50-sd-battery-kit'],
    tag: 'Eng ko‘p tanlangan',
  },
  {
    id: 'canon-r6-ii-body',
    name: 'Canon EOS R6 Mark II (Body)',
    brand: 'Canon',
    category: 'Kameralar',
    priceUSD: 2190,
    priceUZS: 27810000,
    condition: 'Yangi (Korobka)',
    warranty: '1 yillik rasmiy kafolat',
    sensorOrType: '24.2 MP Full Frame CMOS',
    videoSpec: '4K 60fps (6K oversampling) · C-Log 3',
    autofocusSpec: 'Dual Pixel CMOS AF II (40 kadr/s tezlik)',
    stabilizationSpec: '8.0 stopgacha ichki IBIS stabilizatsiya',
    idealFor: "To'y va tezkor reportajlar, qizishsiz uzoq video",
    purposes: ["To'y va tadbirlar", 'Studiya foto'],
    directions: ['Foto + Video', 'Foto', 'Video'],
    threePillars: {
      sensorQuality:
        "24.2 MP Full Frame sensori va Canon'ning tabiiy teri ranglari (Skin Tones) portret va to'y suratlarida alohida ajralib turadi.",
      videoCapability:
        "6K dan siqilgan o'ta tiniq 4K 60fps video, qizib ketishsiz uzoq syomka va qo'lda barqaror suratga olish (8 stop IBIS).",
      idealUser:
        "Harakatdagi kadrlarni ushlaydigan to'y fotograflari va rang tuzatishga kam vaqt sarflamoqchi bo'lgan videograflar uchun.",
    },
    image: null,
    schematicType: 'mirrorless',
    kitWithIds: ['prime-50-sd-battery-kit', 'dji-rs4-mic-bundle', 'godox-sl150w-iii'],
    tag: 'Yangi',
  },
  {
    id: 'fujifilm-xs20-vlog',
    name: 'Fujifilm X-S20 + XF 23mm f/2 R WR',
    brand: 'Fujifilm',
    category: 'Kameralar',
    priceUSD: 1420,
    priceUZS: 18030000,
    condition: 'Yangi (Korobka)',
    warranty: '1 yillik rasmiy kafolat',
    sensorOrType: '26.1 MP APS-C (Crop 1.5x) X-Trans 4',
    videoSpec: '6.2K 30fps · 4K 60fps · Vlog rejimi',
    autofocusSpec: 'AI obyekt aniqlovchi tezkor avtofokus',
    stabilizationSpec: '7.0 stop 5-o‘qli IBIS',
    idealFor: 'YouTube, Reels, sayohat va boshlang‘ich bloging',
    purposes: ['YouTube / Reels', 'Sayohat', "Boshlang'ich"],
    directions: ['Video', 'Foto + Video'],
    threePillars: {
      sensorQuality:
        "Yengil APS-C (1.5x Crop) sensori va 20 ta tayyor Film Simulation rang filtrlari montajisiz ham kino sifatli rasm chiqaradi.",
      videoCapability:
        "Yon tomonga aylanadigan ekran, 4K 60fps va alohida 'Product Priority' fokus rejimi bir o'zi syomka qiladigan blogerlar uchun qulay.",
      idealUser:
        "YouTube, Instagram Reels va sayohat uchun eng yengil, qulay va batareyasi uzoq yetadigan kamera.",
    },
    image: '/src/assets/images/product_fujifilm_xs20_1797090000387.jpg',
    schematicType: 'mirrorless',
    kitWithIds: ['dji-rs4-mic-bundle', 'prime-50-sd-battery-kit'],
    tag: 'Vlogerlar tanlovi',
  },
  {
    id: 'nikon-z6iii-used',
    name: 'Nikon Z6 III (Body)',
    brand: 'Nikon',
    category: 'Kameralar',
    priceUSD: 1980,
    priceUZS: 25150000,
    condition: 'B/U (Kam probeg)',
    shutterCount: '3 800 kadr',
    warranty: '1 yillik rasmiy kafolat',
    sensorOrType: '24.5 MP Partially Stacked Full Frame',
    videoSpec: '6K 60fps N-RAW · 4K 120fps',
    autofocusSpec: '3D Tracking EXPEED 7 avtofokus',
    stabilizationSpec: '8.0 stop VR IBIS',
    idealFor: "Kinematografik sekinlashtirilgan video va studiya fotosessiyasi",
    purposes: ['Studiya foto', "To'y va tadbirlar", 'YouTube / Reels'],
    directions: ['Video', 'Foto + Video'],
    threePillars: {
      sensorQuality:
        "Tezkor Partially Stacked Full Frame sensori harakatlanayotgan obyektlarni buzilishsiz (rolling shutter'siz) muhrlaydi. Probegi bor-yo'g'i 3 800 kadr!",
      videoCapability:
        "To'g'ridan-to'g'ri xotira kartasiga 6K RAW va 4K 120fps (sekinlashtirilgan) video yozish imkoniyati.",
      idealUser:
        "Katta byudjet sarflamasdan flagman darajasidagi video va tezkor fokus xohlovchi mutaxassislar uchun.",
    },
    image: null,
    schematicType: 'mirrorless',
    kitWithIds: ['dji-rs4-mic-bundle', 'godox-sl150w-iii', 'prime-50-sd-battery-kit'],
    tag: 'B/U · Ideal holat',
  },
  {
    id: 'sony-fe-85-gm',
    name: 'Sony FE 85mm f/1.4 GM Portret Obyektivi',
    brand: 'Sony',
    category: 'Obyektivlar',
    priceUSD: 1380,
    priceUZS: 17520000,
    condition: 'B/U (Kam probeg)',
    shutterCount: 'Optika toza, tirnalishsiz',
    warranty: '1 yillik rasmiy kafolat',
    sensorOrType: 'Full Frame E-Mount Fix Obyektiv',
    videoSpec: 'Silliq diafragma halqasi · Kinosifat boke',
    autofocusSpec: 'Sony Eye AF bilan to‘liq mos',
    stabilizationSpec: 'Kamera IBIS bilan ishlaydi',
    idealFor: "Studiya portretlari, kelin-kuyov fotosessiyasi va chuqur orqa fon xiralashishi",
    purposes: ["To'y va tadbirlar", 'Studiya foto'],
    directions: ['Foto', 'Foto + Video'],
    threePillars: {
      sensorQuality:
        "f/1.4 keng diafragma orqa fonni yumshoq xiralashtiradi (boke) va kam yorug'likda ham yorqin surat oladi.",
      videoCapability:
        'Mexanik silliq diafragma boshqaruvi intervyu va badiiy kadrlarda fokusni mayin o‘tkazadi.',
      idealUser:
        "Portret, fashion va to'y fotograflari uchun eng yuqori darajadagi G Master optikasi.",
    },
    image: '/src/assets/images/product_canon_r6ii_1797090001880.jpg',
    schematicType: 'lens',
    kitWithIds: ['sony-a7iv-kit', 'prime-50-sd-battery-kit', 'godox-sl150w-iii'],
    tag: 'B/U · Kafolatli',
  },
  {
    id: 'dji-rs4-mic-bundle',
    name: 'DJI RS 4 Stabilizator + Simsiz Mikrofon To‘plami',
    brand: 'DJI',
    category: 'Dron va Stabilizator',
    priceUSD: 760,
    priceUZS: 9650000,
    condition: 'Yangi (Korobka)',
    warranty: '1 yillik rasmiy kafolat',
    sensorOrType: '3 kg yuk ko‘taruvchi 3-o‘qli Gimbal + 2 kanalli mikrofon',
    videoSpec: 'Vertikal (Reels) va gorizontal tezkor almashtirish',
    autofocusSpec: 'Bluetooth shatterni boshqarish',
    stabilizationSpec: '4-avlod RS tebranishga qarshi algoritm',
    idealFor: "Yurib video olish, to'y kliplari, intervyu va Reels syomka",
    purposes: ["To'y va tadbirlar", 'YouTube / Reels', 'Sayohat'],
    directions: ['Video', 'Foto + Video'],
    threePillars: {
      sensorQuality:
        "3 kg gacha bo'lgan Full Frame kamera va katta obyektivlarni ham muvozanatda bemalol ushlaydi.",
      videoCapability:
        "Qo'shimcha qismlarsiz kamerani vertikal (9:16 Reels) holatga 10 soniyada o'tkazish + toza simsiz ovoz yozish.",
      idealUser:
        "To'y videograflari va dinamik Reels/YouTube video oluvchi barcha operatorlar uchun zarur to'plam.",
    },
    image: '/src/assets/images/product_dji_rs4_mic_1797090000648.jpg',
    schematicType: 'gimbal',
    kitWithIds: ['sony-a7iv-kit', 'fujifilm-xs20-vlog', 'prime-50-sd-battery-kit'],
    tag: 'Komplekt',
  },
  {
    id: 'prime-50-sd-battery-kit',
    name: '50mm f/1.8 Fix + SD UHS-II 128GB + Batareya To‘plami',
    brand: 'SanDisk / Sony',
    category: 'Komplektatsiya',
    priceUSD: 340,
    priceUZS: 4320000,
    condition: 'Yangi (Korobka)',
    warranty: '1 yillik rasmiy kafolat',
    sensorOrType: '50mm f/1.8 Fix + 300 MB/s UHS-II karta + NP-FZ100',
    videoSpec: '4K 60fps / 120fps uzilishsiz yozish tezligi (V90/V60)',
    autofocusSpec: 'Tezkor STM/Linear motor',
    stabilizationSpec: 'Yorug‘lik kuchi f/1.8 tufayli tez vyderjka',
    idealFor: "Yangi kamera oluvchilar uchun tayyor boshlang'ich komplektatsiya",
    purposes: ["Boshlang'ich", 'YouTube / Reels', 'Sayohat', "To'y va tadbirlar"],
    directions: ['Foto + Video', 'Foto', 'Video'],
    threePillars: {
      sensorQuality:
        "50mm f/1.8 obyektiv inson ko'ziga eng tabiiy ko'rinadigan portret va kundalik kadrlarni yaratadi.",
      videoCapability:
        "300 MB/s tezlikdagi UHS-II SD karta 4K 10-bit videolarda qotib qolmasdan yozishni kafolatlaydi.",
      idealUser:
        "Har bir yangi kamera egasi uchun bo'lishi shart bo'lgan 3 ta asosiy qo'shimcha bir joyda.",
    },
    image: '/src/assets/images/product_lens_kit_sd_1797090000040.jpg',
    schematicType: 'kit',
    kitWithIds: ['sony-a7iv-kit', 'fujifilm-xs20-vlog', 'dji-rs4-mic-bundle'],
    tag: 'Foydali to‘plam',
  },
  {
    id: 'godox-sl150w-iii',
    name: 'Godox SL150W III Studiya Chirog‘i + Shtativ va Softbox',
    brand: 'Godox',
    category: 'Chiroq va Audio',
    priceUSD: 410,
    priceUZS: 5210000,
    condition: 'Yangi (Korobka)',
    warranty: '1 yillik rasmiy kafolat',
    sensorOrType: '150W COB LED (5600K) · CRI 96+ / TLCI 97+',
    videoSpec: 'Shovqinsiz (Silent) rejim — mikrofonga xalaqit bermaydi',
    autofocusSpec: 'Doimiy yorug‘lik bilan kamera avtofokusini kuchaytiradi',
    stabilizationSpec: 'Kuchli alyuminiy 2.8m shtativ to‘plamda',
    idealFor: 'YouTube studiya, intervyu, mahsulot va portret syomkasi',
    purposes: ['Studiya foto', 'YouTube / Reels', "Boshlang'ich"],
    directions: ['Video', 'Foto + Video', 'Foto'],
    threePillars: {
      sensorQuality:
        "CRI 96+ rang aniqligi teri va mahsulot ranglarini tabiiy uzatadi, kamera ISO'sini pasaytirib shovqinni yo'qotadi.",
      videoCapability:
        "Ventilyatorni o'chirish (Silent) rejimi podkast va YouTube yozuvlarida mutlaq sukunat beradi.",
      idealUser:
        "Uy studiyasi, podkast, Reels va tijorat foto-video studiya ochayotganlar uchun tayyor yechim.",
    },
    image: null,
    schematicType: 'light',
    kitWithIds: ['sony-a7iv-kit', 'canon-r6-ii-body', 'dji-rs4-mic-bundle'],
    tag: 'Studiya to‘plami',
  },
];

export function formatUSD(amount: number): string {
  return `$${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')}`;
}

export function formatUZS(amount: number): string {
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} so'm`;
}
