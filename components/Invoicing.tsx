
import React, { useState } from 'react';
import { PRODUCTS, GST_RATE } from '../constants';
import { Download, FileText, Plus, Trash2 } from 'lucide-react';

interface InvoicingProps {
  setInvoiceData: (data: any) => void;
  setActiveTab: (tab: string) => void;
}

const Invoicing: React.FC<InvoicingProps> = ({ setInvoiceData, setActiveTab }) => {
  const [selectedCustomer, setSelectedCustomer] = useState('');
  const [items, setItems] = useState<{ productId: string; quantity: number }[]>([]);
  const [editableGstRate, setEditableGstRate] = useState<number>(GST_RATE);

  const addItem = () => setItems([...items, { productId: PRODUCTS[0].id, quantity: 1 }]);
  const removeItem = (idx: number) => setItems(items.filter((_, i) => i !== idx));

  const subtotal = items.reduce((acc, item) => {
    const p = PRODUCTS.find(pr => pr.id === item.productId);
    return acc + (p?.basePrice || 0) * item.quantity;
  }, 0);

  const cgst = (subtotal * editableGstRate) / 2;
  const sgst = (subtotal * editableGstRate) / 2;
  const total = subtotal + cgst + sgst;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <FileText className="text-red-700" /> New Tax Invoice
            </h3>
            <span className="bg-red-50 text-red-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              Draft #INV-2024-001
            </span>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-8">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase">Customer / Retailer</label>
              <select 
                className="w-full bg-gray-50 border-none rounded-xl p-4 focus:ring-2 ring-red-200 outline-none"
                value={selectedCustomer}
                onChange={(e) => setSelectedCustomer(e.target.value)}
              >
                <option value="">Select Customer Master</option>
                <option>Aman Grocery Stores (Retailer)</option>
                <option>Healthy Life Gym (Direct)</option>
                <option>City Supply Chain (Supplier)</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase">Invoice Date</label>
              <input type="date" className="w-full bg-gray-50 border-none rounded-xl p-4 focus:ring-2 ring-red-200 outline-none" />
            </div>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-12 gap-4 text-xs font-bold text-gray-400 uppercase px-4">
              <div className="col-span-6">Product / SKU</div>
              <div className="col-span-2">Qty</div>
              <div className="col-span-2">Price</div>
              <div className="col-span-2">Total</div>
            </div>
            {items.map((item, idx) => {
              const p = PRODUCTS.find(pr => pr.id === item.productId);
              return (
                <div key={idx} className="grid grid-cols-12 gap-4 items-center bg-gray-50 p-4 rounded-2xl group relative">
                  <div className="col-span-6">
                    <select 
                      className="w-full bg-transparent border-none outline-none font-semibold text-gray-800"
                      value={item.productId}
                      onChange={(e) => {
                        const newItems = [...items];
                        newItems[idx].productId = e.target.value;
                        setItems(newItems);
                      }}
                    >
                      {PRODUCTS.map(p => <option key={p.id} value={p.id}>{p.name} - {p.size}</option>)}
                    </select>
                  </div>
                  <div className="col-span-2">
                    <input 
                      type="number" 
                      className="w-full bg-transparent border-none outline-none font-semibold"
                      value={item.quantity}
                      onChange={(e) => {
                        const newItems = [...items];
                        newItems[idx].quantity = parseInt(e.target.value) || 0;
                        setItems(newItems);
                      }}
                    />
                  </div>
                  <div className="col-span-2 font-mono text-gray-600">₹{p?.basePrice}</div>
                  <div className="col-span-2 font-bold text-right pr-4">₹{(p?.basePrice || 0) * item.quantity}</div>
                  <button 
                    onClick={() => removeItem(idx)}
                    className="absolute -right-2 top-1/2 -translate-y-1/2 p-2 bg-white text-red-500 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              );
            })}
          </div>

          <button 
            onClick={addItem}
            className="mt-6 flex items-center gap-2 text-sm font-bold text-red-700 hover:text-red-800"
          >
            <Plus size={18} /> Add Line Item
          </button>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-xl">
          <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">Tax Summary</h4>
          <div className="space-y-4">
            {/* Placeholder for permission checking */}
            {true && ( // In a real app, replace `true` with a permission check (e.g., user.role === 'owner' || user.role === 'staff')
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase">GST Rate (%)</label>
                <input
                  type="number"
                  step="0.01"
                  className="w-full bg-slate-800 border-none rounded-xl p-3 focus:ring-2 ring-red-200 outline-none text-white font-mono"
                  value={(editableGstRate * 100).toFixed(2)}
                  onChange={(e) => setEditableGstRate(parseFloat(e.target.value) / 100 || 0)}
                />
              </div>
            )}
            <div className="flex justify-between items-center text-slate-300">
              <span>Subtotal</span>
              <span className="font-mono">₹{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center text-slate-300">
              <span>CGST ({ (editableGstRate * 100 / 2).toFixed(0) }%)</span>
              <span className="font-mono">₹{cgst.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center text-slate-300">
              <span>SGST ({ (editableGstRate * 100 / 2).toFixed(0) }%)</span>
              <span className="font-mono">₹{sgst.toFixed(2)}</span>
            </div>
            <div className="pt-4 mt-4 border-t border-slate-800 flex justify-between items-end">
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase">Grand Total</span>
                <p className="text-3xl font-black">₹{total.toFixed(2)}</p>
              </div>
            </div>
          </div>
          <button 
            onClick={() => {
              setInvoiceData({
                selectedCustomer,
                items,
                subtotal,
                cgst,
                sgst,
                total,
                editableGstRate,
              });
              setActiveTab('invoice-pdf');
            }}
            className="w-full mt-8 bg-red-700 hover:bg-red-800 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all"
          >
            <Download size={20} /> Generate PDF Invoice
          </button>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
          <h4 className="font-bold text-gray-800 mb-4">Invoicing History</h4>
          <div className="space-y-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex justify-between items-center p-3 hover:bg-gray-50 rounded-xl transition-colors cursor-pointer">
                <div>
                  <p className="text-sm font-bold">INV-2024-00{i}</p>
                  <p className="text-xs text-gray-400">12 Oct 2024</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-gray-800">₹1,250</p>
                  <span className="text-[10px] bg-green-50 text-green-600 px-2 py-0.5 rounded-full font-bold">PAID</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Invoicing;
