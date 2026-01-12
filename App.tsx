
import React, { useState, useEffect, useMemo } from 'react';
import { 
  Users, 
  FileText, 
  BarChart3, 
  Settings, 
  Search, 
  Plus, 
  Phone, 
  Calendar,
  Printer,
  ChevronRight,
  User as UserIcon,
  ShieldCheck,
  Package,
  ArrowLeft
} from 'lucide-react';
import { Member, MemberType, UserRole, AppSettings, EyePrescription, Order, InventoryItem } from './types';
import { INITIAL_SETTINGS, MOCK_MEMBERS, MOCK_INVENTORY } from './constants';
import HomePage from './pages/HomePage';
import PrescriptionPage from './pages/PrescriptionPage';
import DataPage from './pages/DataPage';
import SettingsPage from './pages/SettingsPage';
import StatsPage from './pages/StatsPage';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'home' | 'rx' | 'data' | 'settings' | 'stats'>('home');
  const [currentRole, setCurrentRole] = useState<UserRole>(UserRole.OWNER);
  const [members, setMembers] = useState<Member[]>(() => {
    const saved = localStorage.getItem('bm_members');
    return saved ? JSON.parse(saved) : MOCK_MEMBERS;
  });
  const [inventory, setInventory] = useState<InventoryItem[]>(() => {
    const saved = localStorage.getItem('bm_inventory');
    return saved ? JSON.parse(saved) : MOCK_INVENTORY;
  });
  const [settings, setSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem('bm_settings');
    return saved ? JSON.parse(saved) : INITIAL_SETTINGS;
  });
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);

  useEffect(() => {
    localStorage.setItem('bm_members', JSON.stringify(members));
  }, [members]);

  useEffect(() => {
    localStorage.setItem('bm_inventory', JSON.stringify(inventory));
  }, [inventory]);

  useEffect(() => {
    localStorage.setItem('bm_settings', JSON.stringify(settings));
  }, [settings]);

  const handleSelectMember = (member: Member | null) => {
    setSelectedMember(member);
    if (member) {
      setCurrentPage('rx');
    }
  };

  const updateMember = (updatedMember: Member) => {
    setMembers(prev => prev.map(m => m.id === updatedMember.id ? updatedMember : m));
    setSelectedMember(updatedMember);
  };

  const addMember = (newMember: Member) => {
    setMembers(prev => [newMember, ...prev]);
    setSelectedMember(newMember);
    setCurrentPage('rx');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage members={members} onSelectMember={handleSelectMember} onAddMember={addMember} />;
      case 'rx':
        return (
          <PrescriptionPage 
            member={selectedMember} 
            onUpdate={updateMember} 
            onBack={() => setCurrentPage('home')}
            settings={settings}
            onCompleteOrder={() => setCurrentPage('data')}
          />
        );
      case 'data':
        return <DataPage members={members} onSelectMember={handleSelectMember} onUpdateMember={updateMember} role={currentRole} />;
      case 'stats':
        return <StatsPage members={members} inventory={inventory} />;
      case 'settings':
        return (
          <SettingsPage 
            settings={settings} 
            setSettings={setSettings} 
            role={currentRole} 
            setRole={setCurrentRole} 
          />
        );
      default:
        return <HomePage members={members} onSelectMember={handleSelectMember} onAddMember={addMember} />;
    }
  };

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-white shadow-2xl relative overflow-hidden">
      {/* App Header */}
      <header className="bg-blue-600 text-white p-4 shadow-md flex justify-between items-center z-10">
        <div className="flex items-center gap-2">
          <div className="bg-white p-1 rounded-lg">
            <FileText className="text-blue-600" size={20} />
          </div>
          <h1 className="font-bold text-lg">{settings.storeName}</h1>
        </div>
        <div className="flex items-center gap-1 bg-blue-700 px-2 py-1 rounded text-xs">
          <ShieldCheck size={14} />
          {currentRole === UserRole.OWNER ? '老板模式' : '员工模式'}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto no-scrollbar pb-20 bg-gray-50">
        {renderPage()}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-200 flex justify-around items-center h-16 px-2 z-20">
        <NavButton 
          active={currentPage === 'home'} 
          onClick={() => setCurrentPage('home')} 
          icon={<Users size={20} />} 
          label="会员" 
        />
        <NavButton 
          active={currentPage === 'rx'} 
          onClick={() => { if(selectedMember) setCurrentPage('rx'); }} 
          icon={<FileText size={20} />} 
          label="处方" 
          disabled={!selectedMember}
        />
        <NavButton 
          active={currentPage === 'stats'} 
          onClick={() => setCurrentPage('stats')} 
          icon={<BarChart3 size={20} />} 
          label="数据" 
        />
        <NavButton 
          active={currentPage === 'data'} 
          onClick={() => setCurrentPage('data')} 
          icon={<Search size={20} />} 
          label="查询" 
        />
        <NavButton 
          active={currentPage === 'settings'} 
          onClick={() => setCurrentPage('settings')} 
          icon={<Settings size={20} />} 
          label="设置" 
        />
      </nav>
    </div>
  );
};

interface NavButtonProps {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  disabled?: boolean;
}

const NavButton: React.FC<NavButtonProps> = ({ active, onClick, icon, label, disabled }) => (
  <button 
    onClick={onClick}
    disabled={disabled}
    className={`flex flex-col items-center justify-center w-full h-full transition-colors ${
      active ? 'text-blue-600' : disabled ? 'text-gray-300' : 'text-gray-500 hover:text-blue-500'
    }`}
  >
    {icon}
    <span className="text-[10px] mt-1 font-medium">{label}</span>
  </button>
);

export default App;
