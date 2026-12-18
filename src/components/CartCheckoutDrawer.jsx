import { useState } from 'react';
import {
  X,
  Trash2,
  MapPin,
  Truck,
  CheckCircle2,
  AlertCircle,
  Upload,
} from 'lucide-react';
import { BULACAN_MUNICIPALITIES, BUSINESS_INFO } from '../data/storeData';

export default function CartCheckoutDrawer({
  isOpen,
  onClose,
  cart,
  onRemoveItem,
  onPlaceOrder,
}) {
  const [customerName, setCustomerName] = useState('');
  const [contact, setContact] = useState('');
  const [locationInput, setLocationInput] = useState('Marilao');
  const [paymentMethod, setPaymentMethod] = useState('GCash');
  const [referenceNumber, setReferenceNumber] = useState('');
  const [proofFileName, setProofFileName] = useState('');
  const [submittedOrder, setSubmittedOrder] = useState(null);

  if (!isOpen) return null;

  const isBulacan = BULACAN_MUNICIPALITIES.some((m) =>
    locationInput.toLowerCase().includes(m.toLowerCase())
  );

  const effectivePaymentMethod =
    !isBulacan && paymentMethod === 'COD + Downpayment'
      ? 'GCash'
      : paymentMethod;

  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const firstItem = cart[0];
    const newOrder = onPlaceOrder({
      customerName: customerName.trim(),
      contact: contact.trim(),
      dogBreed: firstItem.breed,
      size: firstItem.size,
      items: cart.map((i) => `${i.title} (${i.size}) x${i.quantity}`),
      totalAmount,
      location: isBulacan ? `${locationInput}, Bulacan` : locationInput.trim(),
      isBulacan,
      deliveryMethod: isBulacan ? 'In-house Bulacan' : 'Lalamove',
      paymentMethod: effectivePaymentMethod,
      referenceNumber: referenceNumber.trim(),
      proofFileName,
    });

    setSubmittedOrder(newOrder);
    setCustomerName('');
    setContact('');
    setReferenceNumber('');
    setProofFileName('');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs">
      <div className="flex h-full w-full max-w-md flex-col bg-[#FDF8F3] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#EADFD5] px-5 py-4">
          <h2 className="font-display text-xl font-bold text-[#3E322B]">
            Your Furpect Bag
          </h2>
          <button
            type="button"
            onClick={() => {
              setSubmittedOrder(null);
              onClose();
            }}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#3E322B] hover:bg-[#F5EBE0]"
            aria-label="Close bag"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {submittedOrder ? (
            <div className="rounded-3xl border border-[#C8D6C0] bg-white p-6 text-center shadow-xs">
              <CheckCircle2 className="mx-auto h-12 w-12 text-[#6D8764]" />
              <h3 className="font-display mt-3 text-xl font-bold text-[#3E322B]">
                Order Received!
              </h3>
              <p className="mt-1 text-xs font-bold text-[#6E5D53]">
                Order ID: <span className="text-[#3E322B]">{submittedOrder.id}</span>
              </p>
              <p className="mt-3 text-sm text-[#6E5D53]">
                Thank you, <strong>{submittedOrder.customerName}</strong>! Your
                order is now in our system for{' '}
                <strong>{submittedOrder.deliveryMethod}</strong>.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmittedOrder(null);
                  onClose();
                }}
                className="mt-5 min-h-[44px] w-full rounded-2xl bg-[#3E322B] px-5 py-2.5 text-sm font-bold text-white"
              >
                Continue Shopping
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="py-16 text-center">
              <div className="text-5xl">🛍️</div>
              <p className="mt-3 text-sm font-bold text-[#3E322B]">
                Your bag is empty
              </p>
              <p className="mt-1 text-xs text-[#6E5D53]">
                Add Ready-to-Ship shirts or dresses to get started!
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Cart Items */}
              <div className="space-y-2.5">
                {cart.map((item, idx) => (
                  <div
                    key={`${item.id}-${item.size}-${idx}`}
                    className="flex items-center justify-between rounded-2xl border border-[#EADFD5] bg-white p-3.5"
                  >
                    <div>
                      <p className="text-sm font-bold text-[#3E322B]">
                        {item.title}
                      </p>
                      <p className="text-xs text-[#6E5D53]">
                        Size {item.size} ({item.breed}) • Qty {item.quantity}
                      </p>
                      <p className="mt-0.5 text-xs font-extrabold text-[#3E322B]">
                        ₱{item.price * item.quantity}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(idx)}
                      className="flex h-9 w-9 items-center justify-center rounded-full text-[#8F4722] hover:bg-[#FCE8DC]"
                      aria-label="Remove item"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Customer Info */}
              <div className="space-y-3 rounded-2xl border border-[#EADFD5] bg-white p-4">
                <h3 className="text-xs font-extrabold uppercase tracking-wide text-[#6E5D53]">
                  Fur Parent Details
                </h3>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Full Name (e.g., Bea Santos)"
                  className="min-h-[44px] w-full rounded-xl border border-[#E2D5C8] bg-[#FDF8F3] px-3.5 py-2 text-sm focus:border-[#6D8764] focus:outline-none"
                />
                <input
                  type="tel"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="Mobile Number (e.g., 0917 555 0192)"
                  className="min-h-[44px] w-full rounded-xl border border-[#E2D5C8] bg-[#FDF8F3] px-3.5 py-2 text-sm focus:border-[#6D8764] focus:outline-none"
                />
              </div>

              {/* Location & Delivery Checker */}
              <div className="space-y-3 rounded-2xl border border-[#EADFD5] bg-white p-4">
                <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-[#6E5D53]">
                  <MapPin className="h-4 w-4 text-[#6D8764]" />
                  Delivery Location Checker
                </div>

                <input
                  type="text"
                  required
                  value={locationInput}
                  onChange={(e) => setLocationInput(e.target.value)}
                  placeholder="Enter Municipality / City (e.g., Marilao or Quezon City)"
                  className="min-h-[44px] w-full rounded-xl border border-[#E2D5C8] bg-[#FDF8F3] px-3.5 py-2 text-sm focus:border-[#6D8764] focus:outline-none"
                />

                <div className="flex flex-wrap gap-1.5">
                  {['Marilao', 'Meycauayan', 'Malolos', 'Quezon City'].map(
                    (preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setLocationInput(preset)}
                        className="rounded-full bg-[#F5EBE0] px-2.5 py-1 text-[11px] font-bold text-[#3E322B] hover:bg-[#F3D5C0]"
                      >
                        {preset}
                      </button>
                    )
                  )}
                </div>

                {isBulacan ? (
                  <div className="flex items-start gap-2 rounded-xl bg-[#E7EFE3] p-3 text-xs text-[#3E5338]">
                    <Truck className="mt-0.5 h-4 w-4 shrink-0" />
                    <div>
                      <p className="font-extrabold">
                        Bulacan Area Detected — In-House Delivery!
                      </p>
                      <p className="mt-0.5">
                        Eligible for In-house Delivery or COD (downpayment required
                        first to reserve your item).
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start gap-2 rounded-xl bg-[#FCE8DC] p-3 text-xs text-[#8F4722]">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <div>
                      <p className="font-extrabold">
                        Outside Bulacan — Lalamove Recommended
                      </p>
                      <p className="mt-0.5">
                        We recommend booking <strong>Lalamove</strong> from our
                        Bulacan hub. COD is disabled for outside Bulacan.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Payment Options */}
              <div className="space-y-3 rounded-2xl border border-[#EADFD5] bg-white p-4">
                <h3 className="text-xs font-extrabold uppercase tracking-wide text-[#6E5D53]">
                  Payment Method
                </h3>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('GCash')}
                    className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-bold transition ${
                      effectivePaymentMethod === 'GCash'
                        ? 'border-[#3E322B] bg-[#3E322B] text-white'
                        : 'border-[#E2D5C8] bg-[#FDF8F3] text-[#3E322B]'
                    }`}
                  >
                    GCash (Full / Downpayment)
                  </button>

                  <button
                    type="button"
                    disabled={!isBulacan}
                    onClick={() => setPaymentMethod('COD + Downpayment')}
                    className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-bold transition ${
                      !isBulacan
                        ? 'cursor-not-allowed border-[#EAE2DA] bg-[#F5F2EE] text-[#A2958C]'
                        : effectivePaymentMethod === 'COD + Downpayment'
                          ? 'border-[#3E322B] bg-[#3E322B] text-white'
                          : 'border-[#E2D5C8] bg-[#FDF8F3] text-[#3E322B]'
                    }`}
                  >
                    COD (Bulacan Only)
                  </button>
                </div>

                {effectivePaymentMethod === 'COD + Downpayment' && (
                  <p className="rounded-xl bg-[#FDF8F3] p-2.5 text-[11px] font-bold text-[#8F4722]">
                    Note: A GCash downpayment is strictly required first to reserve
                    your product before COD dispatch.
                  </p>
                )}

                <div className="rounded-xl bg-[#F5EBE0] p-3 text-xs text-[#3E322B]">
                  <p className="font-bold">
                    GCash: {BUSINESS_INFO.gcashNumber} ({BUSINESS_INFO.gcashName})
                  </p>
                </div>

                <input
                  type="text"
                  value={referenceNumber}
                  onChange={(e) => setReferenceNumber(e.target.value)}
                  placeholder="GCash Reference No. (e.g., GC-90821471)"
                  className="min-h-[44px] w-full rounded-xl border border-[#E2D5C8] bg-[#FDF8F3] px-3.5 py-2 text-sm focus:border-[#6D8764] focus:outline-none"
                />

                <label className="flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#CBBBA9] bg-[#FDF8F3] px-3 py-2 text-xs font-bold text-[#6E5D53] hover:bg-[#F5EBE0]">
                  <Upload className="h-4 w-4" />
                  <span>
                    {proofFileName
                      ? `Attached: ${proofFileName}`
                      : 'Attach Payment Proof (Optional)'}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      setProofFileName(e.target.files?.[0]?.name || '')
                    }
                  />
                </label>
              </div>

              <div className="border-t border-[#EADFD5] pt-4">
                <div className="flex items-center justify-between text-base font-extrabold text-[#3E322B]">
                  <span>Total</span>
                  <span>₱{totalAmount}</span>
                </div>
                <button
                  type="submit"
                  className="mt-3 min-h-[48px] w-full rounded-2xl bg-[#3E322B] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#54443B]"
                >
                  Place Order — ₱{totalAmount}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
