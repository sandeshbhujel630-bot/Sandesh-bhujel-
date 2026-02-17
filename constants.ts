
import { ShopItem, OrderRecord, SecurityLog } from './types';

export const WHATSAPP_NUMBER = "9779800000000";
export const ADMIN_PIN = "1234";

export const DIAMOND_PACKAGES: ShopItem[] = [
  { id: '1', type: 'diamonds', amount: 100, bonus: 10, price: 120, currency: 'NRS' },
  { id: '2', type: 'diamonds', amount: 310, bonus: 31, price: 350, currency: 'NRS', isPopular: true },
  { id: '3', type: 'diamonds', amount: 520, bonus: 52, price: 580, currency: 'NRS' },
  { id: '4', type: 'diamonds', amount: 1060, bonus: 106, price: 1150, currency: 'NRS' },
  { id: 'w1', type: 'weekly', amount: 1, price: 190, currency: 'NRS' },
  { id: 'm1', type: 'monthly', amount: 1, price: 750, currency: 'NRS' },
];

export const MOCK_ORDERS: OrderRecord[] = [
  { id: 'ord_1', uid: '78291044', userName: 'Sumit Gamer', itemName: '310 Diamonds', packageAmount: 310, price: 350, status: 'completed', timestamp: Date.now() - 3600000 },
];

export const INITIAL_SECURITY_LOGS: SecurityLog[] = [
  { id: 'sec_1', event: 'System initialized', type: 'info', timestamp: Date.now() - 86400000 },
];
