export type Item = {
  id: string;
  name: string;
  category: 'Electronics' | 'Furniture' | 'Office Supplies' | 'Hardware';
  quantity: number;
  value: number;
  location: string;
  expirationDate: Date | null;
  barcode: string;
};

export const locations = [
  { value: 'warehouse-a', label: 'Warehouse A' },
  { value: 'warehouse-b', label: 'Warehouse B' },
  { value: 'office-101', label: 'Office 101' },
  { value: 'storage-unit-5', label: 'Storage Unit 5' },
];

export const items: Item[] = [
  { id: 'ITM001', name: 'Dell Latitude 7420 Laptop', category: 'Electronics', quantity: 15, value: 1200, location: 'warehouse-a', expirationDate: null, barcode: '123456789012' },
  { id: 'ITM002', name: 'Herman Miller Aeron Chair', category: 'Furniture', quantity: 8, value: 950, location: 'office-101', expirationDate: null, barcode: '234567890123' },
  { id: 'ITM003', name: 'Box of A4 Paper', category: 'Office Supplies', quantity: 50, value: 25, location: 'warehouse-b', expirationDate: null, barcode: '345678901234' },
  { id: 'ITM004', name: 'First Aid Kit', category: 'Office Supplies', quantity: 5, value: 45, location: 'office-101', expirationDate: new Date('2025-12-31'), barcode: '456789012345' },
  { id: 'ITM005', name: 'Samsung 4K Monitor', category: 'Electronics', quantity: 12, value: 450, location: 'warehouse-a', expirationDate: null, barcode: '567890123456' },
  { id: 'ITM006', name: 'Box of Screwdrivers', category: 'Hardware', quantity: 20, value: 75, location: 'storage-unit-5', expirationDate: null, barcode: '678901234567' },
  { id: 'ITM007', name: 'Fire Extinguisher', category: 'Hardware', quantity: 3, value: 150, location: 'warehouse-a', expirationDate: new Date('2024-08-15'), barcode: '789012345678' },
  { id: 'ITM008', name: 'Conference Table', category: 'Furniture', quantity: 2, value: 2500, location: 'office-101', expirationDate: null, barcode: '890123456789' },
  { id: 'ITM009', name: 'Hand Sanitizer 1L', category: 'Office Supplies', quantity: 30, value: 12, location: 'warehouse-b', expirationDate: new Date('2024-06-30'), barcode: '901234567890' },
  { id: 'ITM010', name: 'Wi-Fi Router', category: 'Electronics', quantity: 7, value: 200, location: 'warehouse-a', expirationDate: null, barcode: '012345678901' },
];

// Mock data for reports
export const valuationByCategory = [
    { category: 'Electronics', value: 30900 },
    { category: 'Furniture', value: 12600 },
    { category: 'Office Supplies', value: 1660 },
    { category: 'Hardware', value: 1950 },
];

export const movementData = [
  { date: '2024-01', added: 25, removed: 10 },
  { date: '2024-02', added: 30, removed: 15 },
  { date: '2024-03', added: 45, removed: 20 },
  { date: '2024-04', added: 20, removed: 25 },
  { date: '2024-05', added: 50, removed: 30 },
  { date: '2024-06', added: 35, removed: 22 },
];
