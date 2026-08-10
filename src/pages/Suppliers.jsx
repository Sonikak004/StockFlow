import React, { useState, useMemo } from 'react';
import { Plus, Search, Building2, Edit, Trash2, Mail, Phone, ShoppingCart } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const Suppliers = () => {
  const { suppliers, addSupplier, updateSupplier, deleteSupplier, items, purchases } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [currentSupplier, setCurrentSupplier] = useState(null);
  const [expandedSupplier, setExpandedSupplier] = useState(null);

  const filteredSuppliers = useMemo(() => {
    return suppliers.filter(supplier => 
      supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      supplier.contactPerson.toLowerCase().includes(searchTerm.toLowerCase()) ||
      supplier.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [suppliers, searchTerm]);

  const getSupplierStats = (supplierId) => {
    const suppliedItems = items.filter(item => item.supplierId === supplierId).length;
    const supplierPurchases = purchases.filter(p => p.supplierId === supplierId);
    const totalPurchaseValue = supplierPurchases.reduce((sum, p) => sum + p.total, 0);
    return { suppliedItems, purchaseCount: supplierPurchases.length, totalPurchaseValue };
  };

  const handleOpenModal = (supplier = null) => {
    setCurrentSupplier(supplier || {
      id: '', name: '', contactPerson: '', phone: '', email: '', address: ''
    });
    setIsModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (currentSupplier.id) {
      updateSupplier(currentSupplier);
    } else {
      addSupplier({ ...currentSupplier, id: crypto.randomUUID() });
    }
    setIsModalOpen(false);
  };

  const confirmDelete = (supplier) => {
    setCurrentSupplier(supplier);
    setIsDeleteModalOpen(true);
  };

  const executeDelete = () => {
    deleteSupplier(currentSupplier.id);
    setIsDeleteModalOpen(false);
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Suppliers</h1>
          <p className="text-gray-500 mt-1">Manage your vendors and distributors.</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="flex items-center justify-center bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
        >
          <Plus size={20} className="mr-2" />
          Add Supplier
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="relative mb-4 max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={18} className="text-gray-400" />
          </div>
          <input 
            type="text" 
            placeholder="Search suppliers..." 
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSuppliers.length > 0 ? filteredSuppliers.map((supplier) => {
            const stats = getSupplierStats(supplier.id);
            const isExpanded = expandedSupplier === supplier.id;

            return (
              <div key={supplier.id} className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                <div className="p-5">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="bg-indigo-50 p-2 rounded-lg">
                        <Building2 size={24} className="text-indigo-600" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 leading-tight">{supplier.name}</h3>
                        <p className="text-sm text-gray-500">{supplier.contactPerson}</p>
                      </div>
                    </div>
                    <div className="flex space-x-1">
                      <button 
                        onClick={() => handleOpenModal(supplier)}
                        className="p-1.5 text-gray-400 hover:text-indigo-600 rounded-md hover:bg-indigo-50 transition-colors"
                      >
                        <Edit size={16} />
                      </button>
                      <button 
                        onClick={() => confirmDelete(supplier)}
                        className="p-1.5 text-gray-400 hover:text-red-600 rounded-md hover:bg-red-50 transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <Phone size={14} className="mr-2 text-gray-400" />
                      {supplier.phone}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Mail size={14} className="mr-2 text-gray-400" />
                      {supplier.email}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-4 border-t border-gray-100">
                    <div className="text-center p-2 bg-gray-50 rounded-lg">
                      <p className="text-xs text-gray-500 font-medium mb-1">Items Supplied</p>
                      <p className="text-lg font-bold text-gray-900">{stats.suppliedItems}</p>
                    </div>
                    <div className="text-center p-2 bg-gray-50 rounded-lg">
                      <p className="text-xs text-gray-500 font-medium mb-1">Total Value</p>
                      <p className="text-lg font-bold text-gray-900">{formatCurrency(stats.totalPurchaseValue)}</p>
                    </div>
                  </div>
                </div>
                
                <div className="px-5 pb-5">
                  <button 
                    onClick={() => setExpandedSupplier(isExpanded ? null : supplier.id)}
                    className="w-full text-center text-sm font-medium text-indigo-600 hover:text-indigo-800"
                  >
                    {isExpanded ? 'Hide Details' : 'View Details'}
                  </button>
                </div>

                {/* Expanded Details */}
                {isExpanded && (
                  <div className="bg-gray-50 p-5 border-t border-gray-200">
                    <h4 className="text-sm font-bold text-gray-900 mb-3 flex items-center">
                      <ShoppingCart size={16} className="mr-2 text-gray-500" />
                      Supplied Items
                    </h4>
                    {stats.suppliedItems > 0 ? (
                      <ul className="space-y-2 mb-4">
                        {items.filter(i => i.supplierId === supplier.id).map(item => (
                          <li key={item.id} className="flex justify-between text-sm">
                            <span className="text-gray-700">{item.name}</span>
                            <span className="text-gray-500">{item.currentStock} {item.unit}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-sm text-gray-500 italic mb-4">No items currently supplied.</p>
                    )}
                  </div>
                )}
              </div>
            );
          }) : (
            <div className="col-span-full py-12 text-center">
              <div className="flex flex-col items-center justify-center">
                <div className="bg-gray-100 p-3 rounded-full mb-3">
                  <Building2 size={24} className="text-gray-400" />
                </div>
                <p className="text-gray-900 font-medium text-lg">No suppliers found</p>
                <p className="text-gray-500 mt-1">Try changing your search or add a new supplier.</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Add/Edit Modal */}
      {isModalOpen && currentSupplier && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity" onClick={() => setIsModalOpen(false)}>
              <div className="absolute inset-0 bg-gray-900 opacity-50"></div>
            </div>
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen">&#8203;</span>
            <div className="inline-block align-bottom bg-white rounded-xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full border border-gray-200">
              <form onSubmit={handleSave}>
                <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                  <h3 className="text-lg leading-6 font-bold text-gray-900 mb-5">
                    {currentSupplier.id ? 'Edit Supplier' : 'Add New Supplier'}
                  </h3>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                      <input 
                        type="text" 
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        value={currentSupplier.name}
                        onChange={(e) => setCurrentSupplier({...currentSupplier, name: e.target.value})}
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Contact Person</label>
                      <input 
                        type="text" 
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        value={currentSupplier.contactPerson}
                        onChange={(e) => setCurrentSupplier({...currentSupplier, contactPerson: e.target.value})}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                        <input 
                          type="text" 
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                          value={currentSupplier.phone}
                          onChange={(e) => setCurrentSupplier({...currentSupplier, phone: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input 
                          type="email" 
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                          value={currentSupplier.email}
                          onChange={(e) => setCurrentSupplier({...currentSupplier, email: e.target.value})}
                        />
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
                    className="bg-indigo-600 px-4 py-2 border border-transparent rounded-lg text-sm font-medium text-white hover:bg-indigo-700 focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    {currentSupplier.id ? 'Save Changes' : 'Add Supplier'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:p-0">
            <div className="fixed inset-0 transition-opacity" onClick={() => setIsDeleteModalOpen(false)}>
              <div className="absolute inset-0 bg-gray-900 opacity-50"></div>
            </div>
            <div className="inline-block bg-white rounded-xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:max-w-sm w-full">
              <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <div className="sm:flex sm:items-start">
                  <div className="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-red-100 sm:mx-0 sm:h-10 sm:w-10">
                    <Trash2 className="h-6 w-6 text-red-600" aria-hidden="true" />
                  </div>
                  <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                    <h3 className="text-lg leading-6 font-bold text-gray-900">Delete Supplier?</h3>
                    <div className="mt-2">
                      <p className="text-sm text-gray-500">
                        Are you sure you want to delete <strong>{currentSupplier?.name}</strong>? This will not delete their related items or purchases, but you won't be able to link new items to them.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 px-4 py-3 sm:px-6 flex justify-end space-x-3 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setIsDeleteModalOpen(false)}
                  className="bg-white px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={executeDelete}
                  className="bg-red-600 px-4 py-2 border border-transparent rounded-lg text-sm font-medium text-white hover:bg-red-700 focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                >
                  Delete Supplier
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Suppliers;
