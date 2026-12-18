import { useState } from 'react';
import {
  X,
  ShoppingBag,
  Ruler,
  MessageCircle,
  Copy,
  Check,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { BREED_RECOMMENDATIONS, BUSINESS_INFO } from '../data/storeData';

const SIZES = ['XS', 'S', 'M', 'L'];

export default function ProductOrderModal({
  product,
  onClose,
  onAddToCart,
  onOpenSizing,
  onLogPersonalizedInquiry,
}) {
  const [selectedBreed, setSelectedBreed] = useState('Shih Tzu');
  const [selectedSize, setSelectedSize] = useState('M');
  const [quantity, setQuantity] = useState(1);
  const [petName, setPetName] = useState('');
  const [customNotes, setCustomNotes] = useState('');
  const [copied, setCopied] = useState(false);
  const [inquiryLogged, setInquiryLogged] = useState(false);

  if (!product) return null;

  const isPersonalized = product.type === 'Personalized';
  const recommendedSize = BREED_RECOMMENDATIONS[selectedBreed] || 'S / M';

  const summaryText = `Hi Furpect Lab! 🐾 I'd like to order a Personalized item:\n• Item: ${product.title} (₱${product.price})\n• Dog Breed: ${selectedBreed}\n• Size: ${selectedSize}\n• Pet's Name: ${petName || '[To be confirmed]'}\n• Color/Font/Notes: ${customNotes || '[To be confirmed]'}\nPlease let me know how to confirm & pay the downpayment!`;

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleLogInquiry = () => {
    onLogPersonalizedInquiry({
      product,
      breed: selectedBreed,
      size: selectedSize,
      petName,
      customNotes,
    });
    setInquiryLogged(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-0 backdrop-blur-xs sm:items-center sm:p-4">
      <div className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-[#FDF8F3] p-5 shadow-xl sm:rounded-3xl sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-3xl ${
                product.accentBg || 'bg-[#F5EBE0]'
              }`}
            >
              {product.emoji || '🐾'}
            </div>
            <div>
              <span
                className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
                  isPersonalized
                    ? 'bg-[#FCE8DC] text-[#8F4722]'
                    : 'bg-[#E7EFE3] text-[#3E5338]'
                }`}
              >
                {product.type}
              </span>
              <h2 className="font-display mt-1 text-xl font-bold text-[#3E322B]">
                {product.title}
              </h2>
              <p className="text-base font-extrabold text-[#3E322B]">
                ₱{product.price}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#3E322B] hover:bg-[#F5EBE0]"
            aria-label="Close product modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[#6E5D53]">
          {product.description}
        </p>

        {/* Breed-based recommendation helper */}
        <div className="mt-4 rounded-2xl border border-[#EADFD5] bg-white p-3.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="modal-breed"
              className="text-xs font-bold text-[#3E322B]"
            >
              Dog Breed (for size helper)
            </label>
            <button
              type="button"
              onClick={onOpenSizing}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#6D8764] hover:underline"
            >
              <Ruler className="h-3.5 w-3.5" />
              Full Size Chart
            </button>
          </div>
          <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <select
              id="modal-breed"
              value={selectedBreed}
              onChange={(e) => setSelectedBreed(e.target.value)}
              className="min-h-[42px] rounded-xl border border-[#E2D5C8] bg-[#FDF8F3] px-3 py-2 text-sm font-bold text-[#3E322B] focus:border-[#6D8764] focus:outline-none"
            >
              {Object.keys(BREED_RECOMMENDATIONS).map((breed) => (
                <option key={breed} value={breed}>
                  {breed}
                </option>
              ))}
            </select>
            <span className="text-xs font-bold text-[#8F4722]">
              Recommended: {recommendedSize}
            </span>
          </div>
        </div>

        {/* Size selector */}
        <div className="mt-4">
          <span className="block text-xs font-bold uppercase tracking-wide text-[#6E5D53]">
            Select Size
          </span>
          <div className="mt-2 grid grid-cols-4 gap-2">
            {SIZES.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setSelectedSize(size)}
                className={`min-h-[44px] rounded-xl text-sm font-extrabold transition ${
                  selectedSize === size
                    ? 'bg-[#3E322B] text-white shadow-xs'
                    : 'border border-[#E2D5C8] bg-white text-[#3E322B] hover:bg-[#F5EBE0]'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {!isPersonalized ? (
          /* Ready-to-Ship Flow */
          <div className="mt-5 space-y-4">
            <div className="flex items-center justify-between rounded-2xl border border-[#EADFD5] bg-white px-4 py-3">
              <span className="text-sm font-bold text-[#3E322B]">Quantity</span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5EBE0] font-bold text-[#3E322B]"
                >
                  -
                </button>
                <span className="w-6 text-center text-sm font-extrabold">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5EBE0] font-bold text-[#3E322B]"
                >
                  +
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onAddToCart(product, selectedSize, selectedBreed, quantity);
                onClose();
              }}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-[#3E322B] px-6 py-3 text-sm font-bold text-[#FDF8F3] shadow-sm transition hover:bg-[#54443B]"
            >
              <ShoppingBag className="h-4 w-4" />
              Add to Bag — ₱{product.price * quantity}
            </button>
          </div>
        ) : (
          /* Personalized Orders Flow */
          <div className="mt-5 space-y-4">
            <div className="rounded-2xl border border-[#E4B596] bg-[#FCE8DC]/60 p-4">
              <div className="flex items-center gap-2 text-sm font-extrabold text-[#8F4722]">
                <Sparkles className="h-4 w-4" />
                Step-by-Step Personalized Order Notice
              </div>
              <ol className="mt-2 list-inside list-decimal space-y-1 text-xs leading-relaxed text-[#3E322B]">
                <li>
                  Fill in your pet&apos;s name &amp; preferred color/font below.
                </li>
                <li>
                  Tap <strong>Copy Order Summary &amp; Message Us</strong> to send
                  details via Messenger or Instagram DM first for confirmation.
                </li>
                <li>
                  Once we confirm your design, pay the GCash downpayment to start
                  production!
                </li>
              </ol>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-[#3E322B]">
                  Pet&apos;s Name (for embroidery/print)
                </label>
                <input
                  type="text"
                  value={petName}
                  onChange={(e) => setPetName(e.target.value)}
                  placeholder="e.g., Mochi, Coco, Bruno"
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-[#E2D5C8] bg-white px-3.5 py-2 text-sm text-[#3E322B] focus:border-[#6D8764] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#3E322B]">
                  Preferred Color, Font &amp; Special Requests
                </label>
                <textarea
                  rows={2}
                  value={customNotes}
                  onChange={(e) => setCustomNotes(e.target.value)}
                  placeholder="e.g., Pastel peach shirt, cursive white thread, small heart icon"
                  className="mt-1 w-full rounded-xl border border-[#E2D5C8] bg-white px-3.5 py-2 text-sm text-[#3E322B] focus:border-[#6D8764] focus:outline-none"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-[#3E322B] px-5 py-3 text-sm font-bold text-[#FDF8F3] shadow-sm transition hover:bg-[#54443B]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#C8D6C0]" />
                  Copied Summary! Paste in DM below
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copy Order Summary &amp; Message Us
                </>
              )}
            </button>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={BUSINESS_INFO.messengerUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#E2D5C8] bg-white px-3 py-2 text-xs font-bold text-[#3E322B] hover:bg-[#F5EBE0]"
              >
                <MessageCircle className="h-4 w-4 text-[#0084FF]" />
                Messenger DM
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#E2D5C8] bg-white px-3 py-2 text-xs font-bold text-[#3E322B] hover:bg-[#F5EBE0]"
              >
                <MessageCircle className="h-4 w-4 text-[#C13584]" />
                Instagram DM
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>
            </div>

            {!inquiryLogged ? (
              <button
                type="button"
                onClick={handleLogInquiry}
                className="w-full rounded-xl bg-[#E7EFE3] py-2.5 text-xs font-bold text-[#3E5338] hover:bg-[#D6E4CF]"
              >
                + Save Inquiry to Furpect Lab Queue
              </button>
            ) : (
              <p className="text-center text-xs font-bold text-[#6D8764]">
                ✓ Saved! Our team can see your inquiry in the queue.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
