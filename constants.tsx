
import React from 'react';
import { Member, MemberType, UserRole, AppSettings, InventoryItem } from './types';

export const INITIAL_SETTINGS: AppSettings = {
  storeName: "博明一眼镜店",
  contactPhone: "010-88888888",
  address: "北京市朝阳区阳光大道88号",
  printerName: "Bluetooth-Thermal-P1",
  pointsRate: 1
};

export const MOCK_MEMBERS: Member[] = [
  {
    id: "1380013800020231024",
    phone: "13800138000",
    name: "张伟",
    gender: 'Male',
    age: 28,
    type: MemberType.VIP,
    points: 500,
    birthday: "1995-05-12",
    prescriptions: [
      {
        date: "2023-10-24",
        right: { sph: "-2.50", cyl: "-0.50", ax: "180", pd: "32", ph: "18", add: "0.00", va: "1.0" },
        left: { sph: "-2.25", cyl: "-0.75", ax: "175", pd: "31", ph: "18", add: "0.00", va: "1.0" }
      }
    ],
    orders: []
  },
  {
    id: "9928374650120231115",
    phone: "13911112222",
    name: "李芳",
    gender: 'Female',
    age: 35,
    type: MemberType.GENERAL,
    points: 150,
    birthday: "1988-11-20",
    prescriptions: [],
    orders: []
  }
];

export const MOCK_INVENTORY: InventoryItem[] = [
  { id: '1', name: '钛合金轻质镜架 A1', category: 'FRAME', price: 888, stock: 5, minThreshold: 10, salesVolume: 45 },
  { id: '2', name: '依视路钻晶 A4 1.60', category: 'LENS', price: 1200, stock: 20, minThreshold: 5, salesVolume: 120 },
  { id: '3', name: '时尚板材镜架 B2', category: 'FRAME', price: 399, stock: 2, minThreshold: 5, salesVolume: 15 },
  { id: '4', name: '防蓝光平光镜片', category: 'LENS', price: 150, stock: 50, minThreshold: 10, salesVolume: 200 }
];
