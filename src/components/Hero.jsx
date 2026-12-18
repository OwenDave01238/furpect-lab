import { Sparkles, ShoppingBag, Ruler } from 'lucide-react';

export default function Hero({ onShopReady, onShopPersonalized, onOpenSizing }) {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-6 pb-8 sm:px-6 sm:pt-10">
      <div className="relative overflow-hidden rounded-3xl border border-[#EADFD5] bg-gradient-to-br from-[#F5EBE0] via-[#FDF8F3] to-[#FCE8DC] p-6 shadow-sm sm:p-10">
        <div className="grid items-center gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-bold text-[#6D8764] shadow-xs">
              <Sparkles className="h-3.5 w-3.5" />
              Made for Toy & Small Breeds (XS – L)
            </span>

            <h1 className="font-display mt-4 text-3xl font-bold leading-tight text-[#3E322B] sm:text-5xl">
              Cute, cozy &amp; affordable outfits for your little fur baby.
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#6E5D53] sm:text-base">
              Soft everyday shirts, twirly dresses, and custom-embroidered pet wear
              tailored for Chihuahuas, Shih Tzus, Pomeranians, Toy Poodles, and more.
              Starting at <span className="font-bold text-[#3E322B]">₱229</span>!
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={onShopReady}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-[#3E322B] px-6 py-3 text-sm font-bold text-[#FDF8F3] shadow-sm transition hover:bg-[#54443B]"
              >
                <ShoppingBag className="h-4 w-4" />
                Shop Ready-to-Ship
              </button>

              <button
                type="button"
                onClick={onShopPersonalized}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border-2 border-[#E4B596] bg-white px-6 py-3 text-sm font-bold text-[#3E322B] transition hover:bg-[#FCE8DC]"
              >
                <Sparkles className="h-4 w-4 text-[#C27852]" />
                Order Personalized
              </button>

              <button
                type="button"
                onClick={onOpenSizing}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-[#E7EFE3] px-5 py-3 text-sm font-bold text-[#3E5338] transition hover:bg-[#D6E4CF]"
              >
                <Ruler className="h-4 w-4" />
                Breed Size Guide
              </button>
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-white/85 p-4 text-center shadow-xs">
                <div className="text-4xl">🐶</div>
                <p className="mt-2 text-xs font-bold text-[#3E322B]">Bulacan In-House</p>
                <p className="text-[11px] text-[#6E5D53]">COD w/ Downpayment</p>
              </div>
              <div className="rounded-2xl bg-white/85 p-4 text-center shadow-xs">
                <div className="text-4xl">🛵</div>
                <p className="mt-2 text-xs font-bold text-[#3E322B]">Metro Manila &amp; Nearby</p>
                <p className="text-[11px] text-[#6E5D53]">Fast Lalamove Booking</p>
              </div>
              <div className="col-span-2 rounded-2xl bg-[#C8D6C0]/45 p-4 text-center">
                <p className="text-xs font-bold text-[#3E322B]">
                  ✨ Personalized Name Embroidery Available
                </p>
                <p className="mt-0.5 text-[11px] text-[#584A42]">
                  Message us first on Messenger/IG to confirm custom font &amp; colors!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
