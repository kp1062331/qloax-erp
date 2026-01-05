
import React from 'react';
import { Factory, Calendar, TrendingUp, ChevronRight } from 'lucide-react';

const ManufacturingPlanning: React.FC = () => {
  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-black text-gray-900 uppercase italic">Production Planning</h2>
          <p className="text-gray-500 font-medium">Demand-based manufacturing automation</p>
        </div>
        <div className="bg-white px-4 py-2 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-2 text-sm font-bold">
          <Calendar size={18} className="text-red-700" />
          Oct 24, 2024
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <TrendingUp className="text-green-600" size={20} /> Demand Visibility (Next 24h)
            </h3>
            <div className="space-y-6">
              {[
                { name: 'Alkaline 750ml', demand: 4500, stock: 1200, status: 'Shortage Imminent' },
                { name: 'Mineral 250ml', demand: 8000, stock: 12000, status: 'Surplus' },
                { name: 'Mineral 1L', demand: 2500, stock: 400, status: 'Critical' },
              ].map(item => (
                <div key={item.name} className="flex items-center gap-6 p-4 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center font-black text-red-700">W</div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900">{item.name}</h4>
                    <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Demand: {item.demand} units</p>
                  </div>
                  <div className="text-right">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${item.status === 'Critical' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                      {item.status}
                    </span>
                    <p className="text-sm font-bold mt-1">Shortfall: {Math.max(0, item.demand - item.stock)} units</p>
                  </div>
                  <ChevronRight size={18} className="text-gray-300" />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Factory size={120} />
            </div>
            <h3 className="text-xl font-bold mb-4">Batch Recommendation</h3>
            <p className="text-slate-400 mb-8 max-w-sm">Based on current pending orders and projected demand, we recommend initiating the following batches immediately.</p>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 p-6 rounded-3xl border border-white/10">
                <p className="text-[10px] font-bold text-red-600 uppercase mb-1">Batch #B203</p>
                <h4 className="text-lg font-bold">Alkaline 750ml</h4>
                <p className="text-2xl font-black mt-2">5,000 units</p>
              </div>
              <div className="bg-white/5 p-6 rounded-3xl border border-white/10">
                <p className="text-[10px] font-bold text-red-600 uppercase mb-1">Batch #B204</p>
                <h4 className="text-lg font-bold">Mineral 1L</h4>
                <p className="text-2xl font-black mt-2">2,500 units</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
            <h3 className="text-xl font-bold mb-6">Upcoming Batches</h3>
            <div className="space-y-6">
              {[1, 2, 3].map(i => (
                <div key={i} className="relative pl-6 border-l-2 border-red-700 space-y-1">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-red-700 border-4 border-white"></div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase">Start: Tomorrow 08:00 AM</p>
                  <h4 className="font-bold text-gray-900">Planned Batch B-{200+i}</h4>
                  <p className="text-sm text-gray-500">Mineral Water (500ml)</p>
                  <span className="text-xs font-bold text-red-700 bg-red-50 px-2 py-0.5 rounded">AUTO-SCHEDULED</span>
                </div>
              ))}
            </div>
            <button className="w-full mt-8 py-4 bg-gray-50 text-gray-600 rounded-2xl font-bold hover:bg-gray-100 transition-colors">
              View Calendar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManufacturingPlanning;
