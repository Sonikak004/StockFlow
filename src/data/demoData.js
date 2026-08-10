import { v4 as uuidv4 } from 'uuid';
import { subDays, format } from 'date-fns';

const categories = ['Grains', 'Vegetables', 'Fruits', 'Dairy', 'Meat', 'Oil', 'Grocery', 'Beverages', 'Spices'];

const generateId = () => uuidv4();

const getRecentDate = (daysAgo) => {
  return format(subDays(new Date(), daysAgo), 'yyyy-MM-dd');
};

export const defaultSuppliers = [
  { id: generateId(), name: 'ABC Food Distributors', contactPerson: 'Rahul Sharma', phone: '9876543210', email: 'rahul@abcfoods.com' },
  { id: generateId(), name: 'FreshMart Suppliers', contactPerson: 'Priya Singh', phone: '9876543211', email: 'orders@freshmart.in' },
  { id: generateId(), name: 'Sri Lakshmi Traders', contactPerson: 'Lakshmi N', phone: '9876543212', email: 'info@srilakshmi.com' },
  { id: generateId(), name: 'Metro Foods', contactPerson: 'Vikram Reddy', phone: '9876543213', email: 'sales@metrofoods.in' },
  { id: generateId(), name: 'Green Basket', contactPerson: 'Anita Desai', phone: '9876543214', email: 'supply@greenbasket.com' },
  { id: generateId(), name: 'Prime Wholesale', contactPerson: 'Suresh Kumar', phone: '9876543215', email: 'contact@primewholesale.in' },
];

export const defaultItems = [
  { id: generateId(), name: 'Basmati Rice', category: 'Grains', unit: 'kg', currentStock: 120, minStock: 50, purchasePrice: 85, supplierId: defaultSuppliers[2].id },
  { id: generateId(), name: 'Sunflower Oil', category: 'Oil', unit: 'L', currentStock: 45, minStock: 20, purchasePrice: 110, supplierId: defaultSuppliers[0].id },
  { id: generateId(), name: 'Chicken (Skinless)', category: 'Meat', unit: 'kg', currentStock: 15, minStock: 10, purchasePrice: 220, supplierId: defaultSuppliers[1].id },
  { id: generateId(), name: 'Paneer', category: 'Dairy', unit: 'kg', currentStock: 8, minStock: 5, purchasePrice: 320, supplierId: defaultSuppliers[4].id },
  { id: generateId(), name: 'Sugar', category: 'Grocery', unit: 'kg', currentStock: 60, minStock: 30, purchasePrice: 42, supplierId: defaultSuppliers[5].id },
  { id: generateId(), name: 'Toor Dal', category: 'Grains', unit: 'kg', currentStock: 40, minStock: 25, purchasePrice: 160, supplierId: defaultSuppliers[2].id },
  { id: generateId(), name: 'Potato', category: 'Vegetables', unit: 'kg', currentStock: 80, minStock: 30, purchasePrice: 25, supplierId: defaultSuppliers[1].id },
  { id: generateId(), name: 'Onion', category: 'Vegetables', unit: 'kg', currentStock: 65, minStock: 40, purchasePrice: 35, supplierId: defaultSuppliers[1].id },
  { id: generateId(), name: 'Tomato', category: 'Vegetables', unit: 'kg', currentStock: 25, minStock: 20, purchasePrice: 45, supplierId: defaultSuppliers[1].id },
  { id: generateId(), name: 'Milk (Full Cream)', category: 'Dairy', unit: 'L', currentStock: 30, minStock: 15, purchasePrice: 66, supplierId: defaultSuppliers[4].id },
  { id: generateId(), name: 'Curd', category: 'Dairy', unit: 'kg', currentStock: 12, minStock: 10, purchasePrice: 80, supplierId: defaultSuppliers[4].id },
  { id: generateId(), name: 'Coffee Powder', category: 'Beverages', unit: 'kg', currentStock: 5, minStock: 3, purchasePrice: 800, supplierId: defaultSuppliers[3].id },
  { id: generateId(), name: 'Tea Powder', category: 'Beverages', unit: 'kg', currentStock: 8, minStock: 5, purchasePrice: 450, supplierId: defaultSuppliers[3].id },
  { id: generateId(), name: 'Salt', category: 'Grocery', unit: 'kg', currentStock: 30, minStock: 15, purchasePrice: 20, supplierId: defaultSuppliers[5].id },
  { id: generateId(), name: 'Wheat Flour', category: 'Grains', unit: 'kg', currentStock: 100, minStock: 40, purchasePrice: 38, supplierId: defaultSuppliers[2].id },
  { id: generateId(), name: 'Garam Masala', category: 'Spices', unit: 'kg', currentStock: 2.5, minStock: 1, purchasePrice: 900, supplierId: defaultSuppliers[0].id },
  { id: generateId(), name: 'Turmeric Powder', category: 'Spices', unit: 'kg', currentStock: 4, minStock: 2, purchasePrice: 250, supplierId: defaultSuppliers[0].id },
  { id: generateId(), name: 'Red Chilli Powder', category: 'Spices', unit: 'kg', currentStock: 6, minStock: 3, purchasePrice: 300, supplierId: defaultSuppliers[0].id },
  { id: generateId(), name: 'Cumin Seeds', category: 'Spices', unit: 'kg', currentStock: 3, minStock: 1.5, purchasePrice: 600, supplierId: defaultSuppliers[0].id },
  { id: generateId(), name: 'Mustard Seeds', category: 'Spices', unit: 'kg', currentStock: 2, minStock: 1, purchasePrice: 120, supplierId: defaultSuppliers[0].id },
  { id: generateId(), name: 'Green Chilli', category: 'Vegetables', unit: 'kg', currentStock: 3, minStock: 2, purchasePrice: 60, supplierId: defaultSuppliers[1].id },
  { id: generateId(), name: 'Coriander Leaves', category: 'Vegetables', unit: 'kg', currentStock: 1, minStock: 1, purchasePrice: 100, supplierId: defaultSuppliers[1].id },
  { id: generateId(), name: 'Lemons', category: 'Vegetables', unit: 'pcs', currentStock: 150, minStock: 50, purchasePrice: 5, supplierId: defaultSuppliers[1].id },
  { id: generateId(), name: 'Eggs', category: 'Dairy', unit: 'pcs', currentStock: 240, minStock: 100, purchasePrice: 6, supplierId: defaultSuppliers[4].id },
  { id: generateId(), name: 'Butter', category: 'Dairy', unit: 'kg', currentStock: 10, minStock: 5, purchasePrice: 550, supplierId: defaultSuppliers[4].id },
];

export const defaultPurchases = [
  { id: generateId(), date: getRecentDate(0), invoiceNo: 'INV-1001', supplierId: defaultSuppliers[1].id, itemId: defaultItems[6].id, quantity: 50, unitPrice: 25, total: 1250 },
  { id: generateId(), date: getRecentDate(0), invoiceNo: 'INV-1002', supplierId: defaultSuppliers[1].id, itemId: defaultItems[7].id, quantity: 40, unitPrice: 35, total: 1400 },
  { id: generateId(), date: getRecentDate(1), invoiceNo: 'INV-1003', supplierId: defaultSuppliers[4].id, itemId: defaultItems[3].id, quantity: 5, unitPrice: 320, total: 1600 },
  { id: generateId(), date: getRecentDate(1), invoiceNo: 'INV-1004', supplierId: defaultSuppliers[0].id, itemId: defaultItems[1].id, quantity: 20, unitPrice: 110, total: 2200 },
  { id: generateId(), date: getRecentDate(2), invoiceNo: 'INV-1005', supplierId: defaultSuppliers[2].id, itemId: defaultItems[0].id, quantity: 100, unitPrice: 85, total: 8500 },
  { id: generateId(), date: getRecentDate(2), invoiceNo: 'INV-1006', supplierId: defaultSuppliers[5].id, itemId: defaultItems[4].id, quantity: 30, unitPrice: 42, total: 1260 },
  { id: generateId(), date: getRecentDate(3), invoiceNo: 'INV-1007', supplierId: defaultSuppliers[4].id, itemId: defaultItems[24].id, quantity: 5, unitPrice: 550, total: 2750 },
  { id: generateId(), date: getRecentDate(3), invoiceNo: 'INV-1008', supplierId: defaultSuppliers[4].id, itemId: defaultItems[23].id, quantity: 150, unitPrice: 6, total: 900 },
  { id: generateId(), date: getRecentDate(4), invoiceNo: 'INV-1009', supplierId: defaultSuppliers[3].id, itemId: defaultItems[11].id, quantity: 3, unitPrice: 800, total: 2400 },
  { id: generateId(), date: getRecentDate(4), invoiceNo: 'INV-1010', supplierId: defaultSuppliers[3].id, itemId: defaultItems[12].id, quantity: 5, unitPrice: 450, total: 2250 },
  { id: generateId(), date: getRecentDate(5), invoiceNo: 'INV-1011', supplierId: defaultSuppliers[0].id, itemId: defaultItems[16].id, quantity: 2, unitPrice: 250, total: 500 },
  { id: generateId(), date: getRecentDate(5), invoiceNo: 'INV-1012', supplierId: defaultSuppliers[0].id, itemId: defaultItems[17].id, quantity: 4, unitPrice: 300, total: 1200 },
  { id: generateId(), date: getRecentDate(6), invoiceNo: 'INV-1013', supplierId: defaultSuppliers[2].id, itemId: defaultItems[14].id, quantity: 50, unitPrice: 38, total: 1900 },
  { id: generateId(), date: getRecentDate(6), invoiceNo: 'INV-1014', supplierId: defaultSuppliers[1].id, itemId: defaultItems[20].id, quantity: 2, unitPrice: 60, total: 120 },
  { id: generateId(), date: getRecentDate(7), invoiceNo: 'INV-1015', supplierId: defaultSuppliers[1].id, itemId: defaultItems[8].id, quantity: 20, unitPrice: 45, total: 900 },
];

export const defaultMovements = [
  // Generating some basic movements
  { id: generateId(), date: getRecentDate(0), itemId: defaultItems[6].id, type: 'Stock In', quantity: 50, reason: 'Purchase', user: 'Admin', balance: 80 },
  { id: generateId(), date: getRecentDate(0), itemId: defaultItems[7].id, type: 'Stock In', quantity: 40, reason: 'Purchase', user: 'Admin', balance: 65 },
  { id: generateId(), date: getRecentDate(0), itemId: defaultItems[2].id, type: 'Stock Out', quantity: 5, reason: 'Consumption', user: 'Chef', balance: 15 },
  { id: generateId(), date: getRecentDate(1), itemId: defaultItems[3].id, type: 'Stock In', quantity: 5, reason: 'Purchase', user: 'Admin', balance: 8 },
  { id: generateId(), date: getRecentDate(1), itemId: defaultItems[9].id, type: 'Stock Out', quantity: 10, reason: 'Consumption', user: 'Barista', balance: 30 },
  { id: generateId(), date: getRecentDate(1), itemId: defaultItems[10].id, type: 'Stock Out', quantity: 3, reason: 'Consumption', user: 'Chef', balance: 12 },
  { id: generateId(), date: getRecentDate(2), itemId: defaultItems[0].id, type: 'Stock In', quantity: 100, reason: 'Purchase', user: 'Admin', balance: 120 },
  { id: generateId(), date: getRecentDate(2), itemId: defaultItems[4].id, type: 'Stock In', quantity: 30, reason: 'Purchase', user: 'Admin', balance: 60 },
  { id: generateId(), date: getRecentDate(2), itemId: defaultItems[8].id, type: 'Stock Out', quantity: 5, reason: 'Damaged', user: 'Admin', balance: 25 },
  { id: generateId(), date: getRecentDate(3), itemId: defaultItems[14].id, type: 'Stock Out', quantity: 10, reason: 'Consumption', user: 'Chef', balance: 100 },
];

export const defaultSettings = {
  businessName: 'FreshMart Supermarket',
  businessType: 'Grocery Store',
  location: 'Bangalore',
  theme: 'light'
};
