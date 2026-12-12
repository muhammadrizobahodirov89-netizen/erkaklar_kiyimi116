const TECHNICAL_TERMS = [
  {
    term: 'Full Frame vs APS-C (Crop)',
    summary: 'Sensor o‘lchami va yorug‘lik sezgirligi',
    plainUzbek:
      "Full Frame — katta matricha (36×24 mm), qorong'uda kam shovqin beradi va fonni kuchli xiralashtiradi. APS-C (Crop 1.5x) esa ixchamroq, arzonroq va sayohat hamda bloging uchun juda qulay.",
  },
  {
    term: 'FPS (Kadr/soniya)',
    summary: '4K 30fps / 60fps / 120fps nimani anglatadi?',
    plainUzbek:
      "24–30 fps oddiy suhbat va kino ko'rinishi uchun yetarli. 60 fps va 120 fps esa harakatni silliq yozish hamda montajda videoni chiroyli sekinlashtirish (Slow-Mo) uchun kerak.",
  },
  {
    term: 'Diafragma (f/1.4 · f/2.8 · f/4)',
    summary: 'Yorug‘lik kuchi va orqa fon xiralashishi',
    plainUzbek:
      "Son qanchalik kichik bo'lsa (masalan f/1.4 yoki f/1.8), obyektiv shunchalik ko'p yorug'lik yutadi va orqa fonni (boke) chiroyli xiralashtiradi.",
  },
  {
    term: 'Stabilizatsiya (IBIS / Gimbal)',
    summary: 'Qo‘ldan tebranishsiz syomka',
    plainUzbek:
      "IBIS — kamera ichidagi silkinishga qarshi tizim (foto va statik kadrlar uchun). Yurib dinamik video olishda esa DJI RS 4 kabi 3-o'qli elektron stabilizator (gimbal) ishlatiladi.",
  },
];

const STORE_GUARANTEES = [
  {
    title: '1 yillik rasmiy kafolat',
    tag: 'Yangi va tekshirilgan B/U',
    detail:
      "Har bir yangi va kam probegli B/U texnika savdodan oldin matritsa, zatvor (probeg) va avtofokus tekshiruvidan o'tadi.",
  },
  {
    title: 'Trade-In (Almashtirish)',
    tag: 'Qulay yangilash',
    detail:
      "Eski fotoapparat yoki obyektivingizni bozor narxida baholab, yangi model uchun boshlang'ich to'lov sifatida qabul qilamiz.",
  },
  {
    title: "Muddatli to'lov va Perechisleniye",
    tag: 'Jismoniy va yuridik shaxslar',
    detail:
      "Naqd, Click, Payme, Uzum Nasiya hamda korxona-tashkilotlar uchun bank o'tkazmasi (Perechisleniye) orqali rasmiy hujjatlar bilan sotamiz.",
  },
];

export function SizeGuideSection() {
  return (
    <section id="atamalar" className="py-14 lg:py-16 border-b border-[#E2E5E9] bg-[#F7F8FA]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[#4A5056] mb-1.5">
              Oddiy tilda tushuntirish
            </p>
            <h2 className="text-3xl font-bold text-[#14171A] mb-6">
              Texnik atamalar qo&apos;llanmasi
            </h2>

            <div className="bg-white border border-[#E2E5E9] rounded-xl divide-y divide-[#E2E5E9]">
              {TECHNICAL_TERMS.map((item) => (
                <div key={item.term} className="p-4 sm:p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                    <h3 className="font-mono-tech text-sm font-semibold text-[#1E3A8A]">
                      {item.term}
                    </h3>
                    <span className="text-xs text-[#4A5056]">{item.summary}</span>
                  </div>
                  <p className="text-xs sm:text-[13px] text-[#4A5056] leading-relaxed">
                    {item.plainUzbek}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#4A5056] mb-1.5">Do&apos;kon kafolati</p>
            <h2 className="text-3xl font-bold text-[#14171A] mb-6">
              Xizmatlar va to&apos;lov shartlari
            </h2>

            <div className="bg-white border border-[#E2E5E9] rounded-xl divide-y divide-[#E2E5E9]">
              {STORE_GUARANTEES.map((g) => (
                <div key={g.title} className="p-4 sm:p-5">
                  <div className="text-xs text-[#4A5056] mb-0.5">{g.tag}</div>
                  <div className="text-sm font-semibold text-[#14171A] mb-1">{g.title}</div>
                  <p className="text-xs text-[#4A5056] leading-relaxed">{g.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
