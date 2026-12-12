import { FitStyle, Product, SizeRecommendation, StoreInfo } from '../types';

export const DEFAULT_STORE_INFO: StoreInfo = {
  name: 'Sarbon Menswear',
  address: "Toshkent sh., Amir Temur shoh ko'chasi, 48 (Mo'ljal: Minor metro)",
  hours: 'Har kuni 10:00 dan 22:00 gacha',
  delivery: 'Toshkent ichida 2 soatda (bepul 1 mln so‘mdan yuqori), viloyatlarga 1-2 kunda',
  payment: 'Naqd, Click, Payme, Uzum Nasiya',
  contact: '+998 90 123 45 67 · @sarbon_menswear',
};

export const HERO_IMAGE_PATH = '/src/assets/images/hero_menswear_atelier_1797089588454.jpg';

export const STORE_CATALOG: Product[] = [
  {
    id: 'merino-navy-suit',
    name: 'Milano To‘q Ko‘k Merinos Kostyum',
    category: 'Kostyum va Pijak',
    priceUZS: 3450000,
    fabric: '100% Italiya merinos juni (Super 120s)',
    fit: 'Slim fit',
    occasions: ['Ofis', "To'y/Bazm"],
    seasons: ['Barcha fasllar', 'Kuz-Qish'],
    sizes: ['46 (S)', '48 (M)', '50 (L)', '52 (XL)', '54 (XXL)'],
    color: "To'q ko'k",
    swatchHex: '#1B365D',
    image: '/src/assets/images/product_navy_suit_1797089588400.jpg',
    garmentSilhouette: 'suit',
    description:
      "Nafas oluvchi tabiiy merinos junidan tikilgan ikki tugmali klassik to'plam. Yelka chizig'i tartibli va uzoq kun davomida g'ijimlanmaydi.",
    stylingNote: "Oq zig'ir-paxta ko'ylak va to'q jigarrang lofer bilan ofis hamda tantanalar uchun benuqson uyg'unlik.",
    pairWithIds: ['ivory-linen-shirt', 'espresso-penny-loafers', 'espresso-belt-watch'],
    stockTag: 'Yangi kolleksiya',
  },
  {
    id: 'ivory-linen-shirt',
    name: "Fil Suyagi Rangli Paxta-Zig'ir Ko'ylak",
    category: "Ko'ylak",
    priceUZS: 590000,
    fabric: "70% Misr paxtasi · 30% Zig'ir",
    fit: 'Classic',
    occasions: ['Ofis', 'Kundalik', "To'y/Bazm"],
    seasons: ['Bahor-Yoz', 'Barcha fasllar'],
    sizes: ['46 (S)', '48 (M)', '50 (L)', '52 (XL)', '54 (XXL)'],
    color: 'Fil suyagi',
    swatchHex: '#EDE9E0',
    image: '/src/assets/images/product_linen_shirt_1797089588942.jpg',
    garmentSilhouette: 'shirt',
    description:
      "Tabiiy paxta va zig'ir tolalari aralashmasidan tikilgan yoqasi tugmali ko'ylak. Issiq havoda terini salqin tutadi va badan shaklini chiroyli ko'rsatadi.",
    stylingNote: "Kostyum ichidan ham, qum rangli chino shim bilan yengini shimarib kiyishga ham mos.",
    pairWithIds: ['stone-charcoal-chinos', 'merino-navy-suit', 'espresso-penny-loafers'],
    stockTag: 'Mavsum xiti',
  },
  {
    id: 'stone-charcoal-chinos',
    name: 'Grafit va Qum Rangli Chino Shim',
    category: 'Shim',
    priceUZS: 680000,
    fabric: '98% Yuqori navli paxta · 2% Elastan',
    fit: 'Slim fit',
    occasions: ['Ofis', 'Kundalik'],
    seasons: ['Bahor-Yoz', 'Kuz-Qish', 'Barcha fasllar'],
    sizes: ['46 (S)', '48 (M)', '50 (L)', '52 (XL)', '54 (XXL)'],
    color: 'Grafit / Qum rang',
    swatchHex: '#4A4D50',
    image: '/src/assets/images/product_chinos_trousers_1797089589329.jpg',
    garmentSilhouette: 'trousers',
    description:
      "Ikki foiz elastan qo'shilgan zich paxta matosi harakatda erkinlik beradi, tizza qismida cho'zilib ketmaydi.",
    stylingNote: "Smart-casual obrazlar uchun ko'ylak yoki trikotaj polo bilan ajoyib moslashadi.",
    pairWithIds: ['ivory-linen-shirt', 'espresso-penny-loafers', 'espresso-belt-watch'],
  },
  {
    id: 'espresso-penny-loafers',
    name: 'Espresso Charm Penny Loferlar',
    category: 'Poyabzal',
    priceUZS: 1450000,
    fabric: '100% Tabiiy buzoq charmi (Goodyear tikish)',
    fit: 'Classic',
    occasions: ['Ofis', 'Kundalik', "To'y/Bazm"],
    seasons: ['Bahor-Yoz', 'Kuz-Qish', 'Barcha fasllar'],
    sizes: ['40', '41', '42', '43', '44'],
    color: "To'q jigarrang (Espresso)",
    swatchHex: '#3E2B23',
    image: '/src/assets/images/product_leather_loafers_1797089589068.jpg',
    garmentSilhouette: 'shoes',
    description:
      "Qo'lda sayqallangan tabiiy charm va nafas oluvchi charm taglik. Kun bo'yi oyoqni charchatmaydi.",
    stylingNote: "To'q ko'k kostyum hamda qum rangli chino shimlar bilan eng universal juftlik.",
    pairWithIds: ['espresso-belt-watch', 'merino-navy-suit', 'stone-charcoal-chinos'],
  },
  {
    id: 'espresso-belt-watch',
    name: 'Charm Kamar va Minimalist Soat To‘plami',
    category: 'Aksessuar',
    priceUZS: 920000,
    fabric: "Tabiiy donador charm · Po'lat korpusli soat",
    fit: 'Classic',
    occasions: ['Ofis', 'Kundalik', "To'y/Bazm"],
    seasons: ['Barcha fasllar'],
    sizes: ['105 sm (S-M)', '115 sm (L-XL)', '125 sm (XXL)'],
    color: 'Espresso / Kumush',
    swatchHex: '#2C241E',
    image: '/src/assets/images/product_leather_accessories_1797089589535.jpg',
    garmentSilhouette: 'accessories',
    description:
      "Poyabzal rangiga mos to'q jigarrang charm kamar va har qanday klassik hamda kundalik obrazni yakunlovchi kumush siferblatli soat.",
    stylingNote: "Kamar rangi poyabzal rangi bilan bir xil bo'lishi obrazni darhol tartibli va qimmat ko'rsatadi.",
    pairWithIds: ['espresso-penny-loafers', 'merino-navy-suit', 'ivory-linen-shirt'],
  },
  {
    id: 'oxford-sky-shirt',
    name: "Osmon Ko'k Oksford Ko'ylak",
    category: "Ko'ylak",
    priceUZS: 540000,
    fabric: '100% Organik taroqli paxta (Oxford)',
    fit: 'Slim fit',
    occasions: ['Ofis', 'Kundalik'],
    seasons: ['Barcha fasllar'],
    sizes: ['46 (S)', '48 (M)', '50 (L)', '52 (XL)', '54 (XXL)'],
    color: "Och ko'k",
    swatchHex: '#7A99B8',
    image: null,
    garmentSilhouette: 'shirt',
    description:
      "Zich to'qilgan oksford paxtasidan tikilgan ko'ylak. Yuvilgandan keyin shaklini saqlaydi va dazmollash oson.",
    stylingNote: "Grafit chino shim va jigarrang kamar bilan ofis kundaligi uchun mukammal.",
    pairWithIds: ['stone-charcoal-chinos', 'espresso-belt-watch', 'merino-navy-suit'],
  },
  {
    id: 'cashmere-knit-polo',
    name: 'Kuzgi Merinos-Kaşmir Trikotaj Polo',
    category: "Ko'ylak",
    priceUZS: 780000,
    fabric: '85% Merinos juni · 15% Kaşmir',
    fit: 'Oversize',
    occasions: ['Kundalik', 'Ofis', 'Sport'],
    seasons: ['Kuz-Qish'],
    sizes: ['46 (S)', '48 (M)', '50 (L)', '52 (XL)', '54 (XXL)'],
    color: 'Kulrang Antratsit',
    swatchHex: '#343A40',
    image: null,
    garmentSilhouette: 'knitwear',
    description:
      "Yumshoq kaşmir qo'shilgan zamonaviy erkin (Oversize) bichimdagi trikotaj polo. Pijak ostidan ham, alohida ham kiyish mumkin.",
    stylingNote: "Qum rangli shim va loferlar bilan kuzgi shahar uslubini yaratadi.",
    pairWithIds: ['stone-charcoal-chinos', 'espresso-penny-loafers', 'camel-wool-coat'],
  },
  {
    id: 'camel-wool-coat',
    name: 'Klassik Tuya Juni Kuz-Qish Paltosi',
    category: 'Kostyum va Pijak',
    priceUZS: 2950000,
    fabric: '80% Tabiiy jun · 20% Kaşmir astar bilan',
    fit: 'Classic',
    occasions: ['Ofis', "To'y/Bazm", 'Kundalik'],
    seasons: ['Kuz-Qish'],
    sizes: ['46 (S)', '48 (M)', '50 (L)', '52 (XL)', '54 (XXL)'],
    color: 'To‘q kulrang Slate',
    swatchHex: '#252B31',
    image: null,
    garmentSilhouette: 'coat',
    description:
      "Sovuq havoda issiq tutuvchi, kostyum ustidan bemalol kiyiladigan to'g'ri bichimli palto.",
    stylingNote: "To'q ko'k kostyum yoki antratsit polo ustidan kiyilganda salobatli ko'rinish beradi.",
    pairWithIds: ['cashmere-knit-polo', 'merino-navy-suit', 'espresso-penny-loafers'],
  },
];

export function formatUZS(amount: number): string {
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} so'm`;
}

export function calculateMensSize(
  heightCm: number,
  weightKg: number,
  fit: FitStyle = 'Classic'
): SizeRecommendation {
  // Tailored menswear sizing matrix combining height & weight with fit preference
  const score = weightKg * 0.72 + (heightCm - 150) * 0.38;
  const fitOffset = fit === 'Oversize' ? 3 : fit === 'Slim fit' ? -1.5 : 0;
  const adjusted = score + fitOffset;

  if (adjusted < 61) {
    return {
      intl: 'S',
      numeric: 46,
      label: '46 (S)',
      chestCm: '90–94 sm',
      waistCm: '76–80 sm',
      note: "Ixcham va yelkaga aniq o'tiradigan bichim.",
    };
  }
  if (adjusted < 70) {
    return {
      intl: 'M',
      numeric: 48,
      label: '48 (M)',
      chestCm: '95–99 sm',
      waistCm: '81–85 sm',
      note: "Ko'pchilik erkaklar qomatiga eng muvozanatli tushadigan o'lcham.",
    };
  }
  if (adjusted < 80) {
    return {
      intl: 'L',
      numeric: 50,
      label: '50 (L)',
      chestCm: '100–104 sm',
      waistCm: '86–90 sm',
      note: "Yelka va ko'krak qismida qulay harakat erkinligini ta'minlaydi.",
    };
  }
  if (adjusted < 90) {
    return {
      intl: 'XL',
      numeric: 52,
      label: '52 (XL)',
      chestCm: '105–109 sm',
      waistCm: '91–96 sm',
      note: "Keng yelkalar va baland bo'y uchun kengaytirilgan qulay proporsiya.",
    };
  }
  return {
    intl: 'XXL',
    numeric: 54,
    label: '54 (XXL)',
    chestCm: '110–116 sm',
    waistCm: '97–104 sm',
    note: "To'liq qomat uchun erkin va nafas oluvchi kesim.",
  };
}
