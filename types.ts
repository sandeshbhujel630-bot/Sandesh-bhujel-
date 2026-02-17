
export type ItemType = 'diamonds' | 'weekly' | 'monthly';

export interface ShopItem {
  id: string;
  type: ItemType;
  amount: number; // For diamonds, it's count. For memberships, maybe 1.
  bonus?: number;
  price: number;
  currency: string;
  isPopular?: boolean;
}

export interface User {
  name: string;
  photo: string;
  email: string;
  provider: 'google' | 'facebook';
  walletBalance: number; // 1 NRS = 1 Point
}

export interface SecurityLog {
  id: string;
  event: string;
  type: 'info' | 'warning' | 'critical';
  timestamp: number;
}

export interface OrderRecord {
  id: string;
  uid: string;
  userName: string;
  packageAmount: number;
  itemName: string;
  price: number;
  status: 'pending' | 'completed' | 'cancelled';
  timestamp: number;
  method?: 'wallet' | 'whatsapp';
}

export interface PointRequest {
  id: string;
  userName: string;
  amount: number;
  transactionId: string;
  status: 'pending' | 'approved' | 'rejected';
  timestamp: number;
}

export type AppView = 'landing' | 'store' | 'admin';

export interface Announcement {
  id: string;
  text: string;
  timestamp: number;
}

export interface OrderState {
  uid: string;
  selectedPackage: ShopItem | null;
  user: User | null;
  view: AppView;
  orderHistory: OrderRecord[];
  isAdminAuthenticated: boolean;
  securityLogs: SecurityLog[];
  packages: ShopItem[];
  adminPin: string;
  adminQrCode: string;
  whatsappNumber: string;
  pointRequests: PointRequest[];
  announcements: Announcement[];
}
