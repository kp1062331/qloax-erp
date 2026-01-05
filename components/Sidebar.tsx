
import React from 'react';
import { UserRole } from '../types';
import { 
  LayoutDashboard, 
  FileText, 
  FlaskConical, 
  ShoppingCart, 
  Package, 
  Truck, 
  Factory, 
  Settings,
  LogOut,
  Zap
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  role: UserRole;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, activeTab, setActiveTab, role }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: [UserRole.OWNER, UserRole.STAFF, UserRole.SUPPLIER, UserRole.RETAILER, UserRole.CUSTOMER] },
    { id: 'invoicing', label: 'GST Invoicing', icon: FileText, roles: [UserRole.OWNER, UserRole.STAFF] },
    { id: 'qc', label: 'QC Lab Reports', icon: FlaskConical, roles: [UserRole.OWNER, UserRole.STAFF] },
    { id: 'orders', label: 'Order Dashboard', icon: Package, roles: [UserRole.OWNER, UserRole.STAFF] },
    { id: 'shop', label: 'Shop / Ordering', icon: ShoppingCart, roles: [UserRole.CUSTOMER, UserRole.RETAILER, UserRole.OWNER] },
    { id: 'delivery', label: 'Delivery Portal', icon: Truck, roles: [UserRole.SUPPLIER, UserRole.OWNER] },
    { id: 'inventory', label: 'Inventory Control', icon: Settings, roles: [UserRole.OWNER, UserRole.STAFF] },
    { id: 'planning', label: 'Mfg. Planning', icon: Factory, roles: [UserRole.OWNER, UserRole.STAFF] },
  ];

  const filteredItems = menuItems.filter(item => item.roles.includes(role));

  if (!isOpen) return null;

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 h-screen fixed left-0 top-0 z-50 flex flex-col shadow-2xl transition-transform transform">
      <div className="p-6 border-b border-slate-800 flex items-center gap-3">
        <div className="w-10 h-10 bg-red-700 rounded-lg flex items-center justify-center font-bold text-white text-2xl">Q</div>
        <span className="text-2xl font-black tracking-tighter text-white uppercase italic">QLOAX</span>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        {filteredItems.map(item => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
              activeTab === item.id 
                ? 'bg-red-700 text-white shadow-lg' 
                : 'hover:bg-slate-800 hover:text-white'
            }`}
          >
            <item.icon size={18} />
            {item.label}
          </button>
        ))}
        
        {/* Special Offer Highlight */}
        { (role === UserRole.CUSTOMER || role === UserRole.RETAILER) && (
          <div className="mt-8 p-4 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl text-white">
            <div className="flex items-center gap-2 mb-2">
              <Zap size={16} fill="white" />
              <span className="text-xs font-bold uppercase">Route Deal</span>
            </div>
            <p className="text-xs leading-relaxed opacity-90">Capacity available on your route! Save 15% on bulk orders today.</p>
          </div>
        )}
      </nav>

      <div className="p-6 border-t border-slate-800">
        <button className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium hover:text-white transition-colors">
          <LogOut size={18} />
          Sign Out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
