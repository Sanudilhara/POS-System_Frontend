import React from 'react';
import { 
  TrendingUp, Users, ShoppingCart, Wallet, 
  ArrowUpRight, ArrowDownRight, Package, Box, BarChart3, CreditCard, Clock, Activity 
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend
} from 'recharts';

const revenueData = [
  { name: 'Mon', current: 4000, previous: 2400 },
  { name: 'Tue', current: 3000, previous: 1398 },
  { name: 'Wed', current: 5200, previous: 4800 },
  { name: 'Thu', current: 4900, previous: 3800 },
  { name: 'Fri', current: 6300, previous: 4300 },
  { name: 'Sat', current: 7100, previous: 5100 },
  { name: 'Sun', current: 6800, previous: 4900 },
];

const stats = [
  { name: 'Total Revenue', value: '$45,231.89', trend: '+20.1%', isPositive: true, icon: Wallet, bgColor: 'bg-blue-500', iconColor: 'text-white' },
  { name: 'Invoices Issued', value: '356', trend: '+12.5%', isPositive: true, icon: ShoppingCart, bgColor: 'bg-indigo-500', iconColor: 'text-white' },
  { name: 'Walk-ins Today', value: '1,204', trend: '-2.4%', isPositive: false, icon: Users, bgColor: 'bg-rose-500', iconColor: 'text-white' },
  { name: 'Active Inventory', value: '8,432', trend: '+8.4%', isPositive: true, icon: Package, bgColor: 'bg-emerald-500', iconColor: 'text-white' },
];

export const Dashboard = () => {
  return (
    <div className="space-y-6 flex flex-col w-full bg-gray-50/50 min-h-[calc(100vh-80px)] p-2 md:p-6 pb-6">
      
      {/* Dynamic Welcome Banner */}
      <div className="relative overflow-hidden bg-linear-to-r from-blue-900 via-indigo-800 to-blue-700 rounded-2xl p-8 shadow-lg shadow-blue-900/20 text-white w-full">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-white opacity-5 blur-2xl"></div>
        <div className="absolute bottom-0 right-32 -mb-24 w-48 h-48 rounded-full bg-blue-500 opacity-20 blur-xl"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-blue-500/30 text-blue-100 text-xs font-bold px-2 py-1 rounded-md tracking-wider uppercase border border-blue-400/30">
                Live Overview
              </span>
              <span className="text-sm font-medium text-blue-200 hidden sm:inline-flex items-center">
                 <Clock className="w-3.5 h-3.5 mr-1" /> Today
              </span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight mb-1 drop-shadow-sm">Welcome back, Admin 👋</h1>
            <p className="text-blue-200 font-medium">Here's your store's massive real-time performance summary.</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
             <button className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-5 py-2.5 rounded-xl text-sm font-bold transition-all shadow-sm backdrop-blur-md active:scale-95 flex items-center justify-center">
               <Activity className="w-4 h-4 mr-2" />
               View Live Feed
             </button>
             <button className="bg-white text-blue-900 hover:bg-gray-50 px-5 py-2.5 rounded-xl text-sm font-bold shadow-md transition-all active:scale-95 flex items-center justify-center">
               <BarChart3 className="w-4 h-4 mr-2" />
               Download Report
             </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group cursor-default relative overflow-hidden">
            <div className={`absolute top-0 right-0 w-24 h-24 rounded-bl-full opacity-10 transition-transform duration-500 group-hover:scale-110 ${stat.bgColor}`}></div>
            <div className="flex items-center justify-between mb-4 relative z-10">
              <div className={`p-3.5 rounded-xl shadow-sm ${stat.bgColor}`}>
                <stat.icon className={`h-6 w-6 ${stat.iconColor}`} />
              </div>
              <div className={`flex items-center space-x-1 text-[13px] font-bold px-2.5 py-1 rounded-full ${stat.isPositive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                <span>{stat.trend}</span>
                {stat.isPositive ? <ArrowUpRight className="h-4 w-4 stroke-[3]" /> : <ArrowDownRight className="h-4 w-4 stroke-[3]" />}
              </div>
            </div>
            <div className="relative z-10">
              <h3 className="text-sm font-semibold text-gray-500 mb-1">{stat.name}</h3>
              <p className="text-3xl font-extrabold text-gray-900 tracking-tight">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Charts & Tables Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Dynamic Recharts Visualization */}
        <div className="lg:col-span-2 bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Revenue Analytics</h2>
              <p className="text-xs text-gray-500 font-medium mt-0.5">Current vs Previous Week Performance</p>
            </div>
            <select className="bg-gray-50 border border-gray-200 text-gray-700 text-xs font-semibold rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2 cursor-pointer outline-none">
              <option>Last 7 Days</option>
              <option>This Month</option>
              <option>This Year</option>
            </select>
          </div>
          
          <div className="w-full h-[320px] flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorCurrent" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorPrevious" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#9ca3af" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#9ca3af" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} tickFormatter={(value) => `$${value}`} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', fontWeight: '600' }}
                  itemStyle={{ fontSize: '14px' }}
                />
                <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: '13px', fontWeight: '600', color: '#4b5563' }} />
                <Area type="monotone" dataKey="current" name="This Week" stroke="#2563eb" strokeWidth={4} fillOpacity={1} fill="url(#colorCurrent)" activeDot={{ r: 6, strokeWidth: 0, fill: '#1d4ed8' }} />
                <Area type="monotone" dataKey="previous" name="Last Week" stroke="#9ca3af" strokeWidth={3} strokeDasharray="5 5" fillOpacity={1} fill="url(#colorPrevious)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Side Column */}
        <div className="flex flex-col gap-6">
          
          {/* Top Products Module */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-center mb-5">
              <h2 className="text-lg font-bold text-gray-900">Trending Items</h2>
              <button className="text-sm font-bold text-blue-600 hover:text-blue-800">View All</button>
            </div>
            <div className="space-y-4">
              {[
                { name: 'Panadol 500mg (Paracetamol)', sales: '145 units', revenue: '$450', imgColor: 'bg-emerald-100 text-emerald-600' },
                { name: 'Amoxicillin 250mg Capsules', sales: '89 units', revenue: '$320', imgColor: 'bg-indigo-100 text-indigo-600' },
                { name: 'Surgical Face Masks (50pk)', sales: '64 units', revenue: '$180', imgColor: 'bg-cyan-100 text-cyan-600' },
              ].map((product, idx) => (
                <div key={idx} className="flex items-center gap-4 group cursor-pointer p-2 -mx-2 rounded-xl hover:bg-gray-50 transition-colors">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold shrink-0 ${product.imgColor}`}>
                    <Box size={24} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-gray-900 truncate group-hover:text-blue-600 transition-colors">{product.name}</p>
                    <p className="text-xs text-gray-500 font-medium">{product.sales} sold today</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-extrabold text-gray-900">{product.revenue}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions Restyled */}
          <div className="bg-linear-to-b from-gray-900 to-gray-800 border-none rounded-2xl p-6 shadow-xl text-white flex-1 relative overflow-hidden">
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-32 h-32 bg-white opacity-5 rounded-full blur-xl"></div>
            
            <h2 className="text-lg font-bold text-white mb-5 relative z-10 flex items-center">
               <TrendingUp className="w-5 h-5 mr-2 text-rose-400" /> Quick Launch
            </h2>
            <div className="grid grid-cols-2 gap-3 relative z-10">
              <button className="bg-white/10 hover:bg-white/20 border border-white/10 w-full px-4 py-4 rounded-xl flex flex-col items-center justify-center gap-2 transition-all active:scale-95 group">
                 <ShoppingCart className="w-6 h-6 text-blue-400 group-hover:scale-110 transition-transform" />
                 <span className="text-xs font-bold tracking-tight">New POS Sale</span>
              </button>
              <button className="bg-white/10 hover:bg-white/20 border border-white/10 w-full px-4 py-4 rounded-xl flex flex-col items-center justify-center gap-2 transition-all active:scale-95 group">
                 <Package className="w-6 h-6 text-purple-400 group-hover:scale-110 transition-transform" />
                 <span className="text-xs font-bold tracking-tight">Add Product</span>
              </button>
              <button className="bg-white/10 hover:bg-white/20 border border-white/10 w-full px-4 py-4 rounded-xl flex flex-col items-center justify-center gap-2 transition-all active:scale-95 group">
                 <Users className="w-6 h-6 text-emerald-400 group-hover:scale-110 transition-transform" />
                 <span className="text-xs font-bold tracking-tight">New Provider</span>
              </button>
              <button className="bg-white/10 hover:bg-white/20 border border-white/10 w-full px-4 py-4 rounded-xl flex flex-col items-center justify-center gap-2 transition-all active:scale-95 group">
                 <CreditCard className="w-6 h-6 text-rose-400 group-hover:scale-110 transition-transform" />
                 <span className="text-xs font-bold tracking-tight">Transactions</span>
              </button>
            </div>
          </div>

        </div>
      </div>
      
      {/* Recent Activity Table at Bottom */}
      <div className="w-full bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
        <div className="flex justify-between items-center mb-5">
           <h2 className="text-lg font-bold text-gray-900">Recent Transactions</h2>
           <button className="text-sm font-bold bg-gray-50 text-gray-600 hover:bg-gray-100 px-4 py-1.5 rounded-lg border border-gray-200 transition-colors">Filter Logs</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left whitespace-nowrap">
            <thead className="text-xs text-gray-500 bg-gray-50 uppercase font-bold border-b border-gray-100">
              <tr>
                <th className="px-5 py-3 rounded-tl-xl">Invoice Ref</th>
                <th className="px-5 py-3">Customer Profile</th>
                <th className="px-5 py-3">Date & Time</th>
                <th className="px-5 py-3 text-right">Method</th>
                <th className="px-5 py-3 text-right">Amount</th>
                <th className="px-5 py-3 rounded-tr-xl text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                { id: '#INV-001292', customer: 'Walk-in Customer', date: 'Today, 2:45 PM', method: 'Cash', total: '$120.50', status: 'Completed', sColor: 'bg-emerald-100 text-emerald-700' },
                { id: '#INV-001291', customer: 'Dr. Sarah Jenkins', date: 'Today, 1:12 PM', method: 'Card', total: '$45.00', status: 'Completed', sColor: 'bg-emerald-100 text-emerald-700' },
                { id: '#INV-001290', customer: 'Michael Chen', date: 'Today, 11:30 AM', method: 'Credit', total: '$342.99', status: 'Pending', sColor: 'bg-amber-100 text-amber-700' },
                { id: '#INV-001289', customer: 'Walk-in Customer', date: 'Yesterday, 5:20 PM', method: 'Cash', total: '$12.00', status: 'Completed', sColor: 'bg-emerald-100 text-emerald-700' },
              ].map((row, idx) => (
                <tr key={idx} className="hover:bg-blue-50/40 transition-colors group cursor-default">
                  <td className="px-5 py-3.5 font-bold text-blue-600">{row.id}</td>
                  <td className="px-5 py-3.5 font-medium text-gray-900">{row.customer}</td>
                  <td className="px-5 py-3.5 text-gray-500 text-xs font-semibold">{row.date}</td>
                  <td className="px-5 py-3.5 text-right font-medium text-gray-600">{row.method}</td>
                  <td className="px-5 py-3.5 text-right font-extrabold text-gray-900">{row.total}</td>
                  <td className="px-5 py-3.5 text-center">
                    <span className={`px-3 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase ${row.sColor}`}>
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
