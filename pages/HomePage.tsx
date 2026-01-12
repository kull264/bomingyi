
import React, { useState } from 'react';
import { Member, MemberType } from '../types';
import { Phone, UserPlus, UserCheck, Delete } from 'lucide-react';

interface HomePageProps {
  members: Member[];
  onSelectMember: (member: Member | null) => void;
  onAddMember: (member: Member) => void;
}

const HomePage: React.FC<HomePageProps> = ({ members, onSelectMember, onAddMember }) => {
  const [phoneNumber, setPhoneNumber] = useState('');

  const handleKeyPress = (key: string) => {
    if (phoneNumber.length < 11) {
      setPhoneNumber(prev => prev + key);
    }
  };

  const handleBackspace = () => {
    setPhoneNumber(prev => prev.slice(0, -1));
  };

  const generateDateIdPart = () => {
    const d = new Date();
    return `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  };

  const handleIdentify = (type: MemberType) => {
    if (phoneNumber.length < 11 && type === MemberType.VIP) {
      alert('请输入完整的11位手机号');
      return;
    }

    // Try finding existing member
    const existing = members.find(m => m.phone === phoneNumber);
    if (existing) {
      onSelectMember(existing);
      return;
    }

    // Create new
    const id = type === MemberType.VIP 
      ? `${phoneNumber}${generateDateIdPart()}`
      : `${Math.random().toString().slice(2, 13)}${generateDateIdPart()}`;

    const newMember: Member = {
      id,
      phone: type === MemberType.VIP ? phoneNumber : '',
      name: '',
      gender: 'Male',
      age: 0,
      type,
      points: 0,
      birthday: '',
      prescriptions: [],
      orders: []
    };
    onAddMember(newMember);
  };

  return (
    <div className="p-4 flex flex-col h-full bg-white">
      <div className="flex-1 flex flex-col items-center justify-center gap-6">
        {/* Display */}
        <div className="w-full bg-blue-50 border-2 border-blue-200 rounded-2xl p-6 text-center">
          <p className="text-gray-500 text-sm mb-1">请输入会员手机号</p>
          <div className="text-4xl font-bold tracking-widest text-blue-800 min-h-[3rem]">
            {phoneNumber || <span className="text-blue-200">138xxxx8888</span>}
          </div>
        </div>

        {/* Keypad */}
        <div className="grid grid-cols-3 gap-4 w-full max-w-xs">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map(num => (
            <KeypadButton key={num} onClick={() => handleKeyPress(num)} label={num} />
          ))}
          <div className="h-14"></div>
          <KeypadButton onClick={() => handleKeyPress('0')} label="0" />
          <button 
            onClick={handleBackspace}
            className="h-14 bg-gray-100 active:bg-gray-200 rounded-xl flex items-center justify-center text-gray-600 shadow-sm"
          >
            <Delete size={24} />
          </button>
        </div>

        {/* Actions */}
        <div className="flex w-full gap-4 mt-4">
          <button 
            onClick={() => handleIdentify(MemberType.GENERAL)}
            className="flex-1 bg-gray-800 text-white py-4 rounded-xl font-bold flex flex-col items-center justify-center gap-1 active:scale-95 transition-transform"
          >
            <UserPlus size={20} />
            <span>一般消费 / 散客</span>
          </button>
          <button 
            onClick={() => handleIdentify(MemberType.VIP)}
            className="flex-1 bg-blue-600 text-white py-4 rounded-xl font-bold flex flex-col items-center justify-center gap-1 shadow-lg shadow-blue-200 active:scale-95 transition-transform"
          >
            <UserCheck size={20} />
            <span>VIP 会员录入</span>
          </button>
        </div>
      </div>
      
      <div className="text-center text-xs text-gray-400 mt-8">
        博明一数字管理系统 v1.0.2
      </div>
    </div>
  );
};

const KeypadButton: React.FC<{ onClick: () => void, label: string }> = ({ onClick, label }) => (
  <button 
    onClick={onClick}
    className="h-14 bg-white border border-gray-200 active:bg-blue-50 active:border-blue-300 rounded-xl text-2xl font-semibold shadow-sm text-gray-700 flex items-center justify-center transition-all"
  >
    {label}
  </button>
);

export default HomePage;
