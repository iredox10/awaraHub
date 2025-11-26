import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ShoppingCartIcon, FireIcon, UserIcon } from './components/icons';
import ProductSelection from './components/views/ProductSelection';
import CartView from './components/views/CartView';
import CheckoutView from './components/views/CheckoutView';
import OrderTrackingView from './components/views/OrderTrackingView';
import DashboardView from './components/views/DashboardView';
import OrderLookupView from './components/views/OrderLookupView';
import { orders as initialOrders } from './data/orders';

function App() {
  const [currentView, setCurrentView] = useState('home'); // home, cart, checkout, tracking, dashboard, lookup
  const [cart, setCart] = useState([]);
  const [activeOrder, setActiveOrder] = useState(null);
  const [checkoutState, setCheckoutState] = useState({ total: 0, deliveryMethod: 'delivery' });
  const [allOrders, setAllOrders] = useState(initialOrders);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) {
      setCart(prev => prev.filter(item => item.id !== id));
    } else {
      setCart(prev => prev.map(item => 
        item.id === id ? { ...item, quantity: newQuantity } : item
      ));
    }
  };

  const handleCheckout = (orderData) => {
    // Mock order creation
    const newOrder = {
      id: `ORD-${Math.floor(Math.random() * 10000)}`,
      ...orderData,
      status: 'Processing',
      date: new Date().toISOString().split('T')[0],
      items: cart.map(item => `${item.name} (x${item.quantity})`)
    };
    
    setAllOrders(prev => [newOrder, ...prev]);
    setActiveOrder(newOrder);
    setCart([]);
    setCurrentView('tracking');
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setAllOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
  };

  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans selection:bg-orange-500/30">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-gray-900/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <button 
            onClick={() => setCurrentView('home')}
            className="flex items-center gap-2 text-xl font-bold bg-gradient-to-r from-orange-500 to-yellow-500 bg-clip-text text-transparent"
          >
            <FireIcon className="w-6 h-6 text-orange-500" />
            AwaraHub
          </button>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setCurrentView('lookup')}
              className={`text-sm font-bold px-3 py-1.5 rounded-lg border border-orange-500/30 text-orange-500 hover:bg-orange-500/10 transition-colors ${currentView === 'lookup' ? 'bg-orange-500/10' : ''}`}
            >
              Track Order
            </button>

            <button 
              onClick={() => setCurrentView('dashboard')}
              className={`p-2 rounded-full transition-colors ${currentView === 'dashboard' ? 'text-orange-500 bg-orange-500/10' : 'text-gray-400 hover:text-white'}`}
            >
              <UserIcon className="w-6 h-6" />
            </button>
            
            <button 
              onClick={() => setCurrentView('cart')}
              className="relative p-2 text-gray-400 hover:text-white transition-colors"
            >
              <ShoppingCartIcon className="w-6 h-6" />
              {cartItemCount > 0 && (
                <span className="absolute top-0 right-0 w-5 h-5 bg-orange-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-20 pb-8 px-4 min-h-screen">
        <AnimatePresence mode="wait">
          {currentView === 'home' && (
            <ProductSelection key="home" addToCart={addToCart} />
          )}
          
          {currentView === 'cart' && (
            <CartView 
              key="cart" 
              cart={cart} 
              updateQuantity={updateQuantity}
              onCheckout={(details) => {
                setCheckoutState(details);
                setCurrentView('checkout');
              }} 
            />
          )}

          {currentView === 'checkout' && (
            <CheckoutView 
              key="checkout"
              cartTotal={checkoutState.total}
              deliveryMethod={checkoutState.deliveryMethod}
              onPlaceOrder={handleCheckout}
              onBack={() => setCurrentView('cart')}
            />
          )}

          {currentView === 'tracking' && activeOrder && (
            <OrderTrackingView 
              key="tracking" 
              order={activeOrder} 
              onBack={() => setCurrentView('home')}
            />
          )}

          {currentView === 'lookup' && (
            <OrderLookupView 
              key="lookup"
              onTrack={(order) => {
                setActiveOrder(order);
                setCurrentView('tracking');
              }}
              onBack={() => setCurrentView('home')}
            />
          )}

          {currentView === 'dashboard' && (
            <DashboardView 
              key="dashboard" 
              orders={allOrders}
              onUpdateStatus={updateOrderStatus}
            />
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;
