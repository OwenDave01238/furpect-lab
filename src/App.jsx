import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCatalog from './components/ProductCatalog';
import SizingGuideModal from './components/SizingGuideModal';
import ProductOrderModal from './components/ProductOrderModal';
import CartCheckoutDrawer from './components/CartCheckoutDrawer';
import AdminDashboard from './components/AdminDashboard';
import { BUSINESS_INFO } from './data/storeData';
import {
  loadOrders,
  loadProducts,
  saveOrders,
  saveProducts,
} from './utils/storage';

export default function App() {
  const [view, setView] = useState('store'); // 'store' | 'admin'
  const [products, setProducts] = useState(() => loadProducts());
  const [orders, setOrders] = useState(() => loadOrders());
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isSizingOpen, setIsSizingOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    saveProducts(products);
  }, [products]);

  useEffect(() => {
    saveOrders(orders);
  }, [orders]);

  const scrollToCatalog = (category) => {
    setSelectedCategory(category);
    const el = document.getElementById('catalog');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAddToCart = (product, size, breed, quantity) => {
    setCart((prev) => [
      ...prev,
      {
        id: product.id,
        title: product.title,
        price: product.price,
        size,
        breed,
        quantity,
      },
    ]);
    setIsCartOpen(true);
  };

  const handleRemoveCartItem = (index) => {
    setCart((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handlePlaceOrder = (orderInput) => {
    const newOrder = {
      id: `FL-${Math.floor(1050 + Math.random() * 8900)}`,
      ...orderInput,
      downpaymentStatus: 'Pending',
      status: 'Pending Downpayment',
      orderType: 'Ready-to-Ship',
      createdAt: new Date().toISOString(),
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    return newOrder;
  };

  const handleLogPersonalizedInquiry = ({
    product,
    breed,
    size,
    petName,
    customNotes,
  }) => {
    const newInquiry = {
      id: `FL-${Math.floor(1050 + Math.random() * 8900)}`,
      customerName: petName ? `Fur Parent of ${petName}` : 'DM Inquiry',
      contact: 'Via Messenger / IG',
      dogBreed: breed,
      size,
      items: [
        `${product.title} (${size})${customNotes ? ` - ${customNotes}` : ''}`,
      ],
      totalAmount: product.price,
      location: 'To be confirmed in DM',
      isBulacan: true,
      deliveryMethod: 'In-house Bulacan',
      paymentMethod: 'GCash',
      downpaymentStatus: 'Pending',
      referenceNumber: '',
      status: 'Pending DM/Details',
      orderType: 'Personalized',
      createdAt: new Date().toISOString(),
    };
    setOrders((prev) => [newInquiry, ...prev]);
  };

  const handleUpdateOrder = (orderId, patch) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, ...patch } : o))
    );
  };

  const handleToggleProductStock = (productId) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === productId
          ? {
              ...p,
              stockStatus: p.stockStatus === 'In Stock' ? 'Sold Out' : 'In Stock',
            }
          : p
      )
    );
  };

  const handleAddProduct = ({ title, category, type, price, color }) => {
    const emojiMap = {
      Shirts: '👕',
      Dresses: '🎀',
      Personalized: '✨',
    };
    const newProduct = {
      id: `prod-${Date.now()}`,
      title,
      category,
      type,
      price,
      stockStatus: 'In Stock',
      color,
      accentBg: 'bg-[#F5EBE0]',
      emoji: emojiMap[category] || '🐾',
      description: 'Cozy small dog outfit crafted with love by Furpect Lab.',
    };
    setProducts((prev) => [newProduct, ...prev]);
  };

  const handleUpdateProduct = (productId, patch) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, ...patch } : p))
    );
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="flex min-h-screen flex-col bg-[#FDF8F3] text-[#3E322B]">
      <Navbar
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSizing={() => setIsSizingOpen(true)}
        view={view}
        onNavigate={setView}
      />

      <main className="flex-1">
        {view === 'store' ? (
          <>
            <Hero
              onShopReady={() => scrollToCatalog('All')}
              onShopPersonalized={() => scrollToCatalog('Personalized')}
              onOpenSizing={() => setIsSizingOpen(true)}
            />
            <ProductCatalog
              products={products}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              onSelectProduct={setSelectedProduct}
            />
          </>
        ) : (
          <AdminDashboard
            orders={orders}
            products={products}
            onUpdateOrder={handleUpdateOrder}
            onToggleProductStock={handleToggleProductStock}
            onAddProduct={handleAddProduct}
            onUpdateProduct={handleUpdateProduct}
          />
        )}
      </main>

      <footer className="border-t border-[#EADFD5] bg-[#F5EBE0]/70 py-8 text-center text-xs text-[#6E5D53]">
        <div className="mx-auto max-w-6xl px-4">
          <p className="font-display text-sm font-bold text-[#3E322B]">
            {BUSINESS_INFO.name} — {BUSINESS_INFO.tagline}
          </p>
          <p className="mt-1">
            Bulacan In-House Delivery (COD w/ Downpayment) • Lalamove for Outside
            Bulacan • GCash: {BUSINESS_INFO.gcashNumber}
          </p>
        </div>
      </footer>

      <SizingGuideModal
        isOpen={isSizingOpen}
        onClose={() => setIsSizingOpen(false)}
      />

      <ProductOrderModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onOpenSizing={() => setIsSizingOpen(true)}
        onLogPersonalizedInquiry={handleLogPersonalizedInquiry}
      />

      <CartCheckoutDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onRemoveItem={handleRemoveCartItem}
        onPlaceOrder={handlePlaceOrder}
      />
    </div>
  );
}
