
import React, { useState } from 'react';
import { UserRole } from '../types';
import { CheckCircle, XCircle, Clock, Truck, MoreHorizontal } from 'lucide-react';

const OrderManagement: React.FC<{ role: UserRole, setActiveTab: (tab: string) => void }> = ({ role, setActiveTab }) => {
  const [orders, setOrders] = useState([
    { id: 'ORD-1021', customer: 'Healthy Life Gym', type: 'Direct', items: 5, total: '₹1,250', status: 'Pending', date: '2 min ago' },
    { id: 'ORD-1020', customer: 'Aman Grocery', type: 'Retailer', items: 25, total: '₹8,400', status: 'Approved', date: '1 hour ago' },
    { id: 'ORD-1019', customer: 'City Express', type: 'Supplier', items: 100, total: '₹28,000', status: 'Out for Delivery', date: '3 hours ago' },
    { id: 'ORD-1018', customer: 'John Doe', type: 'Customer', items: 2, total: '₹90', status: 'Delivered', date: 'Yesterday' },
  ]);

  const [selectedOrder, setSelectedOrder] = useState<any>(null); // State to hold the selected order for detailed view

  const handleViewDetails = (order: any) => {
    setSelectedOrder(order);
  };

  const handleApproveOrder = (orderId: string) => {
    setOrders(prevOrders =>
      prevOrders.map(order =>
        order.id === orderId ? { ...order, status: 'Approved' } : order
      )
    );
    const approvedOrder = orders.find(order => order.id === orderId);
    if (approvedOrder) {
      handleViewDetails({ ...approvedOrder, status: 'Approved' });
    }
  };


  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h2 className="text-2xl font-black text-gray-900 uppercase italic">Centralized Order Dashboard</h2>
        <div className="flex gap-2">
          <button onClick={() => setActiveTab('bulk-export')} className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-bold shadow-sm">Bulk Export</button>
          <button onClick={() => setActiveTab('manual-entry')} className="px-4 py-2 bg-red-700 text-white rounded-xl text-sm font-bold shadow-lg shadow-red-100">Manual Entry</button>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-[10px] font-black text-gray-400 uppercase tracking-[0.15em] border-b border-gray-100">
                <th className="px-8 py-5">Order ID</th>
                <th className="px-8 py-5">Source / Customer</th>
                <th className="px-8 py-5">Items</th>
                <th className="px-8 py-5">Total Amount</th>
                <th className="px-8 py-5">Status</th>
                <th className="px-8 py-5">Time</th>
                <th className="px-8 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-sm">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50/50 group">
                  <td className="px-8 py-5 font-mono font-bold text-red-600">{order.id}</td>
                  <td className="px-8 py-5">
                    <p className="font-bold text-gray-900">{order.customer}</p>
                    <span className="text-[10px] font-bold text-gray-400 uppercase">{order.type}</span>
                  </td>
                  <td className="px-8 py-5 text-gray-600 font-medium">{order.items} SKU</td>
                  <td className="px-8 py-5 font-black text-gray-900">{order.total}</td>
                  <td className="px-8 py-5">
                    <StatusBadge status={order.status} />
                  </td>
                  <td className="px-8 py-5 text-gray-400">{order.date}</td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      {order.status === 'Pending' && (
                        <>
                          <button onClick={() => handleApproveOrder(order.id)} className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100" title="Approve">
                            <CheckCircle size={16} />
                          </button>
                          <button className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100" title="Reject">
                            <XCircle size={16} />
                          </button>
                        </>
                      )}
                      <button onClick={() => handleViewDetails(order)} className="p-2 bg-gray-50 text-gray-600 rounded-lg hover:bg-gray-100">
                        <MoreHorizontal size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-amber-50 border border-amber-100 p-6 rounded-3xl flex items-center gap-4">
        <div className="p-3 bg-amber-200 text-amber-800 rounded-2xl">
          <Clock size={24} />
        </div>
        <div className="flex-1">
          <h4 className="font-bold text-amber-900">Inventory Sync Alert</h4>
          <p className="text-sm text-amber-800 opacity-90">3 Pending orders are currently reserving 12% of your Alkaline Water stock. Complete approval to lock inventory.</p>
        </div>
        <button className="bg-amber-900 text-white px-5 py-2 rounded-xl text-sm font-bold">Review All</button>
      </div>

      {selectedOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-8 shadow-xl max-w-lg w-full relative">
            <button
              onClick={() => setSelectedOrder(null)}
              className="absolute top-4 right-4 p-2 bg-gray-100 rounded-full text-gray-600 hover:bg-gray-200"
              title="Close"
            >
              <XCircle size={20} />
            </button>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Order Details: {selectedOrder.id}</h3>
            <div className="space-y-3">
              <p className="text-gray-700"><span className="font-semibold">Customer:</span> {selectedOrder.customer}</p>
              <p className="text-gray-700"><span className="font-semibold">Type:</span> {selectedOrder.type}</p>
              <p className="text-gray-700"><span className="font-semibold">Items:</span> {selectedOrder.items} SKU</p>
              <p className="text-gray-700"><span className="font-semibold">Total:</span> {selectedOrder.total}</p>
              <p className="text-gray-700"><span className="font-semibold">Status:</span> <StatusBadge status={selectedOrder.status} /></p>
              <p className="text-gray-700"><span className="font-semibold">Time:</span> {selectedOrder.date}</p>
              {/* Add more detailed information here as needed */}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
  const styles: Record<string, string> = {
    'Pending': 'bg-blue-50 text-blue-600',
    'Approved': 'bg-indigo-50 text-indigo-600',
    'Out for Delivery': 'bg-amber-50 text-amber-600',
    'Delivered': 'bg-green-50 text-green-600',
  };
  const iconMap: Record<string, any> = {
    'Pending': Clock,
    'Approved': CheckCircle,
    'Out for Delivery': Truck,
    'Delivered': CheckCircle,
  };
  const Icon = iconMap[status];

  return (
    <span className={`flex items-center w-fit gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase ${styles[status]}`}>
      <Icon size={12} />
      {status}
    </span>
  );
};

export default OrderManagement;
