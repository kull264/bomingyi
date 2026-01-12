
import React, { useState, useMemo } from 'react';
import { Member, UserRole } from '../types';
import { Search, User, Phone, CreditCard, ChevronRight, Cake, Star, Trash2, Edit } from 'lucide-react';

interface DataPageProps {
  members: Member[];
  onSelectMember: (member: Member) => void;
  onUpdateMember: (member: Member) => void;
  role: UserRole;
}

const DataPage: React.FC<DataPageProps> = ({ members, onSelectMember, onUpdateMember, role }) => {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return members.filter(m => 
      m.name.toLowerCase().includes(q) || 
      m.phone.includes(q) || 
      m.id.toLowerCase().includes(q)
    );
  }, [members, query]);

  // Special alerts: Birthdays today
  const birthdayMembers = useMemo(() => {
    const today = new Date().toISOString().slice(5, 10); // MM-DD
    return members.filter(m => m.birthday?.slice(5, 10) === today);
  }, [members]);

  const handlePointsExchange = (member: Member) => {
    const pointsToUse = prompt(`当前积分: ${member.points}\n请输入扣除积分数量:`);
    if (pointsToUse && !isNaN(Number(pointsToUse))) {
      const num = Number(pointsToUse);
      if (num > member.points) {
        alert('积分不足！');
        return;
      }
      onUpdateMember({ ...member, points: member.points - num });
      alert('积分核减成功！');
    }
  };

  return (
    <div className="p-4 space-y-6">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        <input 
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="搜索姓名、电话或卡号..."
          className="w-full bg-white border border-gray-200 rounded-xl py-3 pl-10 pr-4 shadow-sm outline-none focus:border-blue-500 transition-colors"
        />
      </div>

      {/* Birthday Alerts */}
      {birthdayMembers.length > 0 && (
        <div className="bg-pink-50 border border-pink-100 rounded-xl p-3 flex items-center gap-3">
          <div className="bg-pink-500 text-white p-2 rounded-lg"><Cake size={20} /></div>
          <div className="flex-1">
            <h4 className="font-bold text-pink-800 text-sm">今日会员生日</h4>
            <p className="text-xs text-pink-600">{birthdayMembers.map(m => m.name).join('、')} 祝他们生日快乐！</p>
          </div>
        </div>
      )}

      {/* Results List */}
      <div className="space-y-3">
        <h3 className="font-bold text-gray-500 text-xs uppercase tracking-wider">会员列表 ({filtered.length})</h3>
        {filtered.map(member => (
          <div key={member.id} className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm relative group overflow-hidden">
            <div className="flex justify-between items-start">
              <div className="flex gap-3">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg ${
                  member.type === 'VIP' ? 'bg-gradient-to-br from-yellow-400 to-orange-500 shadow-md shadow-orange-100' : 'bg-blue-400'
                }`}>
                  {member.name ? member.name[0] : <User size={24} />}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-gray-800">{member.name || '未录入'}</span>
                    {member.type === 'VIP' && (
                      <span className="bg-orange-100 text-orange-600 text-[10px] px-1.5 py-0.5 rounded-md font-bold flex items-center gap-0.5">
                        <Star size={10} /> VIP
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-gray-500 mt-1 flex items-center gap-2">
                    <Phone size={12} /> {member.phone || '散客'}
                  </div>
                  <div className="text-[10px] text-gray-400 mt-0.5 flex items-center gap-1">
                    <CreditCard size={10} /> {member.id}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs text-blue-600 font-bold">积分: {member.points}</div>
                <button 
                  onClick={() => handlePointsExchange(member)}
                  className="text-[10px] text-gray-400 underline mt-1"
                >
                  积分兑换
                </button>
              </div>
            </div>

            <div className="mt-4 flex gap-2 pt-4 border-t border-gray-50">
              <button 
                onClick={() => onSelectMember(member)}
                className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-blue-50 text-blue-600 text-xs font-bold rounded-lg active:bg-blue-100"
              >
                <Edit size={14} /> 查看处方 / 配镜
              </button>
              {role === UserRole.OWNER && (
                <button 
                  className="px-3 flex items-center justify-center bg-gray-50 text-gray-400 rounded-lg"
                  onClick={() => alert('暂不支持删除，请在老板后台操作')}
                >
                  <Trash2 size={14} />
                </button>
              )}
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="text-center py-20 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
            <p className="text-gray-400 text-sm">未找到相关会员信息</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DataPage;
