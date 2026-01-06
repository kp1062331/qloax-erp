
import React, { useState, useEffect } from 'react';
import { UserRole } from './types';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Invoicing from './components/Invoicing';
import QCManagement from './components/QCManagement';
import OrderManagement from './components/OrderManagement';
import InventoryControl from './components/InventoryControl';
import DeliveryPortal from './components/DeliveryPortal';
import OrderingSystem from './components/OrderingSystem';
import ManufacturingPlanning from './components/ManufacturingPlanning';
import BulkExport from './components/BulkExport';
import ManualEntry from './components/ManualEntry';
import OrderConfirmation from './components/OrderConfirmation';
import InvoicePdfDisplay from './components/InvoicePdfDisplay';
import { User, Menu, X, ShieldCheck } from 'lucide-react';

const App: React.FC = () => {
  const [currentRole, setCurrentRole] = useState<UserRole>(UserRole.OWNER);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [invoiceData, setInvoiceData] = useState<any>(null);
  const [lastPlacedOrder, setLastPlacedOrder] = useState<{ orderId: string; orderTotal: number; cart: Record<string, number> } | null>(null);

  // Custom setActiveTab to handle order confirmation data
  const handleSetActiveTab = (tab: string, orderDetails: { orderId: string; orderTotal: number; cart: Record<string, number> } | null = null) => {
    setActiveTab(tab);
    if (tab === 'order-confirmation' && orderDetails) {
      setLastPlacedOrder(orderDetails);
    } else {
      setLastPlacedOrder(null);
    }
  };

  // Set default tab on role change, but keep them on dashboard if they have one
  useEffect(() => {
    handleSetActiveTab('dashboard');
  }, [currentRole]);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard role={currentRole} setActiveTab={handleSetActiveTab} />;
      case 'invoicing': return <Invoicing setInvoiceData={setInvoiceData} setActiveTab={handleSetActiveTab} />;
      case 'invoice-pdf': return <InvoicePdfDisplay invoiceData={invoiceData} onBack={() => handleSetActiveTab('invoicing')} />;
      case 'qc': return <QCManagement />;
      case 'orders': return <OrderManagement role={currentRole} setActiveTab={handleSetActiveTab} />;
      case 'inventory': return <InventoryControl />;
      case 'delivery': return <DeliveryPortal />;
      case 'shop': return <OrderingSystem role={currentRole} setActiveTab={handleSetActiveTab} />;
      case 'planning': return <ManufacturingPlanning />;
      case 'bulk-export': return <BulkExport />;
      case 'manual-entry': return <ManualEntry />;
      case 'order-confirmation': return lastPlacedOrder ? (
        <OrderConfirmation 
          orderId={lastPlacedOrder.orderId} 
          orderTotal={lastPlacedOrder.orderTotal} 
          cart={lastPlacedOrder.cart}
          setActiveTab={handleSetActiveTab} 
        />
      ) : (
        <Dashboard role={currentRole} setActiveTab={handleSetActiveTab} /> // Fallback if no order data
      );
      default: return <Dashboard role={currentRole} setActiveTab={handleSetActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Mobile Menu Toggle */}
      <button 
        onClick={() => setSidebarOpen(!isSidebarOpen)}
        className="fixed top-4 left-4 z-50 p-2 bg-white rounded-md shadow-md lg:hidden"
      >
        {isSidebarOpen ? <X /> : <Menu />}
      </button>

      {/* Role Switcher Overlay */}
      <div className="fixed bottom-4 right-4 z-50 group">
        <div className="flex flex-col items-end gap-2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity">
          {Object.values(UserRole).map(role => (
            <button
              key={role}
              onClick={() => setCurrentRole(role)}
              className={`px-4 py-2 rounded-full text-sm font-medium shadow-lg transition-all ${
                currentRole === role ? 'bg-red-700 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {role}
            </button>
          ))}
        </div>
        <button className="p-4 bg-red-700 text-white rounded-full shadow-2xl flex items-center gap-2 transition-transform active:scale-95">
          <ShieldCheck size={20} />
          <span className="font-semibold">Switch Role</span>
        </button>
      </div>

      <Sidebar 
        isOpen={isSidebarOpen} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        role={currentRole} 
      />

      <main className={`flex-1 transition-all duration-300 ${isSidebarOpen ? 'lg:ml-64' : 'ml-0'}`}>
        <header className="bg-white border-b sticky top-0 z-40 px-8 py-4 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-gray-800 tracking-tight italic uppercase">QLOAX Command Center</h2>
            <p className="text-sm text-gray-500 flex items-center gap-1">
              <User size={14} /> Logged in as: <span className="font-semibold text-red-600">{currentRole}</span>
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <div className="flex items-center gap-2 justify-end">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <p className="text-xs font-semibold text-green-600 uppercase tracking-wider">System Live</p>
              </div>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Real-time Data Active</p>
            </div>
          </div>
        </header>

        <div className="p-4 lg:p-8">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
