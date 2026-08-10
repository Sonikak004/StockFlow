import React, { useState, useMemo } from 'react';
import { Plus, Search, FileText } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { useAppContext } from '../context/AppContext';

const Purchases = () => {
  const { purchases, items, suppliers, recordPurchase } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    date: format(new Date(), 'yyyy-MM-dd'),
    invoiceNo: '',
    supplierId: '',
    itemId: '',
    quantity: '',
    unitPrice: ''
  });

  const filteredPurchases = useMemo(() => {
    return purchases.filter(purchase => {
      const supplier = suppliers.find(s => s.id === purchase.supplierId);
      const item = items.find(i => i.id === purchase.itemId);
      const searchLower = searchTerm.toLowerCase();
      
      return (
        purchase.invoiceNo.toLowerCase().includes(searchLower) ||
        (supplier && supplier.name.toLowerCase().includes(searchLower)) ||
        (item && item.name.toLowerCase().includes(searchLower))
      );
    });
  }, [purchases, suppliers, items, searchTerm]);

  const handleOpenModal = () => {
    setFormData({
      date: format(new Date(), 'yyyy-MM-dd'),
      invoiceNo: `INV-${Math.floor(Math.random() * 10000)}`, // Auto-generate an example ID
      supplierId: suppliers.length > 0 ? suppliers[0].id : '',
      itemId: items.length > 0 ? items[0].id : '',
      quantity: '',
      unitPrice: ''
    });
    setIsModalOpen(true);
  };

  const handleItemChange = (e) => {
    const selectedItemId = e.target.value;
    const selectedItem = items.find(i => i.id === selectedItemId);
    setFormData({
      ...formData,
      itemId: selectedItemId,
      unitPrice: selectedItem ? selectedItem.purchasePrice : '',
      supplierId: selectedItem ? selectedItem.supplierId : formData.supplierId
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const qty = Number(formData.quantity);
    const price = Number(formData.unitPrice);
    
    if (qty <= 0 || price < 0) return;

    recordPurchase({
      id: crypto.randomUUID(),
      date: formData.date,
      invoiceNo: formData.invoiceNo,
      supplierId: formData.supplierId,
      itemId: formData.itemId,
      quantity: qty,
      unitPrice: price,
      total: qty * price
    });
    
    setIsModalOpen(false);
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(value);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Purchases</h1>
          <p className="text-gray-500 mt-1">Track incoming stock and purchase expenses.</p>
        </div>
        <button 
          onClick={handleOpenModal}
          className="flex items-center justify-center bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
        >
          <Plus size={20} className="mr-2" />
          Record Purchase
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="relative mb-4 max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={18} className="text-gray-400" />
          </div>
          <input 
            type="text" 
            placeholder="Search by invoice, supplier, or item..." 
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="overflow-x-auto rounded-lg border border-gray-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-700 uppercase text-xs font-semibold">
              <tr>
                <th className="px-5 py-3">Date</th>
                <th className="px-5 py-3">Invoice No.</th>
                <th className="px-5 py-3">Supplier</th>
                <th className="px-5 py-3">Item</th>
                <th className="px-5 py-3 text-right">Quantity</th>
                <th className="px-5 py-3 text-right">Unit Price</th>
                <th className="px-5 py-3 text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {filteredPurchases.length > 0 ? filteredPurchases.map((purchase) => {
                const supplier = suppliers.find(s => s.id === purchase.supplierId);
                const item = items.find(i => i.id === purchase.itemId);
                
                return (
                  <tr key={purchase.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-4 text-gray-600 whitespace-nowrap">
                      {format(parseISO(purchase.date), 'MMM dd, yyyy')}
                    </td>
                    <td className="px-5 py-4 font-medium text-gray-900 whitespace-nowrap">
                      {purchase.invoiceNo}
                    </td>
                    <td className="px-5 py-4 text-gray-700">{supplier?.name || 'Unknown'}</td>
                    <td className="px-5 py-4 text-gray-900 font-medium">{item?.name || 'Unknown'}</td>
                    <td className="px-5 py-4 text-right text-gray-700">
                      {purchase.quantity} <span className="text-xs text-gray-400">{item?.unit}</span>
                    </td>
                    <td className="px-5 py-4 text-right text-gray-700">{formatCurrency(purchase.unitPrice)}</td>
                    <td className="px-5 py-4 text-right text-gray-900 font-bold">{formatCurrency(purchase.total)}</td>
                  </tr>
                );
              }) : (
                <tr>
                  <td colSpan="7" className="px-5 py-12 text-center">
                    <div className="flex flex-col items-center justify-center">
                      <div className="bg-gray-100 p-3 rounded-full mb-3">
                        <FileText size={24} className="text-gray-400" />
                      </div>
                      <p className="text-gray-900 font-medium text-lg">No purchases found</p>
                      <p className="text-gray-500 mt-1">Try changing your search or record a new purchase.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Record Purchase Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity" onClick={() => setIsModalOpen(false)}>
              <div className="absolute inset-0 bg-gray-900 opacity-50"></div>
            </div>
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen">&#8203;</span>
            <div className="inline-block align-bottom bg-white rounded-xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full border border-gray-200">
              <form onSubmit={handleSubmit}>
                <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                  <h3 className="text-lg leading-6 font-bold text-gray-900 mb-5">Record Purchase</h3>
                  
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                        <input 
                          type="date" 
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                          value={formData.date}
                          onChange={(e) => setFormData({...formData, date: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Invoice Number</label>
                        <input 
                          type="text" 
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                          value={formData.invoiceNo}
                          onChange={(e) => setFormData({...formData, invoiceNo: e.target.value})}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Item</label>
                      <select 
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        value={formData.itemId}
                        required
                        onChange={handleItemChange}
                      >
                        <option value="" disabled>Select Item</option>
                        {items.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Supplier</label>
                      <select 
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        value={formData.supplierId}
                        required
                        onChange={(e) => setFormData({...formData, supplierId: e.target.value})}
                      >
                        <option value="" disabled>Select Supplier</option>
                        {suppliers.map(sup => <option key={sup.id} value={sup.id}>{sup.name}</option>)}
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
                        <input 
                          type="number" 
                          min="0.01"
                          step="0.01"
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                          value={formData.quantity}
                          onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Unit Price (₹)</label>
                        <input 
                          type="number" 
                          min="0"
                          step="0.01"
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                          value={formData.unitPrice}
                          onChange={(e) => setFormData({...formData, unitPrice: e.target.value})}
                        />
                      </div>
                    </div>

                    <div className="bg-indigo-50 p-4 rounded-lg mt-4 flex justify-between items-center">
                      <span className="font-medium text-indigo-900">Total Value:</span>
                      <span className="text-xl font-bold text-indigo-700">
                        {formatCurrency((Number(formData.quantity) || 0) * (Number(formData.unitPrice) || 0))}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-50 px-4 py-3 sm:px-6 flex justify-end space-x-3 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="bg-white px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-indigo-600 px-4 py-2 border border-transparent rounded-lg text-sm font-medium text-white hover:bg-indigo-700 focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    Record Purchase
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Purchases;
