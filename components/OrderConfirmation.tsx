import React from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../constants'; // Import PRODUCTS to get item details

interface OrderConfirmationProps {
  orderId: string;
  orderTotal: number;
  cart: Record<string, number>; // Add cart to props
  setActiveTab: (tab: string) => void;
}

const OrderConfirmation: React.FC<OrderConfirmationProps> = ({ orderId, orderTotal, cart, setActiveTab }) => {
  return (
    <div className="max-w-2xl mx-auto p-8 bg-white rounded-3xl shadow-xl border border-gray-100 text-center space-y-6 animate-in fade-in duration-500">
      <CheckCircle2 size={64} className="text-green-500 mx-auto" />
      <h2 className="text-3xl font-black text-gray-900 italic uppercase">Order Placed Successfully!</h2>
      <p className="text-lg text-gray-700">Your order <span className="font-mono font-bold text-red-600">{orderId}</span> has been received.</p>
      
      <div className="border-t border-b border-gray-200 py-6 my-6 text-left">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Order Summary</h3>
        <div className="space-y-3">
          {Object.entries(cart).map(([id, qty]) => {
            const product = PRODUCTS.find(p => p.id === id);
            if (!product || qty === 0) return null;
            return (
              <div key={id} className="flex justify-between items-center">
                <span className="text-gray-700 font-medium">{product.name} ({product.size}) x {qty}</span>
                <span className="font-mono text-gray-900">₹{(product.basePrice * qty).toFixed(2)}</span>
              </div>
            );
          })}
        </div>
      </div>

      <p className="text-xl font-bold text-gray-800">Total Amount: <span className="font-mono text-red-700">₹{orderTotal.toFixed(2)}</span></p>
      <p className="text-gray-500">You will receive an email confirmation shortly.</p>
      <div className="flex justify-center gap-4 mt-8">
        <button
          onClick={() => setActiveTab('shop')}
          className="px-6 py-3 bg-red-700 text-white rounded-xl text-lg font-bold shadow-lg shadow-red-100 hover:bg-red-800 transition-colors flex items-center gap-2"
        >
          Continue Shopping <ArrowRight size={20} />
        </button>
        <button
          onClick={() => setActiveTab('orders')}
          className="px-6 py-3 bg-gray-200 text-gray-800 rounded-xl text-lg font-bold hover:bg-gray-300 transition-colors flex items-center gap-2"
        >
          View My Orders
        </button>
      </div>
    </div>
  );
};

export default OrderConfirmation;
