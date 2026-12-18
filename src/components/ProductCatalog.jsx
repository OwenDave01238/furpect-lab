import { Eye, Sparkles, Tag } from 'lucide-react';

const CATEGORIES = ['All', 'Shirts', 'Dresses', 'Personalized'];

export default function ProductCatalog({
  products,
  selectedCategory,
  onSelectCategory,
  onSelectProduct,
}) {
  const filtered =
    selectedCategory === 'All'
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <section id="catalog" className="mx-auto max-w-6xl px-4 pb-14 sm:px-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#3E322B] sm:text-3xl">
            Paw-drobe Collection
          </h2>
          <p className="text-sm text-[#6E5D53]">
            Tap any outfit to check breed sizing, add to bag, or request a custom order.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                  active
                    ? 'bg-[#3E322B] text-[#FDF8F3] shadow-xs'
                    : 'border border-[#E2D5C8] bg-white text-[#3E322B] hover:bg-[#F5EBE0]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => {
          const isSoldOut = product.stockStatus === 'Sold Out';
          const isPersonalized = product.type === 'Personalized';

          return (
            <article
              key={product.id}
              className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#EADFD5] bg-white p-4 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div>
                <div
                  className={`relative flex h-44 items-center justify-center rounded-2xl ${
                    product.accentBg || 'bg-[#F5EBE0]'
                  }`}
                >
                  <span className="text-6xl" role="img" aria-label={product.title}>
                    {product.emoji || '🐾'}
                  </span>

                  <span
                    className={`absolute top-3 left-3 inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-extrabold shadow-xs ${
                      isPersonalized
                        ? 'bg-[#FCE8DC] text-[#8F4722]'
                        : 'bg-[#E7EFE3] text-[#3E5338]'
                    }`}
                  >
                    {isPersonalized ? (
                      <Sparkles className="h-3 w-3" />
                    ) : (
                      <Tag className="h-3 w-3" />
                    )}
                    {product.type}
                  </span>

                  {isSoldOut && (
                    <span className="absolute top-3 right-3 rounded-full bg-[#3E322B] px-3 py-1 text-[11px] font-extrabold text-white">
                      Sold Out
                    </span>
                  )}
                </div>

                <div className="mt-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-[#3E322B]">
                      {product.title}
                    </h3>
                    <span className="shrink-0 text-base font-extrabold text-[#3E322B]">
                      ₱{product.price}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-[#6E5D53]">
                    {product.category} • {product.color}
                  </p>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#6E5D53]">
                    {product.description}
                  </p>
                </div>
              </div>

              <button
                type="button"
                disabled={isSoldOut}
                onClick={() => onSelectProduct(product)}
                className={`mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-bold transition ${
                  isSoldOut
                    ? 'cursor-not-allowed bg-[#EAE2DA] text-[#8D7D72]'
                    : 'bg-[#F5EBE0] text-[#3E322B] hover:bg-[#F3D5C0]'
                }`}
              >
                <Eye className="h-4 w-4" />
                {isSoldOut ? 'Currently Sold Out' : 'View / Order'}
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
