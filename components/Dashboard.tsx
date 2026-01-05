
import React from 'react';
import { UserRole } from '../types';
import { PRODUCTS } from '../constants';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell } from 'recharts';
// Added Factory to the imports below
import { 
  TrendingUp, 
  Users, 
  Package, 
  AlertCircle, 
  ShoppingBag, 
  ArrowRight, 
  FlaskConical, 
  CheckCircle2, 
  Clock, 
  Truck,
  Activity,
  Droplets,
  Zap,
  CreditCard,
  History,
  Award,
  Wallet,
  Settings,
  MapPin,
  Factory
} from 'lucide-react';

const data = [
  { name: 'Mon', sales: 4000, orders: 24, stock: 2400 },
  { name: 'Tue', sales: 3000, orders: 13, stock: 2210 },
  { name: 'Wed', sales: 2000, orders: 98, stock: 2290 },
  { name: 'Thu', sales: 2780, orders: 39, stock: 2000 },
  { name: 'Fri', sales: 1890, orders: 48, stock: 2181 },
  { name: 'Sat', sales: 2390, orders: 38, stock: 2500 },
  { name: 'Sun', sales: 3490, orders: 43, stock: 2100 },
];

interface DashboardProps {
  role: UserRole;
  setActiveTab: (tab: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ role, setActiveTab }) => {
  switch (role) {
    case UserRole.OWNER:
      return <OwnerDashboard setActiveTab={setActiveTab} />;
    case UserRole.STAFF:
      return <StaffDashboard setActiveTab={setActiveTab} />;
    case UserRole.SUPPLIER:
      return <SupplierDashboard setActiveTab={setActiveTab} />;
    case UserRole.RETAILER:
      return <RetailerDashboard setActiveTab={setActiveTab} />;
    case UserRole.CUSTOMER:
      return <CustomerDashboard setActiveTab={setActiveTab} />;
    default:
      return <OwnerDashboard setActiveTab={setActiveTab} />;
  }
};

/* --- OWNER DASHBOARD --- */
const OwnerDashboard: React.FC<{ setActiveTab: (tab: string) => void }> = ({ setActiveTab }) => (
  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard title="Total Revenue" value="₹2,45,000" trend="+12.5%" icon={TrendingUp} color="blue" />
      <StatCard title="Active Retailers" value="156" trend="+3" icon={Users} color="indigo" />
      <StatCard title="Live Orders" value="28" trend="-5" icon={ShoppingBag} color="amber" />
      <StatCard title="Critical Stock" value="3 SKU" trend="Alert" icon={AlertCircle} color="red" />
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
          <Activity size={18} className="text-red-600" /> Revenue Growth
        </h3>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
              <Tooltip contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}} />
              <Area type="monotone" dataKey="sales" stroke="#ef4444" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold text-gray-800">Top Sales Routes</h3>
          <button onClick={() => setActiveTab('planning')} className="p-2 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"><ArrowRight size={18}/></button>
        </div>
        <div className="space-y-4">
          {['West Zone', 'Industrial Hub', 'Downtown Area'].map((route, i) => (
            <div key={route} className="p-4 bg-gray-50 rounded-2xl flex items-center justify-between">
              <span className="font-bold text-gray-700">{route}</span>
              <span className="text-red-700 font-black">₹{45000 - i * 12000}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

/* --- STAFF DASHBOARD --- */
const StaffDashboard: React.FC<{ setActiveTab: (tab: string) => void }> = ({ setActiveTab }) => (
  <div className="space-y-8 animate-in fade-in duration-500">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <StatCard title="Active Batches" value="04" trend="On Schedule" icon={Factory} color="blue" />
      <StatCard title="QC Lab Clearance" value="98%" trend="+2% Accuracy" icon={FlaskConical} color="indigo" />
      <StatCard title="Pending Logistics" value="12 Orders" trend="Action Required" icon={Truck} color="amber" />
    </div>
    
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
      <div className="flex justify-between items-center mb-8">
        <h3 className="text-xl font-bold italic uppercase">Live Production Pipeline</h3>
        <button onClick={() => setActiveTab('planning')} className="px-6 py-2 bg-slate-900 text-white rounded-2xl text-xs font-black hover:bg-black transition-all">Planning Room</button>
      </div>
      <div className="space-y-6">
        {[
          { id: 'B203', label: 'Alkaline 750ml', progress: 85, status: 'Bottling' },
          { id: 'B204', label: 'Mineral 1L', progress: 40, status: 'Purification' },
          { id: 'B205', label: 'Mineral 250ml', progress: 10, status: 'Queue' },
        ].map(batch => (
          <div key={batch.id} className="group relative">
             <div className="flex justify-between items-center mb-2">
               <div className="flex items-center gap-3">
                 <span className="bg-red-700 text-white text-[10px] font-black px-2 py-0.5 rounded">{batch.id}</span>
                 <span className="font-bold text-gray-800">{batch.label}</span>
               </div>
               <span className="text-xs font-bold text-slate-500 uppercase">{batch.status} — {batch.progress}%</span>
             </div>
             <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
               <div className="h-full bg-red-700 rounded-full transition-all duration-1000" style={{width: `${batch.progress}%`}}></div>
             </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

/* --- SUPPLIER DASHBOARD --- */
const SupplierDashboard: React.FC<{ setActiveTab: (tab: string) => void }> = ({ setActiveTab }) => (
  <div className="space-y-8 animate-in fade-in duration-500">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <StatCard title="Daily Earnings" value="₹1,850" trend="+₹300 Tips" icon={Wallet} color="blue" />
      <StatCard title="Trips Completed" value="08/12" trend="4 Remaining" icon={MapPin} color="indigo" />
      <StatCard title="Driver Rating" value="4.92" trend="Top 10%" icon={Award} color="amber" />
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
       <div className="bg-slate-900 p-8 rounded-3xl text-white shadow-xl relative overflow-hidden">
         <Truck className="absolute -right-4 -bottom-4 opacity-10" size={120} />
         <h3 className="text-xl font-bold mb-6 italic uppercase tracking-wider">Active Route: West Circuit</h3>
         <div className="space-y-6 relative z-10">
           {[
             { time: '10:00 AM', loc: 'Downtown Retailers', status: 'Completed' },
             { time: '11:30 AM', loc: 'Industrial Area Phase 2', status: 'In Progress' },
             { time: '01:00 PM', loc: 'North Suburbs', status: 'Upcoming' },
           ].map((stop, i) => (
             <div key={i} className="flex items-start gap-4">
               <div className="flex flex-col items-center">
                 <div className={`w-3 h-3 rounded-full ${stop.status === 'Completed' ? 'bg-green-500' : stop.status === 'In Progress' ? 'bg-amber-500' : 'bg-slate-700'}`}></div>
                 {i !== 2 && <div className="w-0.5 h-10 bg-slate-800"></div>}
               </div>
               <div>
                 <p className="text-xs font-bold text-slate-500">{stop.time}</p>
                 <p className="font-bold">{stop.loc}</p>
                 <span className={`text-[10px] font-black uppercase ${stop.status === 'Completed' ? 'text-green-500' : 'text-amber-500'}`}>{stop.status}</span>
               </div>
             </div>
           ))}
         </div>
         <button onClick={() => setActiveTab('delivery')} className="w-full mt-8 py-4 bg-red-700 hover:bg-red-800 rounded-2xl font-black uppercase tracking-widest transition-all">Go to Live Map</button>
       </div>
       <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
         <h3 className="text-lg font-bold text-gray-800 mb-6">Performance Metrics</h3>
         <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
                <Tooltip contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}} />
                <Bar dataKey="orders" fill="#b91c1c" radius={[4, 4, 0, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
         </div>
       </div>
    </div>
  </div>
);

/* --- RETAILER DASHBOARD --- */
const RetailerDashboard: React.FC<{ setActiveTab: (tab: string) => void }> = ({ setActiveTab }) => (
  <div className="space-y-8 animate-in fade-in duration-500">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <StatCard title="Credit Available" value="₹1,25,000" trend="Next Due: Oct 30" icon={CreditCard} color="blue" />
      <StatCard title="Active Offers" value="03 Live" trend="Save up to 15%" icon={Zap} color="indigo" />
      <StatCard title="Partnership Tier" value="Gold Member" trend="+5% Loyalty" icon={Award} color="amber" />
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-xl font-bold italic uppercase tracking-tighter">Your Purchase Analytics</h3>
          <button onClick={() => setActiveTab('shop')} className="text-red-700 font-bold text-sm flex items-center gap-1 hover:underline">New Order <ArrowRight size={14}/></button>
        </div>
        <div className="h-[250px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <Tooltip />
              <Area type="monotone" dataKey="sales" stroke="#1e3a8a" fill="#1e3a8a10" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="bg-slate-900 p-8 rounded-3xl text-white">
        <h3 className="text-lg font-bold mb-6">Recent Deliveries</h3>
        <div className="space-y-4">
          {[
            { id: 'WAT-441', date: 'Oct 22', amt: '₹12,400', status: 'Delivered' },
            { id: 'WAT-438', date: 'Oct 18', amt: '₹8,900', status: 'Delivered' },
            { id: 'WAT-430', date: 'Oct 12', amt: '₹15,200', status: 'Delivered' },
          ].map(order => (
            <div key={order.id} className="p-4 bg-white/5 rounded-2xl flex justify-between items-center hover:bg-white/10 transition-colors cursor-pointer border border-white/5">
              <div>
                <p className="font-bold">{order.id}</p>
                <p className="text-[10px] text-slate-400">{order.date}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-red-500">{order.amt}</p>
                <span className="text-[8px] font-black uppercase tracking-widest text-green-500">{order.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

/* --- CUSTOMER DASHBOARD --- */
const CustomerDashboard: React.FC<{ setActiveTab: (tab: string) => void }> = ({ setActiveTab }) => (
  <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500">
    <div className="flex items-center justify-between">
      <h2 className="text-3xl font-black text-slate-900 italic uppercase">Welcome back, Traveler</h2>
      <div className="bg-blue-600 text-white px-4 py-2 rounded-2xl flex items-center gap-2 font-bold text-sm shadow-lg shadow-blue-100">
        <Droplets size={16} fill="white" /> 1,240 Drops
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {/* Hydration Widget */}
      <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm flex flex-col justify-between group">
        <div>
          <h3 className="text-lg font-bold text-slate-800 mb-2 flex items-center gap-2">
            <Droplets className="text-blue-500" size={20} /> Hydration Goal
          </h3>
          <p className="text-sm text-slate-400 font-medium">You've reached 65% of your daily intake!</p>
        </div>
        <div className="mt-8 relative flex items-center justify-center">
           <div className="w-32 h-32 rounded-full border-8 border-slate-50 flex items-center justify-center relative">
             <div className="absolute inset-0 rounded-full border-8 border-blue-500 border-t-transparent animate-spin-slow"></div>
             <p className="text-2xl font-black text-slate-900">1.8 <span className="text-xs text-slate-400">L</span></p>
           </div>
        </div>
        <button className="mt-8 py-3 bg-blue-50 text-blue-600 rounded-2xl font-bold text-sm hover:bg-blue-100 transition-colors">Log Water Intake</button>
      </div>

      {/* Quick Order */}
      <div className="bg-red-700 p-8 rounded-[2.5rem] text-white shadow-xl flex flex-col justify-between relative overflow-hidden group">
        <ShoppingBag className="absolute -right-6 -bottom-6 opacity-10 group-hover:scale-110 transition-transform" size={140} />
        <div className="relative z-10">
          <h3 className="text-xl font-bold mb-2 flex items-center gap-2 uppercase tracking-widest italic">One-Tap Refill</h3>
          <p className="text-red-100 text-sm opacity-80 mb-6">Last ordered: Alkaline 750ml (Box of 12)</p>
          <div className="bg-white/10 p-4 rounded-2xl border border-white/20 mb-6">
             <p className="text-[10px] font-black uppercase tracking-widest mb-1 text-red-200">Reorder Item</p>
             <p className="font-bold">Alkaline Water 750ml</p>
             <p className="text-xl font-black mt-1">₹540.00</p>
          </div>
        </div>
        <button onClick={() => setActiveTab('shop')} className="relative z-10 w-full py-4 bg-white text-red-700 rounded-2xl font-black uppercase tracking-[0.2em] shadow-2xl transition-transform active:scale-95">Reorder Now</button>
      </div>

      {/* Loyalty/Rewards */}
      <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white shadow-xl flex flex-col justify-between overflow-hidden">
        <div className="flex justify-between items-start mb-4">
           <div>
             <h3 className="text-lg font-bold mb-1 flex items-center gap-2 uppercase tracking-widest italic">
               <Award className="text-amber-500" size={20} /> Rewards
             </h3>
             <p className="text-xs text-slate-400">12 more drops to next reward</p>
           </div>
        </div>
        <div className="space-y-4">
           {[
             { label: 'Free 5L Bottle', cost: 1500, has: 1240 },
             { label: '15% Off Discount', cost: 800, has: 1240 },
           ].map((reward, i) => (
             <div key={i} className="p-3 bg-white/5 rounded-xl border border-white/5">
                <div className="flex justify-between text-[10px] font-bold mb-1">
                  <span>{reward.label}</span>
                  <span className={reward.has >= reward.cost ? 'text-green-500' : 'text-slate-500'}>{reward.has}/{reward.cost}</span>
                </div>
                <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                   <div className="h-full bg-amber-500" style={{width: `${Math.min(100, (reward.has/reward.cost)*100)}%`}}></div>
                </div>
             </div>
           ))}
        </div>
        <button className="mt-8 py-3 bg-white/5 border border-white/10 rounded-2xl font-bold text-sm hover:bg-white/10 transition-colors">Browse Marketplace</button>
      </div>
    </div>
    
    {/* Recent Activity Mini-Section */}
    <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
       <div className="flex justify-between items-center mb-6">
         <h3 className="font-black text-slate-900 uppercase italic tracking-widest flex items-center gap-2">
           <History size={18} className="text-slate-400" /> Recent Activity
         </h3>
       </div>
       <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
             <div className="flex items-center gap-4">
               <div className="p-3 bg-green-50 text-green-600 rounded-xl"><Package size={20}/></div>
               <div>
                 <p className="text-sm font-bold">Order Delivered</p>
                 <p className="text-xs text-slate-400">Your Alkaline Water has been placed at your door.</p>
               </div>
             </div>
             <span className="text-[10px] font-bold text-slate-400 uppercase">2h ago</span>
          </div>
       </div>
    </div>
  </div>
);

const StatCard: React.FC<{ title: string; value: string; trend: string; icon: any; color: string }> = ({ title, value, trend, icon: Icon, color }) => {
  const colorMap: Record<string, string> = {
    blue: 'text-blue-600 bg-blue-50',
    indigo: 'text-indigo-600 bg-indigo-50',
    amber: 'text-amber-600 bg-amber-50',
    red: 'text-red-600 bg-red-50',
  };
  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-all hover:-translate-y-1 cursor-default group">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-2xl transition-transform group-hover:scale-110 ${colorMap[color]}`}>
          <Icon size={24} />
        </div>
        <span className={`text-xs font-bold px-2 py-1 rounded-full ${trend.includes('+') || trend.includes('Schedule') || trend.includes('Top') ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
          {trend}
        </span>
      </div>
      <h4 className="text-sm text-gray-500 font-medium tracking-widest text-[10px] uppercase">{title}</h4>
      <p className="text-2xl font-black text-gray-900 mt-1 tracking-tighter">{value}</p>
    </div>
  );
};

export default Dashboard;
