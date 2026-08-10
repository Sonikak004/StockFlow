import React, { useState, useMemo } from 'react';
import { Download, TrendingUp, TrendingDown, Package, FileText, AlertCircle } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const Reports = () => {
  const { items, purchases, movements } = useAppContext();
  const [dateRange, setDateRange] = useState('This Month');

  const stats = useMemo(() => {
    const totalPurchases = purchases.reduce((sum, p) => sum + p.total, 0);
    const totalStockOuts = movements.filter(m => m.type === 'Stock Out').length;
    const stockValue = items.reduce((sum, item) => sum + (item.currentStock * item.purchasePrice), 0);
    const lowStockItems = items.filter(i => i.currentStock <= i.minStock).length;
    
    return {
      totalPurchases,
      totalStockOuts,
      stockValue,
      itemCount: items.length,
      lowStockItems
    };
  }, [items, purchases, movements, dateRange]);

  const handleExportCSV = () => {
    // Generate simple CSV for Inventory Status
    const headers = ['Item Name', 'Category', 'Current Stock', 'Min Level', 'Unit Price', 'Total Value'];
    const rows = items.map(item => [
      item.name,
      item.category,
      item.currentStock,
      item.minStock,
      item.purchasePrice,
      (item.currentStock * item.purchasePrice).toFixed(2)
    ]);
    
    const csvContent = [
      headers.join(','),
      ...rows.map(e => e.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `StockFlow_Inventory_Report_${new Date().toISOString().slice(0, 10)}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
          <p className="text-gray-500 mt-1">Analyze your inventory data and export reports.</p>
        </div>
        <button 
          onClick={handleExportCSV}
          className="flex items-center justify-center bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors shadow-sm"
        >
          <Download size={20} className="mr-2" />
          Export Inventory (CSV)
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-6">
        <div className="flex flex-wrap gap-2">
          {['Today', 'This Week', 'This Month', 'All Time'].map(range => (
            <button
              key={range}
              onClick={() => setDateRange(range)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                dateRange === range 
                  ? 'bg-indigo-100 text-indigo-800' 
                  : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start">
          <div className="bg-indigo-50 p-3 rounded-lg mr-4">
            <Package className="text-indigo-600" size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Total Items in Catalog</p>
            <h3 className="text-2xl font-bold text-gray-900 mt-1">{stats.itemCount}</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start">
          <div className="bg-emerald-50 p-3 rounded-lg mr-4">
            <TrendingUp className="text-emerald-600" size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Current Stock Value</p>
            <h3 className="text-2xl font-bold text-gray-900 mt-1">{formatCurrency(stats.stockValue)}</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start">
          <div className="bg-blue-50 p-3 rounded-lg mr-4">
            <FileText className="text-blue-600" size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Total Purchases</p>
            <h3 className="text-2xl font-bold text-gray-900 mt-1">{formatCurrency(stats.totalPurchases)}</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start">
          <div className="bg-amber-50 p-3 rounded-lg mr-4">
            <AlertCircle className="text-amber-600" size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Low/Out of Stock Items</p>
            <h3 className="text-2xl font-bold text-gray-900 mt-1">{stats.lowStockItems}</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start">
          <div className="bg-rose-50 p-3 rounded-lg mr-4">
            <TrendingDown className="text-rose-600" size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Stock Out Transactions</p>
            <h3 className="text-2xl font-bold text-gray-900 mt-1">{stats.totalStockOuts}</h3>
          </div>
        </div>
      </div>

      <div className="mt-8 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Available Reports</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="border border-gray-200 rounded-lg p-4 hover:border-indigo-300 transition-colors cursor-pointer group">
            <h4 className="font-semibold text-gray-900 group-hover:text-indigo-600">Current Stock Report</h4>
            <p className="text-sm text-gray-500 mt-1">Detailed list of all items currently in inventory with their quantities and values.</p>
          </div>
          <div className="border border-gray-200 rounded-lg p-4 hover:border-indigo-300 transition-colors cursor-pointer group">
            <h4 className="font-semibold text-gray-900 group-hover:text-indigo-600">Purchase Report</h4>
            <p className="text-sm text-gray-500 mt-1">Log of all incoming stock from suppliers within the selected date range.</p>
          </div>
          <div className="border border-gray-200 rounded-lg p-4 hover:border-indigo-300 transition-colors cursor-pointer group">
            <h4 className="font-semibold text-gray-900 group-hover:text-indigo-600">Consumption Report</h4>
            <p className="text-sm text-gray-500 mt-1">Log of all stock removed from inventory due to usage, sales, or damage.</p>
          </div>
          <div className="border border-gray-200 rounded-lg p-4 hover:border-indigo-300 transition-colors cursor-pointer group">
            <h4 className="font-semibold text-gray-900 group-hover:text-indigo-600">Low Stock Alert Report</h4>
            <p className="text-sm text-gray-500 mt-1">Items that have fallen below their configured minimum required levels.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
