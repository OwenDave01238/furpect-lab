import { useState } from 'react';
import {
  Lock,
  Package,
  Plus,
  CheckCircle2,
  Clock,
  Truck,
  Sparkles,
  LogOut,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/storeData';

const ORDER_STATUSES = [
  'All',
  'Pending DM/Details',
  'Pending Downpayment',
  'Reserved / Confirmed',
  'Out for Delivery',
  'Completed',
];

const STATUS_BADGE = {
  'Pending DM/Details': 'bg-[#EFE7F4] text-[#5B3B78]',
  'Pending Downpayment': 'bg-[#FCE8DC] text-[#8F4722]',
  'Reserved / Confirmed': 'bg-[#E7EFE3] text-[#3E5338]',
  'Out for Delivery': 'bg-[#DCEBF7] text-[#225580]',
  Completed: 'bg-[#3E322B] text-white',
};

export default function AdminDashboard({
  orders,
  products,
  onUpdateOrder,
  onToggleProductStock,
  onAddProduct,
  onUpdateProduct,
}) {
  const [unlocked, setUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [activeTab, setActiveTab] = useState('orders');

  // New product form state
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Shirts');
  const [newPrice, setNewPrice] = useState('249');
  const [newColor, setNewColor] = useState('Pastel Cream');

  const handleUnlock = (e) => {
    e.preventDefault();
    if (pinInput === BUSINESS_INFO.adminPin) {
      setUnlocked(true);
      setPinError('');
    } else {
      setPinError('Incorrect PIN. Try 1234.');
    }
  };

  if (!unlocked) {
    return (
      <section className="mx-auto max-w-md px-4 py-16">
        <div className="rounded-3xl border border-[#EADFD5] bg-white p-6 text-center shadow-sm sm:p-8">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F5EBE0] text-[#3E322B]">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="font-display mt-4 text-2xl font-bold text-[#3E322B]">
            Furpect Lab Admin
          </h1>
          <p className="mt-1 text-xs text-[#6E5D53]">
            Enter staff PIN to manage orders &amp; inventory (Demo PIN: <strong>1234</strong>)
          </p>

          <form onSubmit={handleUnlock} className="mt-5 space-y-3">
            <input
              type="password"
              inputMode="numeric"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="Enter 4-digit PIN"
              className="min-h-[46px] w-full rounded-2xl border border-[#E2D5C8] bg-[#FDF8F3] px-4 text-center text-lg font-bold tracking-widest focus:border-[#6D8764] focus:outline-none"
            />
            {pinError && (
              <p className="text-xs font-bold text-[#B5472A]">{pinError}</p>
            )}
            <button
              type="submit"
              className="min-h-[46px] w-full rounded-2xl bg-[#3E322B] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#54443B]"
            >
              Unlock Dashboard
            </button>
          </form>
        </div>
      </section>
    );
  }

  const totalOrders = orders.length;
  const pendingDownpayments = orders.filter(
    (o) => o.downpaymentStatus === 'Pending'
  ).length;
  const readyBulacan = orders.filter(
    (o) =>
      o.deliveryMethod === 'In-house Bulacan' && o.status !== 'Completed'
  ).length;
  const forLalamove = orders.filter(
    (o) => o.deliveryMethod === 'Lalamove' && o.status !== 'Completed'
  ).length;
  const personalizedInquiries = orders.filter(
    (o) => o.orderType === 'Personalized'
  ).length;

  const filteredOrders =
    statusFilter === 'All'
      ? orders
      : orders.filter((o) => o.status === statusFilter);

  const handleCreateProduct = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onAddProduct({
      title: newTitle.trim(),
      category: newCategory,
      type: newCategory === 'Personalized' ? 'Personalized' : 'Ready-to-Ship',
      price: Number(newPrice) || 249,
      color: newColor.trim() || 'Pastel',
    });
    setNewTitle('');
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#3E322B] sm:text-3xl">
            Admin Dashboard
          </h1>
          <p className="text-xs text-[#6E5D53]">
            Manage Bulacan in-house deliveries, Lalamove bookings, GCash
            downpayments, and stock.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setUnlocked(false)}
          className="inline-flex min-h-[40px] items-center gap-1.5 self-start rounded-full border border-[#E2D5C8] bg-white px-4 py-2 text-xs font-bold text-[#3E322B] hover:bg-[#F5EBE0]"
        >
          <LogOut className="h-3.5 w-3.5" />
          Lock Admin
        </button>
      </div>

      {/* Summary Cards */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <div className="rounded-2xl border border-[#EADFD5] bg-white p-4">
          <span className="text-xs font-bold text-[#6E5D53]">Total Orders</span>
          <p className="font-display mt-1 text-2xl font-bold text-[#3E322B]">
            {totalOrders}
          </p>
        </div>
        <div className="rounded-2xl border border-[#EADFD5] bg-[#FCE8DC]/50 p-4">
          <span className="text-xs font-bold text-[#8F4722]">
            Pending Downpayments
          </span>
          <p className="font-display mt-1 text-2xl font-bold text-[#8F4722]">
            {pendingDownpayments}
          </p>
        </div>
        <div className="rounded-2xl border border-[#EADFD5] bg-[#E7EFE3]/60 p-4">
          <span className="text-xs font-bold text-[#3E5338]">
            Ready (Bulacan)
          </span>
          <p className="font-display mt-1 text-2xl font-bold text-[#3E5338]">
            {readyBulacan}
          </p>
        </div>
        <div className="rounded-2xl border border-[#EADFD5] bg-[#DCEBF7]/60 p-4">
          <span className="text-xs font-bold text-[#225580]">
            For Lalamove Booking
          </span>
          <p className="font-display mt-1 text-2xl font-bold text-[#225580]">
            {forLalamove}
          </p>
        </div>
        <div className="col-span-2 rounded-2xl border border-[#EADFD5] bg-[#EFE7F4]/60 p-4 sm:col-span-1">
          <span className="text-xs font-bold text-[#5B3B78]">
            Personalized Inquiries
          </span>
          <p className="font-display mt-1 text-2xl font-bold text-[#5B3B78]">
            {personalizedInquiries}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-6 flex gap-2 border-b border-[#EADFD5] pb-3">
        <button
          type="button"
          onClick={() => setActiveTab('orders')}
          className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold ${
            activeTab === 'orders'
              ? 'bg-[#3E322B] text-white'
              : 'bg-white text-[#3E322B]'
          }`}
        >
          <Truck className="h-4 w-4" />
          Orders ({orders.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('products')}
          className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold ${
            activeTab === 'products'
              ? 'bg-[#3E322B] text-white'
              : 'bg-white text-[#3E322B]'
          }`}
        >
          <Package className="h-4 w-4" />
          Quick Product Management ({products.length})
        </button>
      </div>

      {activeTab === 'orders' ? (
        <div className="mt-5">
          {/* Status Filter */}
          <div className="flex flex-wrap gap-2">
            {ORDER_STATUSES.map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`min-h-[36px] rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  statusFilter === status
                    ? 'bg-[#6D8764] text-white'
                    : 'border border-[#E2D5C8] bg-white text-[#3E322B] hover:bg-[#F5EBE0]'
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          {/* Orders List */}
          <div className="mt-4 space-y-3">
            {filteredOrders.length === 0 ? (
              <div className="rounded-2xl border border-[#EADFD5] bg-white p-8 text-center text-sm text-[#6E5D53]">
                No orders match this status filter.
              </div>
            ) : (
              filteredOrders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-2xl border border-[#EADFD5] bg-white p-4 shadow-xs"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-extrabold text-[#3E322B]">
                          {order.id}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
                            STATUS_BADGE[order.status] ||
                            'bg-[#F5EBE0] text-[#3E322B]'
                          }`}
                        >
                          {order.status}
                        </span>
                        {order.orderType === 'Personalized' && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#FCE8DC] px-2.5 py-0.5 text-[11px] font-bold text-[#8F4722]">
                            <Sparkles className="h-3 w-3" />
                            Personalized
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-sm font-bold text-[#3E322B]">
                        {order.customerName} •{' '}
                        <span className="font-semibold text-[#6E5D53]">
                          {order.contact}
                        </span>
                      </p>
                    </div>

                    <div className="text-right">
                      <span className="text-base font-extrabold text-[#3E322B]">
                        ₱{order.totalAmount}
                      </span>
                      <p className="text-[11px] font-bold text-[#6E5D53]">
                        {order.deliveryMethod}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 grid gap-2 rounded-xl bg-[#FDF8F3] p-3 text-xs sm:grid-cols-3">
                    <div>
                      <span className="block text-[11px] text-[#6E5D53]">
                        Dog Breed &amp; Size
                      </span>
                      <span className="font-bold text-[#3E322B]">
                        {order.dogBreed} (Size {order.size})
                      </span>
                    </div>
                    <div>
                      <span className="block text-[11px] text-[#6E5D53]">
                        Item(s)
                      </span>
                      <span className="font-bold text-[#3E322B]">
                        {order.items.join(', ')}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[11px] text-[#6E5D53]">
                        Payment &amp; Ref #
                      </span>
                      <span className="font-bold text-[#3E322B]">
                        {order.paymentMethod}
                        {order.referenceNumber ? ` • ${order.referenceNumber}` : ''}
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateOrder(order.id, {
                          downpaymentStatus:
                            order.downpaymentStatus === 'Verified'
                              ? 'Pending'
                              : 'Verified',
                        })
                      }
                      className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                        order.downpaymentStatus === 'Verified'
                          ? 'bg-[#E7EFE3] text-[#3E5338]'
                          : 'bg-[#FCE8DC] text-[#8F4722]'
                      }`}
                    >
                      {order.downpaymentStatus === 'Verified' ? (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      ) : (
                        <Clock className="h-3.5 w-3.5" />
                      )}
                      Downpayment: {order.downpaymentStatus} (Tap to toggle)
                    </button>

                    <select
                      value={order.status}
                      onChange={(e) =>
                        onUpdateOrder(order.id, { status: e.target.value })
                      }
                      className="min-h-[36px] rounded-xl border border-[#E2D5C8] bg-[#FDF8F3] px-3 py-1.5 text-xs font-bold text-[#3E322B]"
                    >
                      {ORDER_STATUSES.filter((s) => s !== 'All').map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      ) : (
        /* Quick Product Management */
        <div className="mt-5 space-y-6">
          <form
            onSubmit={handleCreateProduct}
            className="rounded-2xl border border-[#EADFD5] bg-white p-4"
          >
            <h2 className="flex items-center gap-1.5 text-sm font-extrabold text-[#3E322B]">
              <Plus className="h-4 w-4 text-[#6D8764]" />
              Add New Outfit
            </h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-4">
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Product Title"
                className="min-h-[42px] rounded-xl border border-[#E2D5C8] bg-[#FDF8F3] px-3 text-sm"
              />
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className="min-h-[42px] rounded-xl border border-[#E2D5C8] bg-[#FDF8F3] px-3 text-sm font-bold"
              >
                <option value="Shirts">Shirts</option>
                <option value="Dresses">Dresses</option>
                <option value="Personalized">Personalized</option>
              </select>
              <input
                type="number"
                required
                value={newPrice}
                onChange={(e) => setNewPrice(e.target.value)}
                placeholder="Price (PHP)"
                className="min-h-[42px] rounded-xl border border-[#E2D5C8] bg-[#FDF8F3] px-3 text-sm"
              />
              <input
                type="text"
                value={newColor}
                onChange={(e) => setNewColor(e.target.value)}
                placeholder="Color"
                className="min-h-[42px] rounded-xl border border-[#E2D5C8] bg-[#FDF8F3] px-3 text-sm"
              />
            </div>
            <button
              type="submit"
              className="mt-3 min-h-[42px] rounded-xl bg-[#3E322B] px-5 py-2 text-xs font-bold text-white hover:bg-[#54443B]"
            >
              Add Product
            </button>
          </form>

          <div className="grid gap-3 sm:grid-cols-2">
            {products.map((product) => (
              <div
                key={product.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-[#EADFD5] bg-white p-4"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-[#3E322B]">
                    {product.emoji} {product.title}
                  </p>
                  <p className="text-xs text-[#6E5D53]">
                    {product.category} • ₱{product.price}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    aria-label={`Edit price for ${product.title}`}
                    value={product.price}
                    onChange={(e) =>
                      onUpdateProduct(product.id, {
                        price: Number(e.target.value) || 0,
                      })
                    }
                    className="w-20 rounded-xl border border-[#E2D5C8] bg-[#FDF8F3] px-2.5 py-1.5 text-xs font-bold"
                  />
                  <button
                    type="button"
                    onClick={() => onToggleProductStock(product.id)}
                    className={`min-h-[36px] rounded-xl px-3 py-1.5 text-xs font-bold ${
                      product.stockStatus === 'In Stock'
                        ? 'bg-[#E7EFE3] text-[#3E5338]'
                        : 'bg-[#3E322B] text-white'
                    }`}
                  >
                    {product.stockStatus}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
