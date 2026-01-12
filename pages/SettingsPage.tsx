
import React from 'react';
import { AppSettings, UserRole } from '../types';
import { Store, Printer, Phone, MapPin, Percent, LogOut, ChevronRight, UserCircle2 } from 'lucide-react';

interface SettingsPageProps {
  settings: AppSettings;
  setSettings: (s: AppSettings) => void;
  role: UserRole;
  setRole: (r: UserRole) => void;
}

const SettingsPage: React.FC<SettingsPageProps> = ({ settings, setSettings, role, setRole }) => {
  const handleChange = (key: keyof AppSettings, val: any) => {
    setSettings({ ...settings, [key]: val });
  };

  return (
    <div className="p-4 space-y-6">
      {/* Profile Section */}
      <section className="bg-gradient-to-br from-blue-600 to-indigo-700 p-6 rounded-2xl shadow-lg text-white mb-8">
        <div className="flex items-center gap-4">
          <div className="bg-white/20 p-3 rounded-full backdrop-blur-md">
            <UserCircle2 size={40} />
          </div>
          <div>
            <h2 className="text-xl font-bold">{settings.storeName}</h2>
            <div className="flex items-center gap-1.5 text-blue-100 text-sm mt-1">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
              {role === UserRole.OWNER ? '管理员 (老板号)' : '店员 (操作员)'}
            </div>
          </div>
        </div>
      </section>

      {/* Settings Grid */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-2">管理设置</h3>
        
        {role === UserRole.OWNER && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <SettingItem 
              icon={<Store size={18} className="text-blue-500" />} 
              label="店铺名称" 
              value={settings.storeName}
              onChange={(v) => handleChange('storeName', v)}
            />
            <SettingItem 
              icon={<Phone size={18} className="text-green-500" />} 
              label="联系电话" 
              value={settings.contactPhone}
              onChange={(v) => handleChange('contactPhone', v)}
            />
            <SettingItem 
              icon={<MapPin size={18} className="text-red-500" />} 
              label="店铺地址" 
              value={settings.address}
              onChange={(v) => handleChange('address', v)}
            />
            <SettingItem 
              icon={<Percent size={18} className="text-orange-500" />} 
              label="积分比例 (1元=X分)" 
              value={settings.pointsRate.toString()}
              onChange={(v) => handleChange('pointsRate', Number(v))}
              type="number"
            />
          </div>
        )}

        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-2 mt-6">硬件设置</h3>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <SettingItem 
            icon={<Printer size={18} className="text-gray-500" />} 
            label="蓝牙打印机" 
            value={settings.printerName}
            onChange={(v) => handleChange('printerName', v)}
          />
        </div>

        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-2 mt-6">账户操作</h3>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <button 
            onClick={() => setRole(role === UserRole.OWNER ? UserRole.STAFF : UserRole.OWNER)}
            className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gray-100 rounded-lg">
                <UserCircle2 size={18} className="text-gray-600" />
              </div>
              <span className="text-sm font-medium">切换身份 (演示用)</span>
            </div>
            <div className="text-xs text-blue-600 font-bold bg-blue-50 px-2 py-1 rounded">切换到 {role === UserRole.OWNER ? '员工' : '老板'}</div>
          </button>
          
          <button 
            onClick={() => alert('已安全退出登录')}
            className="w-full flex items-center justify-between p-4 hover:bg-red-50 transition-colors text-red-500"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-50 rounded-lg">
                <LogOut size={18} />
              </div>
              <span className="text-sm font-medium">退出登录</span>
            </div>
            <ChevronRight size={16} className="text-gray-300" />
          </button>
        </div>
      </div>

      <div className="text-center pt-8 pb-12">
        <p className="text-[10px] text-gray-400">博明一数字管理平台 v1.0.2</p>
        <p className="text-[10px] text-gray-300 mt-1">© 2024 Bomingyi Optical Tech.</p>
      </div>
    </div>
  );
};

interface SettingItemProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  onChange: (val: string) => void;
  type?: string;
}

const SettingItem: React.FC<SettingItemProps> = ({ icon, label, value, onChange, type = "text" }) => (
  <div className="flex items-center gap-3 p-4 border-b border-gray-50 last:border-0">
    <div className="p-2 bg-gray-50 rounded-lg">{icon}</div>
    <div className="flex-1">
      <p className="text-[10px] text-gray-400 font-medium">{label}</p>
      <input 
        type={type} 
        value={value} 
        onChange={e => onChange(e.target.value)}
        className="w-full text-sm font-semibold outline-none focus:text-blue-600 bg-transparent"
      />
    </div>
    <ChevronRight size={16} className="text-gray-300" />
  </div>
);

export default SettingsPage;
