import { ShoppingBag } from 'lucide-react';

interface HeaderProps {
  storeName: string;
  cartCount: number;
  onOpenCart: () => void;
}

export function Header({ storeName, cartCount, onOpenCart }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#F7F8FA]/95 backdrop-blur-sm border-b border-[#E2E5E9]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="text-xl font-bold tracking-tight text-[#14171A] whitespace-nowrap shrink-0"
        >
          {storeName}
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A5056]">
          <a
            href="#konsultant"
            className="hover:text-[#14171A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Mutaxassis
          </a>
          <a
            href="#katalog"
            className="hover:text-[#14171A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Texnika katalogi
          </a>
          <a
            href="#atamalar"
            className="hover:text-[#14171A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Texnik qo&apos;llanma
          </a>
          <a
            href="#dokon"
            className="hover:text-[#14171A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Do&apos;kon haqida
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#1E3A8A] hover:bg-[#172D6B] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="tabular-nums">Savat ({cartCount})</span>
          </button>
        </div>
      </div>
    </header>
  );
}
