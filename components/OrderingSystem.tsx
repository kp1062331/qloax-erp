
import React, { useState } from 'react';
import { UserRole } from '../types';
import { PRODUCTS } from '../constants';
import { ShoppingCart, Zap, Star, Info } from 'lucide-react';

const OrderingSystem: React.FC<{ role: UserRole, setActiveTab: (tab: string, orderDetails?: { orderId: string; orderTotal: number; cart: Record<string, number> }) => void }> = ({ role, setActiveTab }) => {
  const [cart, setCart] = useState<Record<string, number>>({});

  const updateCart = (id: string, delta: number) => {
    setCart(prev => ({
      ...prev,
      [id]: Math.max(0, (prev[id] || 0) + delta)
    }));
  };

  const totalItems = Object.values(cart).reduce((a, b) => Number(a) + Number(b), 0);
  const isBulk = Number(totalItems) > 50;
  const isRetailer = role === UserRole.RETAILER;

  const regularProducts = PRODUCTS.filter(p => !p.type.includes('Bulk'));
  const bulkProducts = PRODUCTS.filter(p => p.type.includes('Bulk'));

  const handlePlaceOrder = () => {
    if (totalItems === 0) {
      alert("Your cart is empty. Please add items before placing an order.");
      return;
    }
    const orderId = `ORD-${Date.now().toString().slice(-6)}`; // Simple unique ID
    const orderTotal = Object.entries(cart).reduce((acc, [id, qty]) => acc + (PRODUCTS.find(p => p.id === id)?.basePrice || 0) * Number(qty), 0);
    const newOrder = {
      id: orderId,
      items: cart,
      total: orderTotal,
      date: new Date().toLocaleString(),
      status: 'Pending',
      customer: 'Customer Placeholder', // Replace with actual customer info
    };
    console.log("Placing Order:", newOrder);
    // In a real app, you'd send this to a backend and then navigate
    setActiveTab('order-confirmation', { orderId, orderTotal, cart }); // Pass cart to confirmation page
  };

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8">
      <div className="lg:col-span-3 space-y-8">
        <div className="relative h-64 rounded-[3rem] overflow-hidden group">
          <img 
            src="https://picsum.photos/seed/water/1200/400" 
            alt="Pure Water" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-12 flex flex-col justify-end">
            <h1 className="text-4xl font-black text-white mb-2 italic uppercase">Premium Hydration</h1>
            <p className="text-white/80 max-w-md">Freshly filtered alkaline and mineral water delivered straight from our plant to your doorstep.</p>
          </div>
        </div>

        {(isRetailer) && (
          <div className="bg-red-50 border border-red-100 p-6 rounded-3xl flex items-center gap-4 animate-bounce-short">
            <div className="p-3 bg-red-200 text-red-800 rounded-2xl">
              <Zap size={24} fill="currentColor" />
            </div>
            <div>
              <h4 className="font-bold text-red-900">Retailer Pricing Unlocked!</h4>
              <p className="text-sm text-red-800/80">
                Special Retailer Partnership Pricing unlocked for all products.
              </p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <h2 className="text-2xl font-black text-gray-900 uppercase italic mt-8 col-span-full">Order Now</h2>
          {regularProducts.map(p => (
            <div key={p.id} className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all group">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Star size={24} />
                </div>
                <div className="text-right">
                  <p className="text-2xl font-black text-gray-900">₹{p.basePrice}</p>
                  <p className="text-xs font-bold text-gray-400">per unit</p>
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">{p.name}</h3>
              <p className="text-sm text-gray-500 mb-6 font-medium flex items-center gap-1 uppercase tracking-wider">
                <Info size={14} /> {p.size} ({p.type})
              </p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center bg-gray-50 p-1 rounded-2xl border border-gray-100">
                  <button 
                    onClick={() => updateCart(p.id, -1)}
                    className="w-10 h-10 flex items-center justify-center text-lg font-bold hover:bg-white rounded-xl transition-colors"
                  >-</button>
                  <span className="w-12 text-center font-black">{cart[p.id] || 0}</span>
                  <button 
                    onClick={() => updateCart(p.id, 1)}
                    className="w-10 h-10 flex items-center justify-center text-lg font-bold hover:bg-white rounded-xl transition-colors"
                  >+</button>
                </div>
                <button className="px-6 py-3 bg-red-700 text-white rounded-2xl font-bold shadow-lg shadow-red-100 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                  Add to Cart {p.type.includes('Bulk') ? '(Case)' : ''}
                </button>
                
              </div>
            </div>
          ))}

          <h2 className="text-2xl font-black text-gray-900 uppercase italic mt-8 col-span-full">Bulk Order</h2>
          {bulkProducts.map(p => (
            <div key={p.id} className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all group">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Star size={24} />
                </div>
                <div className="text-right">
                  <p className="text-2xl font-black text-gray-900">₹{p.basePrice}</p>
                  <p className="text-xs font-bold text-gray-400">per unit</p>
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">{p.name}</h3>
              <p className="text-sm text-gray-500 mb-6 font-medium flex items-center gap-1 uppercase tracking-wider">
                <Info size={14} /> {p.size} ({p.type})
              </p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center bg-gray-50 p-1 rounded-2xl border border-gray-100">
                  <button 
                    onClick={() => updateCart(p.id, -1)}
                    className="w-10 h-10 flex items-center justify-center text-lg font-bold hover:bg-white rounded-xl transition-colors"
                  >-</button>
                  <span className="w-12 text-center font-black">{cart[p.id] || 0}</span>
                  <button 
                    onClick={() => updateCart(p.id, 1)}
                    className="w-10 h-10 flex items-center justify-center text-lg font-bold hover:bg-white rounded-xl transition-colors"
                  >+</button>
                </div>
                <button className="px-6 py-3 bg-red-700 text-white rounded-2xl font-bold shadow-lg shadow-red-100 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                  Add to Cart {p.type.includes('Bulk') ? '(Case)' : ''}
                </button>
                
              </div>
            </div>
          ))}
         </div>
      </div>

      <div className="lg:col-span-1">
        <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white sticky top-24 shadow-2xl">
          <h3 className="text-xl font-bold mb-8 flex items-center gap-2 uppercase tracking-widest italic">
            <ShoppingCart size={20} className="text-red-600" /> Checkout
          </h3>
          
          <div className="space-y-4 mb-8">
            {Object.entries(cart).map(([id, qty]) => {
              const p = PRODUCTS.find(pr => pr.id === id);
              if (qty === 0 || !p) return null;
              return (
                <div key={id} className="flex justify-between items-center text-sm font-medium">
                  <span className="text-slate-400">{p.name} (x{qty})</span>
                  <span className="font-mono">₹{p.basePrice * Number(qty)}</span>
                </div>
              );
            })}
            {totalItems === 0 && (
              <p className="text-slate-500 text-center py-8 italic">Your cart is empty</p>
            )}
          </div>

          <div className="pt-8 border-t border-slate-800 space-y-4">
            <div className="flex justify-between items-center text-slate-400">
              <span className="text-xs font-bold uppercase tracking-widest">Subtotal</span>
              <span className="font-mono">₹{Object.entries(cart).reduce((acc, [id, qty]) => acc + (PRODUCTS.find(p => p.id === id)?.basePrice || 0) * Number(qty), 0)}</span>
            </div>
            <div className="flex justify-between items-end">
              <div>
                <span className="text-[10px] font-black text-red-600 uppercase tracking-widest">Total Payable</span>
                <p className="text-3xl font-black">₹{Object.entries(cart).reduce((acc, [id, qty]) => acc + (PRODUCTS.find(p => p.id === id)?.basePrice || 0) * Number(qty), 0)}</p>
              </div>
              </div>
              <button 
               onClick={handlePlaceOrder}
                disabled={totalItems === 0}
                className="w-full bg-red-700 hover:bg-red-800 py-4 rounded-2xl font-black uppercase tracking-[0.2em] transition-all mt-4 disabled:opacity-50 disabled:cursor-not-allowed shadow-xl shadow-red-900/20"
            >
              Place Order
            </button>
          </div>

          <div className="mt-8 p-4 bg-white/5 rounded-2xl border border-white/5">
            <p className="text-[10px] text-slate-400 leading-relaxed font-medium">
              By clicking "Place Order", you agree to our Terms of Service. Estimated delivery: 2-4 hours based on route capacity.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderingSystem;
