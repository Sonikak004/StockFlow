import React, { useState, useMemo } from 'react';
import { Plus, Minus, Search, ArrowLeftRight } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { useAppContext } from '../context/AppContext';

const Movements = () => {
  const { movements, items, recordMovement } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState('Stock In'); // 'Stock In' or 'Stock Out'
  const [formData, setFormData] = useState({
    date: format(new Date(), 'yyyy-MM-dd'),
    itemId: '',
    quantity: '',
    reason: ''
  });

  const filteredMovements = useMemo(() => {
    return movements.filter(movement => {
      const item = items.find(i => i.id === movement.itemId);
      const searchLower = searchTerm.toLowerCase();
      
      return (
        movement.reason.toLowerCase().includes(searchLower) ||
        movement.type.toLowerCase().includes(searchLower) ||
        (item && item.name.toLowerCase().includes(searchLower))
      );
    });
  }, [movements, items, searchTerm]);

  const handleOpenModal = (type) => {
    setModalType(type);
    setFormData({
      date: format(new Date(), 'yyyy-MM-dd'),
      itemId: items.length > 0 ? items[0].id : '',
      quantity: '',
      reason: type === 'Stock In' ? 'Adjustment' : 'Consumption'
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const qty = Number(formData.quantity);
    
    if (qty <= 0) return;

    const success = recordMovement({
      id: crypto.randomUUID(),
      date: formData.date,
      itemId: formData.itemId,
      type: modalType,
      quantity: qty,
      reason: formData.reason,
      user: 'Admin'
    });
    
    if (success) {
      setIsModalOpen(false);
    }
  };

  const getReasonOptions = () => {
    if (modalType === 'Stock In') {
      return ['Purchase', 'Opening Stock', 'Return', 'Adjustment'];
    }
    return ['Consumption', 'Damaged', 'Expired', 'Sale', 'Adjustment'];
  };

  const selectedItem = items.find(i => i.id === formData.itemId);

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Stock Movement</h1>
          <p className="text-gray-500 mt-1">Track every stock increase and decrease.</p>
        </div>
        <div className="flex space-x-3">
          <button 
            onClick={() => handleOpenModal('Stock Out')}
            className="flex items-center justify-center bg-white border border-red-200 text-red-600 px-4 py-2 rounded-lg font-medium hover:bg-red-50 transition-colors"
          >
            <Minus size={20} className="mr-2" />
            Stock Out
          </button>
          <button 
            onClick={() => handleOpenModal('Stock In')}
            className="flex items-center justify-center bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
          >
            <Plus size={20} className="mr-2" />
            Stock In
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="relative mb-4 max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={18} className="text-gray-400" />
          </div>
          <input 
            type="text" 
            placeholder="Search movements..." 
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
                <th className="px-5 py-3">Item</th>
                <th className="px-5 py-3">Type</th>
                <th className="px-5 py-3 text-right">Quantity</th>
                <th className="px-5 py-3">Reason</th>
                <th className="px-5 py-3 text-right">Balance</th>
                <th className="px-5 py-3 text-center">User</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {filteredMovements.length > 0 ? filteredMovements.map((movement) => {
                const item = items.find(i => i.id === movement.itemId);
                const isStockIn = movement.type === 'Stock In';
                
                return (
                  <tr key={movement.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-4 text-gray-600 whitespace-nowrap">
                      {format(parseISO(movement.date), 'MMM dd, yyyy')}
                    </td>
                    <td className="px-5 py-4 font-medium text-gray-900">{item?.name || 'Unknown'}</td>
                    <td className="px-5 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        isStockIn ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                      }`}>
                        {isStockIn ? <Plus size={12} className="mr-1" /> : <Minus size={12} className="mr-1" />}
                        {movement.type}
                      </span>
                    </td>
                    <td className={`px-5 py-4 text-right font-medium ${isStockIn ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {isStockIn ? '+' : '-'}{movement.quantity} <span className="text-xs font-normal text-gray-400">{item?.unit}</span>
                    </td>
                    <td className="px-5 py-4 text-gray-700">{movement.reason}</td>
                    <td className="px-5 py-4 text-right font-medium text-gray-900">
                      {movement.balance} <span className="text-xs font-normal text-gray-400">{item?.unit}</span>
                    </td>
                    <td className="px-5 py-4 text-center text-gray-500">{movement.user}</td>
                  </tr>
                );
              }) : (
                <tr>
                  <td colSpan="7" className="px-5 py-12 text-center">
                    <div className="flex flex-col items-center justify-center">
                      <div className="bg-gray-100 p-3 rounded-full mb-3">
                        <ArrowLeftRight size={24} className="text-gray-400" />
                      </div>
                      <p className="text-gray-900 font-medium text-lg">No stock movements found</p>
                      <p className="text-gray-500 mt-1">Record a stock in or out to see it here.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Record Movement Modal */}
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
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="text-lg leading-6 font-bold text-gray-900">
                      Record {modalType}
                    </h3>
                    <div className={`p-2 rounded-full ${modalType === 'Stock In' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}`}>
                      {modalType === 'Stock In' ? <Plus size={20} /> : <Minus size={20} />}
                    </div>
                  </div>
                  
                  <div className="space-y-4">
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
                      <label className="block text-sm font-medium text-gray-700 mb-1">Item</label>
                      <select 
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        value={formData.itemId}
                        required
                        onChange={(e) => setFormData({...formData, itemId: e.target.value})}
                      >
                        <option value="" disabled>Select Item</option>
                        {items.map(item => <option key={item.id} value={item.id}>{item.name} (Current: {item.currentStock} {item.unit})</option>)}
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
                        <div className="relative">
                          <input 
                            type="number" 
                            min="0.01"
                            step="0.01"
                            required
                            max={modalType === 'Stock Out' && selectedItem ? selectedItem.currentStock : undefined}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                            value={formData.quantity}
                            onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                          />
                          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                            <span className="text-gray-500 sm:text-sm">{selectedItem?.unit}</span>
                          </div>
                        </div>
                        {modalType === 'Stock Out' && selectedItem && (
                          <p className="mt-1 text-xs text-gray-500">Max available: {selectedItem.currentStock} {selectedItem.unit}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Reason</label>
                        <select 
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                          value={formData.reason}
                          required
                          onChange={(e) => setFormData({...formData, reason: e.target.value})}
                        >
                          <option value="" disabled>Select Reason</option>
                          {getReasonOptions().map(reason => <option key={reason} value={reason}>{reason}</option>)}
                        </select>
                      </div>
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
                    className={`${modalType === 'Stock In' ? 'bg-indigo-600 hover:bg-indigo-700 focus:ring-indigo-500' : 'bg-red-600 hover:bg-red-700 focus:ring-red-500'} px-4 py-2 border border-transparent rounded-lg text-sm font-medium text-white focus:ring-2 focus:ring-offset-2`}
                  >
                    Confirm {modalType}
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

export default Movements;
