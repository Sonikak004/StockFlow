import { defaultItems, defaultPurchases, defaultMovements, defaultSuppliers, defaultSettings } from '../data/demoData';

const KEYS = {
  ITEMS: 'stockflow_items',
  PURCHASES: 'stockflow_purchases',
  MOVEMENTS: 'stockflow_movements',
  SUPPLIERS: 'stockflow_suppliers',
  SETTINGS: 'stockflow_settings',
  IS_INITIALIZED: 'stockflow_initialized'
};

export const initializeDemoData = () => {
  if (!localStorage.getItem(KEYS.IS_INITIALIZED)) {
    resetDemoData();
  }
};

export const resetDemoData = () => {
  localStorage.setItem(KEYS.ITEMS, JSON.stringify(defaultItems));
  localStorage.setItem(KEYS.PURCHASES, JSON.stringify(defaultPurchases));
  localStorage.setItem(KEYS.MOVEMENTS, JSON.stringify(defaultMovements));
  localStorage.setItem(KEYS.SUPPLIERS, JSON.stringify(defaultSuppliers));
  localStorage.setItem(KEYS.SETTINGS, JSON.stringify(defaultSettings));
  localStorage.setItem(KEYS.IS_INITIALIZED, 'true');
};

const getData = (key, fallback = []) => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch (error) {
    console.error(`Error reading ${key} from LocalStorage`, error);
    return fallback;
  }
};

const setData = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error(`Error writing ${key} to LocalStorage`, error);
  }
};

export const storageService = {
  // Items
  getItems: () => getData(KEYS.ITEMS),
  setItems: (items) => setData(KEYS.ITEMS, items),
  
  // Purchases
  getPurchases: () => getData(KEYS.PURCHASES),
  setPurchases: (purchases) => setData(KEYS.PURCHASES, purchases),
  
  // Movements
  getMovements: () => getData(KEYS.MOVEMENTS),
  setMovements: (movements) => setData(KEYS.MOVEMENTS, movements),
  
  // Suppliers
  getSuppliers: () => getData(KEYS.SUPPLIERS),
  setSuppliers: (suppliers) => setData(KEYS.SUPPLIERS, suppliers),
  
  // Settings
  getSettings: () => getData(KEYS.SETTINGS, defaultSettings),
  setSettings: (settings) => setData(KEYS.SETTINGS, settings),
  
  // Demo Reset
  resetDemoData
};
