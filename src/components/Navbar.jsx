import { ShoppingBag, Ruler, ShieldCheck, PawPrint } from 'lucide-react';

export default function Navbar({
  cartCount,
  onOpenCart,
  onOpenSizing,
  view,
  onNavigate,
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#EADFD5] bg-[#FDF8F3]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={() => onNavigate('store')}
          className="flex items-center gap-2.5 text-left focus:outline-none"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F3D5C0] text-[#3E322B] shadow-sm">
            <PawPrint className="h-5 w-5" />
          </span>
          <div>
            <span className="font-display block text-lg font-bold leading-tight text-[#3E322B]">
              Furpect Lab
            </span>
            <span className="block text-[11px] font-semibold tracking-wide text-[#6E5D53]">
              Small Dog Wear PH
            </span>
          </div>
        </button>

        <nav className="flex items-center gap-2 sm:gap-3">
          {view === 'store' ? (
            <>
              <button
                type="button"
                onClick={onOpenSizing}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#E2D5C8] bg-white px-3.5 py-2 text-xs font-bold text-[#3E322B] transition hover:bg-[#F5EBE0] sm:text-sm"
              >
                <Ruler className="h-4 w-4 text-[#6D8764]" />
                <span className="hidden xs:inline">Size Guide</span>
                <span className="xs:hidden">Sizes</span>
              </button>

              <button
                type="button"
                onClick={onOpenCart}
                className="relative inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#3E322B] px-4 py-2 text-xs font-bold text-[#FDF8F3] shadow-sm transition hover:bg-[#54443B] sm:text-sm"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Bag</span>
                {cartCount > 0 && (
                  <span className="ml-0.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#F3D5C0] px-1.5 text-[11px] font-extrabold text-[#3E322B]">
                    {cartCount}
                  </span>
                )}
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('store')}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#E2D5C8] bg-white px-4 py-2 text-xs font-bold text-[#3E322B] transition hover:bg-[#F5EBE0] sm:text-sm"
            >
              Back to Storefront
            </button>
          )}

          <button
            type="button"
            onClick={() => onNavigate(view === 'admin' ? 'store' : 'admin')}
            title="Admin Dashboard"
            className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-full px-3 py-2 text-xs font-bold transition sm:text-sm ${
              view === 'admin'
                ? 'bg-[#6D8764] text-white'
                : 'border border-[#E2D5C8] bg-[#F5EBE0] text-[#3E322B] hover:bg-[#EADFD5]'
            }`}
          >
            <ShieldCheck className="h-4 w-4" />
            <span className="hidden sm:inline">Admin</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
