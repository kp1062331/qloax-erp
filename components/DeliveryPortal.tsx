
import React from 'react';
import { MapPin, Navigation, Package, Phone, CheckCircle } from 'lucide-react';

const DeliveryPortal: React.FC = () => {
  const assignedOrders = [
    { id: 'ORD-1025', customer: 'Aman Grocery', items: '25 Units', address: 'Block 4, Sector 12, Main Market', status: 'Ready' },
    { id: 'ORD-1026', customer: 'Healthy Life', items: '12 Units', address: 'Plot 23, Industrial Area Phase II', status: 'Out' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-black text-gray-900">Supplier Portal</h2>
          <p className="text-gray-500">Welcome back, City Logistics Team</p>
        </div>
        <div className="bg-green-100 text-green-700 px-4 py-2 rounded-full flex items-center gap-2 font-bold text-sm">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div> Online
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-blue-600 p-6 rounded-3xl text-white shadow-lg shadow-blue-100">
          <p className="text-xs font-bold uppercase opacity-75 mb-1">Today's Route</p>
          <h3 className="text-2xl font-bold mb-4">West Zone Circuit</h3>
          <div className="flex items-center gap-2 text-sm bg-white/10 p-3 rounded-xl">
            <Navigation size={16} /> 12 Stops | 18km Total
          </div>
        </div>
        <div className="bg-slate-900 p-6 rounded-3xl text-white">
          <p className="text-xs font-bold uppercase opacity-75 mb-1">Incentives Earned</p>
          <h3 className="text-2xl font-bold mb-4">₹450.00</h3>
          <p className="text-xs text-slate-400">+₹50 for completing morning rush route</p>
        </div>
      </div>

      <h3 className="text-lg font-bold text-gray-800 mt-8 mb-4">Assigned Shipments</h3>
      <div className="space-y-4">
        {assignedOrders.map(order => (
          <div key={order.id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col md:flex-row md:items-center gap-6">
            <div className="w-16 h-16 bg-red-50 text-red-700 rounded-2xl flex items-center justify-center">
              <Package size={32} />
            </div>
            <div className="flex-1 space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-black text-red-600 uppercase tracking-widest">{order.id}</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${order.status === 'Ready' ? 'bg-blue-50 text-blue-600' : 'bg-amber-50 text-amber-600'}`}>{order.status}</span>
              </div>
              <h4 className="text-lg font-bold text-gray-900">{order.customer}</h4>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-1"><MapPin size={14} /> {order.address}</span>
                <span className="flex items-center gap-1 font-bold text-gray-700"><Package size={14} /> {order.items}</span>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="flex-1 md:flex-none p-3 bg-gray-50 text-gray-600 rounded-2xl hover:bg-gray-100 transition-colors">
                <Phone size={20} />
              </button>
              <button className="flex-1 md:flex-none p-3 bg-blue-600 text-white rounded-2xl hover:bg-blue-700 transition-colors">
                <Navigation size={20} />
              </button>
              <button className="flex-1 md:flex-none px-6 bg-red-700 text-white rounded-2xl font-bold flex items-center gap-2 hover:bg-red-800 transition-colors shadow-lg shadow-red-100">
                <CheckCircle size={18} /> Deliver
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DeliveryPortal;
