import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { format, isToday, parseISO } from 'date-fns';
import { Package, IndianRupee, AlertTriangle, XOctagon, ShoppingBag, ArrowRight } from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import { useAppContext } from '../context/AppContext';

const COLORS = ['#4f46e5', '#818cf8', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#6366f1'];

const StatCard = ({ title, value, icon: Icon, colorClass, subtitle }) => (
  <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex items-start">
    <div className={`p-3 rounded-lg ${colorClass} mr-4`}>
      <Icon size={24} />
    </div>
    <div>
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <h3 className="text-2xl font-bold text-gray-900 mt-1">{value}</h3>
      {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
    </div>
  </div>
);

const Dashboard = () => {
  const { items, purchases, suppliers } = useAppContext();

  const stats = useMemo(() => {
    let stockValue = 0;
    let lowStockCount = 0;
    let outOfStockCount = 0;
    
    items.forEach(item => {
      stockValue += (item.currentStock * item.purchasePrice);
      if (item.currentStock <= 0) {
        outOfStockCount++;
      } else if (item.currentStock <= item.minStock) {
        lowStockCount++;
      }
    });

    const todaysPurchases = purchases
      .filter(p => isToday(parseISO(p.date)))
      .reduce((sum, p) => sum + p.total, 0);

    return {
      totalItems: items.length,
      stockValue,
      lowStockCount,
      outOfStockCount,
      todaysPurchases
    };
  }, [items, purchases]);

  const categoryData = useMemo(() => {
    const categoryCounts = {};
    items.forEach(item => {
      categoryCounts[item.category] = (categoryCounts[item.category] || 0) + 1;
    });
    return Object.entries(categoryCounts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [items]);

  const purchaseChartData = useMemo(() => {
    // Generate last 7 days data
    const data = {};
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      data[format(d, 'MMM dd')] = 0;
    }
    
    purchases.forEach(p => {
      const dateStr = format(parseISO(p.date), 'MMM dd');
      if (data[dateStr] !== undefined) {
        data[dateStr] += p.total;
      }
    });
    
    return Object.entries(data).map(([name, value]) => ({ name, value }));
  }, [purchases]);

  const lowStockItems = useMemo(() => {
    return items
      .filter(item => item.currentStock <= item.minStock)
      .sort((a, b) => (a.currentStock / a.minStock) - (b.currentStock / b.minStock))
      .slice(0, 5);
  }, [items]);

  const recentPurchases = useMemo(() => {
    return purchases
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5)
      .map(p => {
        const supplier = suppliers.find(s => s.id === p.supplierId);
        const item = items.find(i => i.id === p.itemId);
        return {
          ...p,
          supplierName: supplier ? supplier.name : 'Unknown',
          itemName: item ? item.name : 'Unknown Item'
        };
      });
  }, [purchases, suppliers, items]);

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Good morning 👋</h1>
        <p className="text-gray-500 mt-1">Here's what's happening with your inventory today, {format(new Date(), 'MMMM do, yyyy')}.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard 
          title="Total Items" 
          value={stats.totalItems} 
          icon={Package} 
          colorClass="bg-blue-50 text-blue-600" 
        />
        <StatCard 
          title="Stock Value" 
          value={formatCurrency(stats.stockValue)} 
          icon={IndianRupee} 
          colorClass="bg-indigo-50 text-indigo-600" 
        />
        <StatCard 
          title="Low Stock" 
          value={stats.lowStockCount} 
          icon={AlertTriangle} 
          colorClass="bg-amber-50 text-amber-600" 
        />
        <StatCard 
          title="Out of Stock" 
          value={stats.outOfStockCount} 
          icon={XOctagon} 
          colorClass="bg-red-50 text-red-600" 
        />
        <StatCard 
          title="Today's Purchases" 
          value={formatCurrency(stats.todaysPurchases)} 
          icon={ShoppingBag} 
          colorClass="bg-emerald-50 text-emerald-600" 
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Purchase Value (Last 7 Days)</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={purchaseChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} tickFormatter={(value) => `₹${value}`} />
                <RechartsTooltip 
                  formatter={(value) => [formatCurrency(value), 'Purchases']}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  cursor={{ fill: '#f3f4f6' }}
                />
                <Bar dataKey="value" fill="#4f46e5" radius={[4, 4, 0, 0]} maxBarSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Inventory by Category</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip 
                  formatter={(value) => [value, 'Items']}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Legend layout="horizontal" verticalAlign="bottom" align="center" wrapperStyle={{ fontSize: '12px' }}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Tables Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Low Stock Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 flex justify-between items-center">
            <h3 className="text-lg font-bold text-gray-900">Low Stock Items</h3>
            <Link to="/inventory" className="text-sm font-medium text-indigo-600 hover:text-indigo-800 flex items-center">
              View All <ArrowRight size={16} className="ml-1" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-500 uppercase">
                <tr>
                  <th className="px-5 py-3 font-medium">Item</th>
                  <th className="px-5 py-3 font-medium">Stock</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {lowStockItems.length > 0 ? lowStockItems.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3 font-medium text-gray-900">{item.name}</td>
                    <td className="px-5 py-3 text-gray-600">
                      {item.currentStock} / {item.minStock} <span className="text-xs text-gray-400">{item.unit}</span>
                    </td>
                    <td className="px-5 py-3">
                      {item.currentStock <= 0 ? (
                        <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-red-100 text-red-700">
                          Out of Stock
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-amber-100 text-amber-700">
                          Low Stock
                        </span>
                      )}
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan="3" className="px-5 py-8 text-center text-gray-500">
                      No low stock items. You're fully stocked!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Purchases Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 flex justify-between items-center">
            <h3 className="text-lg font-bold text-gray-900">Recent Purchases</h3>
            <Link to="/purchases" className="text-sm font-medium text-indigo-600 hover:text-indigo-800 flex items-center">
              View All <ArrowRight size={16} className="ml-1" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-500 uppercase">
                <tr>
                  <th className="px-5 py-3 font-medium">Date</th>
                  <th className="px-5 py-3 font-medium">Supplier</th>
                  <th className="px-5 py-3 font-medium text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentPurchases.length > 0 ? recentPurchases.map((purchase) => (
                  <tr key={purchase.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3 text-gray-600">{format(parseISO(purchase.date), 'MMM dd, yyyy')}</td>
                    <td className="px-5 py-3 text-gray-900 font-medium truncate max-w-[150px]">{purchase.supplierName}</td>
                    <td className="px-5 py-3 text-right font-medium text-gray-900">{formatCurrency(purchase.total)}</td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan="3" className="px-5 py-8 text-center text-gray-500">
                      No recent purchases found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
