import React, { createContext, useContext, useState, useEffect } from 'react';
import { storageService, initializeDemoData } from '../services/storageService';
import toast from 'react-hot-toast';

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  const [items, setItems] = useState([]);
  const [purchases, setPurchases] = useState([]);
  const [movements, setMovements] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [settings, setSettings] = useState(null);

  // Initialize data on first load
  useEffect(() => {
    initializeDemoData();
    loadData();
  }, []);

  const loadData = () => {
    setItems(storageService.getItems());
    setPurchases(storageService.getPurchases());
    setMovements(storageService.getMovements());
    setSuppliers(storageService.getSuppliers());
    
    const loadedSettings = storageService.getSettings();
    setSettings(loadedSettings);
    
    if (loadedSettings.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const resetDemo = () => {
    storageService.resetDemoData();
    loadData();
    toast.success('Demo data restored successfully.');
  };

  // Generic updater function that updates React state and LocalStorage
  const updateState = (key, data, setter, storageFn) => {
    setter(data);
    storageFn(data);
  };

  const addItem = (item) => {
    const newItems = [...items, item];
    updateState('items', newItems, setItems, storageService.setItems);
    toast.success('Item added successfully');
  };

  const updateItem = (updatedItem) => {
    const newItems = items.map(item => item.id === updatedItem.id ? updatedItem : item);
    updateState('items', newItems, setItems, storageService.setItems);
    toast.success('Item updated successfully');
  };

  const deleteItem = (id) => {
    const newItems = items.filter(item => item.id !== id);
    updateState('items', newItems, setItems, storageService.setItems);
    toast.success('Item deleted');
  };

  const recordPurchase = (purchase) => {
    // 1. Add to purchases
    const newPurchases = [purchase, ...purchases];
    updateState('purchases', newPurchases, setPurchases, storageService.setPurchases);
    
    // 2. Increase Item Stock
    const item = items.find(i => i.id === purchase.itemId);
    if (item) {
      const updatedItem = { ...item, currentStock: item.currentStock + purchase.quantity };
      const newItems = items.map(i => i.id === item.id ? updatedItem : i);
      updateState('items', newItems, setItems, storageService.setItems);
      
      // 3. Add to movements
      const movement = {
        id: crypto.randomUUID(),
        date: purchase.date,
        itemId: item.id,
        type: 'Stock In',
        quantity: purchase.quantity,
        reason: 'Purchase',
        user: 'Admin', // In a real app, from auth
        balance: updatedItem.currentStock
      };
      const newMovements = [movement, ...movements];
      updateState('movements', newMovements, setMovements, storageService.setMovements);
    }
    
    toast.success('Purchase recorded successfully');
  };

  const recordMovement = (movement) => {
    const item = items.find(i => i.id === movement.itemId);
    if (!item) return;

    let newStock = item.currentStock;
    if (movement.type === 'Stock In') {
      newStock += movement.quantity;
    } else {
      if (item.currentStock < movement.quantity) {
        toast.error('Insufficient stock available.');
        return false; // Indicating failure
      }
      newStock -= movement.quantity;
    }

    const updatedItem = { ...item, currentStock: newStock };
    const newItems = items.map(i => i.id === item.id ? updatedItem : i);
    updateState('items', newItems, setItems, storageService.setItems);

    const finalMovement = { ...movement, balance: newStock };
    const newMovements = [finalMovement, ...movements];
    updateState('movements', newMovements, setMovements, storageService.setMovements);
    
    toast.success('Stock updated successfully');
    return true; // Indicating success
  };
  
  const addSupplier = (supplier) => {
    const newSuppliers = [...suppliers, supplier];
    updateState('suppliers', newSuppliers, setSuppliers, storageService.setSuppliers);
    toast.success('Supplier added successfully');
  };

  const updateSupplier = (updatedSupplier) => {
    const newSuppliers = suppliers.map(s => s.id === updatedSupplier.id ? updatedSupplier : s);
    updateState('suppliers', newSuppliers, setSuppliers, storageService.setSuppliers);
    toast.success('Supplier updated successfully');
  };

  const deleteSupplier = (id) => {
    const newSuppliers = suppliers.filter(s => s.id !== id);
    updateState('suppliers', newSuppliers, setSuppliers, storageService.setSuppliers);
    toast.success('Supplier deleted');
  };
  
  const saveSettings = (newSettings) => {
    updateState('settings', newSettings, setSettings, storageService.setSettings);
    
    if (newSettings.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    
    toast.success('Settings saved');
  };

  const value = {
    items, addItem, updateItem, deleteItem,
    purchases, recordPurchase,
    movements, recordMovement,
    suppliers, addSupplier, updateSupplier, deleteSupplier,
    settings, saveSettings,
    resetDemo
  };

  if (!settings) return null; // Or a loading spinner

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};
