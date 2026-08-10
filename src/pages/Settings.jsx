import React, { useState, useEffect } from 'react';
import { Save, RefreshCw, Moon, Sun, Store, MapPin, Briefcase } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import toast from 'react-hot-toast';

const Settings = () => {
  const { settings, saveSettings, resetDemo } = useAppContext();
  
  const [formData, setFormData] = useState({
    businessName: '',
    businessType: '',
    location: '',
    theme: 'light'
  });

  useEffect(() => {
    if (settings) {
      setFormData(settings);
    }
  }, [settings]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    saveSettings(formData);
  };

  const handleResetDemo = () => {
    if (window.confirm('Reset StockFlow Demo?\n\nThis will delete your current demo changes and restore the original sample data. This action cannot be undone.')) {
      resetDemo();
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-500 mt-1">Manage your business profile and application preferences.</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="border-b border-gray-100 px-6 py-4">
          <h2 className="text-lg font-bold text-gray-900">Business Information</h2>
          <p className="text-sm text-gray-500">Update your company details for reports and invoices.</p>
        </div>
        
        <div className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                  <Store size={16} className="mr-2 text-gray-400" /> Business Name
                </label>
                <input 
                  type="text" 
                  name="businessName"
                  value={formData.businessName}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                  <Briefcase size={16} className="mr-2 text-gray-400" /> Business Type
                </label>
                <input 
                  type="text" 
                  name="businessType"
                  value={formData.businessType}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                  <MapPin size={16} className="mr-2 text-gray-400" /> Location
                </label>
                <input 
                  type="text" 
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 flex justify-end">
              <button
                type="submit"
                className="flex items-center justify-center bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
              >
                <Save size={18} className="mr-2" /> Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="border-b border-gray-100 px-6 py-4">
          <h2 className="text-lg font-bold text-gray-900">Appearance</h2>
          <p className="text-sm text-gray-500">Customize how StockFlow looks on your device.</p>
        </div>
        
        <div className="p-6">
          <div className="flex space-x-4">
            <button
              onClick={() => {
                setFormData(prev => ({ ...prev, theme: 'light' }));
                saveSettings({ ...formData, theme: 'light' });
              }}
              className={`flex-1 flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
                formData.theme === 'light' 
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-700' 
                  : 'border-gray-200 hover:border-gray-300 text-gray-600'
              }`}
            >
              <Sun size={24} className="mb-2" />
              <span className="font-medium">Light Mode</span>
            </button>
            
            <button
              onClick={() => {
                toast.success("Dark mode will be implemented in v2. Setting saved to preferences.");
                setFormData(prev => ({ ...prev, theme: 'dark' }));
                saveSettings({ ...formData, theme: 'dark' });
              }}
              className={`flex-1 flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
                formData.theme === 'dark' 
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-700' 
                  : 'border-gray-200 hover:border-gray-300 text-gray-600'
              }`}
            >
              <Moon size={24} className="mb-2" />
              <span className="font-medium">Dark Mode</span>
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-red-200 overflow-hidden">
        <div className="border-b border-red-100 bg-red-50 px-6 py-4">
          <h2 className="text-lg font-bold text-red-800">Demo Data Management</h2>
          <p className="text-sm text-red-600">Actions here will affect all your current data.</p>
        </div>
        
        <div className="p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-gray-900">Reset Demo Data</h3>
            <p className="text-sm text-gray-500 mt-1 max-w-lg">
              This will completely wipe out any items, purchases, and movements you've added and restore the original sample data that came with the app.
            </p>
          </div>
          
          <button
            onClick={handleResetDemo}
            className="flex-shrink-0 flex items-center justify-center bg-white border-2 border-red-200 text-red-600 px-5 py-2.5 rounded-lg font-medium hover:bg-red-50 hover:border-red-300 transition-colors"
          >
            <RefreshCw size={18} className="mr-2" /> Reset Demo
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
