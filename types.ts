
export enum UserRole {
  OWNER = 'OWNER',
  STAFF = 'STAFF'
}

export enum MemberType {
  VIP = 'VIP',
  GENERAL = 'GENERAL'
}

export interface Prescription {
  sph: string;
  cyl: string;
  ax: string;
  pd: string;
  ph: string;
  add: string;
  va: string;
}

export interface EyePrescription {
  right: Prescription;
  left: Prescription;
  date: string;
}

export interface Member {
  id: string;
  phone: string;
  name: string;
  gender: 'Male' | 'Female';
  age: number;
  type: MemberType;
  points: number;
  birthday: string;
  prescriptions: EyePrescription[];
  orders: Order[];
}

export interface Order {
  id: string;
  date: string;
  frameModel: string;
  frameMaterial: string;
  lensName: string;
  lensRefractiveIndex: string;
  lensCoating: string;
  originalPrice: number;
  discount: number;
  actualAmount: number;
  prescription: EyePrescription;
}

export interface AppSettings {
  storeName: string;
  contactPhone: string;
  address: string;
  printerName: string;
  pointsRate: number; // Default 1
}

export interface InventoryItem {
  id: string;
  name: string;
  category: 'FRAME' | 'LENS' | 'CONTACTS' | 'OTHER';
  price: number;
  stock: number;
  minThreshold: number;
  salesVolume: number;
}
