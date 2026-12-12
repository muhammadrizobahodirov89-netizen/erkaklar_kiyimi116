const SIZE_ROWS = [
  { intl: 'S', num: '46', height: '165–173 sm', weight: '58–66 kg', chest: '90–94 sm', waist: '76–80 sm' },
  { intl: 'M', num: '48', height: '172–179 sm', weight: '67–76 kg', chest: '95–99 sm', waist: '81–85 sm' },
  { intl: 'L', num: '50', height: '177–185 sm', weight: '77–86 kg', chest: '100–104 sm', waist: '86–90 sm' },
  { intl: 'XL', num: '52', height: '182–190 sm', weight: '87–96 kg', chest: '105–109 sm', waist: '91–96 sm' },
  { intl: 'XXL', num: '54', height: '186–198 sm', weight: '97–112 kg', chest: '110–116 sm', waist: '97–104 sm' },
];

const FABRIC_CARDS = [
  {
    name: 'Italiya Merinos Juni',
    tag: 'Kostyum va Paltolar',
    detail:
      "Issiqda ham, salqinda ham tana haroratini me'yorda ushlaydi, yengil va g'ijimlanishga chidamli.",
  },
  {
    name: "Misr Paxtasi va Zig'ir",
    tag: "Ko'ylak va Chinolar",
    detail:
      "Tabiiy havo aylanishini ta'minlaydi, terini bezovta qilmaydi va kun bo'yi ozoda ko'rinishni saqlaydi.",
  },
  {
    name: 'Tabiiy Buzoq Charmi',
    tag: 'Poyabzal va Kamarlar',
    detail:
      "Oyoq shakliga moslashadi, Goodyear tikishi uzoq xizmat muddatini va mustahkamlikni kafolatlaydi.",
  },
];

export function SizeGuideSection() {
  return (
    <section id="olchamlar" className="py-14 lg:py-16 border-b border-[#E2E5E9] bg-[#F8F9FA]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[#4A5056] mb-1.5">
              Aniq o&apos;lchovlar jadvali
            </p>
            <h2 className="font-display text-3xl font-semibold text-[#14171A] mb-6">
              Erkaklar o&apos;lcham jadvali
            </h2>

            <div className="bg-white border border-[#E2E5E9] rounded-xl overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#E2E5E9] text-xs font-semibold text-[#4A5056] bg-[#F8F9FA]">
                    <th className="py-3 px-4">O&apos;lcham</th>
                    <th className="py-3 px-4">Bo&apos;y (sm)</th>
                    <th className="py-3 px-4">Vazn (kg)</th>
                    <th className="py-3 px-4">Ko&apos;krak</th>
                    <th className="py-3 px-4">Bel</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E5E9] tabular-nums">
                  {SIZE_ROWS.map((row) => (
                    <tr key={row.num} className="hover:bg-[#F8F9FA]/70">
                      <td className="py-3 px-4 font-semibold text-[#1B365D]">
                        {row.num} ({row.intl})
                      </td>
                      <td className="py-3 px-4 text-[#14171A]">{row.height}</td>
                      <td className="py-3 px-4 text-[#14171A]">{row.weight}</td>
                      <td className="py-3 px-4 text-[#4A5056]">{row.chest}</td>
                      <td className="py-3 px-4 text-[#4A5056]">{row.waist}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#4A5056] mb-1.5">Sifat kafolati</p>
            <h2 className="font-display text-3xl font-semibold text-[#14171A] mb-6">
              Matolar va tikilish uslubi
            </h2>

            <div className="bg-white border border-[#E2E5E9] rounded-xl divide-y divide-[#E2E5E9]">
              {FABRIC_CARDS.map((fab) => (
                <div key={fab.name} className="p-4">
                  <div className="text-xs text-[#4A5056] mb-0.5">{fab.tag}</div>
                  <div className="text-sm font-semibold text-[#14171A] mb-1">{fab.name}</div>
                  <p className="text-xs text-[#4A5056] leading-relaxed">{fab.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
