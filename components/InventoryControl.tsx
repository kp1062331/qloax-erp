
import React, { useState } from 'react';
import { PRODUCTS } from '../constants';
import { ShieldCheck, Lock, AlertCircle, TrendingDown, Warehouse } from 'lucide-react';

const InventoryControl: React.FC = () => {
  const [stockState] = useState(PRODUCTS);
  const [showAddStorageForm, setShowAddStorageForm] = useState(false);
  const [storageLocations, setStorageLocations] = useState<any[]>([
    { id: 1, name: 'Main Warehouse', capacity: 10000, location: 'Industrial Area A' },
    { id: 2, name: 'Retail Store A Backroom', capacity: 500, location: 'Downtown Store' },
  ]);
  const [newStorage, setNewStorage] = useState({ name: '', capacity: 0, location: '' });

  const handleAddStorage = (e: React.FormEvent) => {
    e.preventDefault();
    setStorageLocations([...storageLocations, { id: storageLocations.length + 1, ...newStorage }]);
    setNewStorage({ name: '', capacity: 0, location: '' });
    setShowAddStorageForm(false);
  };

  const handleNewStorageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setNewStorage(prev => ({
      ...prev,
      [name]: name === 'capacity' ? parseInt(value) : value
    }));
  };

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-slate-900 to-red-900 p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-md">
            <h2 className="text-4xl font-black mb-4">Real-Time Stock Locking</h2>
            <p className="text-slate-300 leading-relaxed">Prevent over-selling and inventory collisions. When an order is in progress, stock is automatically reserved to ensure fulfillment.</p>
            <button
              onClick={() => setShowAddStorageForm(!showAddStorageForm)}
              className="mt-6 px-6 py-3 bg-white text-red-700 rounded-xl text-lg font-bold shadow-lg hover:bg-gray-100 transition-colors flex items-center gap-2"
            >
              <Warehouse size={20} />
              {showAddStorageForm ? 'Cancel Add Storage' : 'Add New Storage Location'}
            </button>
          </div>
          <div className="flex gap-4">
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/10 text-center">
              <p className="text-xs font-bold text-slate-400 uppercase mb-1">Active Locks</p>
              <p className="text-3xl font-black">12</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/10 text-center">
              <p className="text-xs font-bold text-slate-400 uppercase mb-1">Safety Buffer</p>
              <p className="text-3xl font-black">5%</p>
            </div>
          </div>
        </div>
      </div>

      {showAddStorageForm && (
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm animate-in fade-in duration-300">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Warehouse className="text-red-700" size={20} /> Add New Storage Location
          </h3>
          <form onSubmit={handleAddStorage} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Storage Name</label>
              <input
                type="text"
                id="name"
                name="name"
                className="mt-1 block w-full pl-3 pr-3 py-2 text-base border-gray-300 focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm rounded-md"
                value={newStorage.name}
                onChange={handleNewStorageChange}
                required
              />
            </div>
            <div>
              <label htmlFor="capacity" className="block text-sm font-medium text-gray-700 mb-1">Capacity (units)</label>
              <input
                type="number"
                id="capacity"
                name="capacity"
                className="mt-1 block w-full pl-3 pr-3 py-2 text-base border-gray-300 focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm rounded-md"
                value={newStorage.capacity}
                onChange={handleNewStorageChange}
                min="0"
                required
              />
            </div>
            <div>
              <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">Location</label>
              <input
                type="text"
                id="location"
                name="location"
                className="mt-1 block w-full pl-3 pr-3 py-2 text-base border-gray-300 focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm rounded-md"
                value={newStorage.location}
                onChange={handleNewStorageChange}
                required
              />
            </div>
            <button
              type="submit"
              className="w-full px-4 py-2 bg-red-700 text-white rounded-xl text-lg font-bold shadow-lg shadow-red-100 hover:bg-red-800 transition-colors"
            >
              Add Storage Location
            </button>
          </form>
        </div>
      )}

      <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <Warehouse className="text-red-700" size={20} /> Existing Storage Locations
        </h3>
        <div className="space-y-4">
          {storageLocations.length === 0 ? (
            <p className="text-gray-600">No storage locations added yet.</p>
          ) : (
            storageLocations.map(storage => (
              <div key={storage.id} className="bg-gray-50 p-4 rounded-xl border border-gray-100 flex justify-between items-center">
                <div>
                  <p className="font-bold text-gray-900">{storage.name}</p>
                  <p className="text-sm text-gray-500">Location: {storage.location}</p>
                </div>
                <span className="text-sm font-semibold text-red-700">Capacity: {storage.capacity} units</span>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Lock className="text-red-700" size={20} /> Live Stock Status
          </h3>
          <div className="space-y-6">
            {stockState.map(p => (
              <div key={p.id} className="group">
                <div className="flex justify-between items-end mb-2">
                  <div>
                    <h4 className="font-bold text-gray-900">{p.name} - {p.size}</h4>
                    <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">SKU: WAT-00{p.id}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-gray-400 uppercase">Available / Reserved</span>
                    <p className="text-lg font-black text-gray-900">{p.availableStock} / <span className="text-amber-600">{Math.floor(p.availableStock * 0.1)}</span></p>
                  </div>
                </div>
                <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden flex">
                  <div className="h-full bg-red-600" style={{width: '75%'}}></div>
                  <div className="h-full bg-amber-400" style={{width: '10%'}}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
            <h3 className="text-xl font-bold mb-4">Stock Reservation Example</h3>
            <div className="bg-slate-50 p-6 rounded-2xl border border-dashed border-slate-300">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-red-700 rounded-full flex items-center justify-center text-white text-xs font-bold">1</div>
                <p className="text-sm font-bold text-slate-800">Current Stock: <span className="font-black">500</span></p>
              </div>
              <div className="flex items-center gap-3 mb-4 pl-4 border-l-2 border-slate-200">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold">2</div>
                <p className="text-sm font-bold text-slate-800">Worker reserves <span className="text-blue-600">400</span> for Retailer A</p>
              </div>
              <div className="flex items-center gap-3 pl-4 border-l-2 border-slate-200">
                <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center text-white text-xs font-bold">3</div>
                <p className="text-sm font-bold text-slate-800">Owner tries to sell <span className="text-amber-500">200</span> → <span className="text-red-600 font-black">SYSTEM BLOCKS</span></p>
              </div>
            </div>
          </div>

          <div className="bg-red-50 p-8 rounded-3xl border border-red-100 flex items-start gap-4">
            <div className="p-3 bg-red-200 text-red-800 rounded-2xl">
              <TrendingDown size={24} />
            </div>
            <div>
              <h4 className="font-bold text-red-900">Low Stock Alert</h4>
              <p className="text-sm text-red-800/80 mb-4">Mineral Water (250ml) has fallen below safety threshold of 200 units. Automatic manufacturing order suggested.</p>
              <button className="bg-red-700 text-white px-4 py-2 rounded-xl text-xs font-black shadow-lg shadow-red-200 uppercase tracking-widest">Trigger Production</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InventoryControl;
