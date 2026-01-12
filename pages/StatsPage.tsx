
import React, { useMemo } from 'react';
import { Member, InventoryItem } from '../types';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  LineChart,
  Line
} from 'recharts';
import { TrendingUp, Users, Package, AlertTriangle, Briefcase } from 'lucide-react';

interface StatsPageProps {
  members: Member[];
  inventory: InventoryItem[];
}

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

const StatsPage: React.FC<StatsPageProps> = ({ members, inventory }) => {
  // Sales Trend Data (Mocked based on member orders)
  const salesData = useMemo(() => [
    { name: '1月', sales: 4500 },
    { name: '2月', sales: 3200 },
    { name: '3月', sales: 5800 },
    { name: '4月', sales: 4800 },
    { name: '5月', sales: 6200 },
    { name: '6月', sales: 7500 },
  ], []);

  // Age Distribution
  const ageData = useMemo(() => {
    const groups = { '青少年 (0-18)': 0, '青年 (19-35)': 0, '中年 (36-55)': 0, '老年 (55+)': 0 };
    members.forEach(m => {
      if (m.age <= 18) groups['青少年 (0-18)']++;
      else if (m.age <= 35) groups['青年 (19-35)']++;
      else if (m.age <= 55) groups['中年 (36-55)']++;
      else groups['老年 (55+)']++;
    });
    return Object.entries(groups).map(([name, value]) => ({ name, value }));
  }, [members]);

  // ABC Inventory Classification
  const abcInventory = useMemo(() => {
    const sorted = [...inventory].sort((a, b) => (b.salesVolume * b.price) - (a.salesVolume * a.price));
    const totalValue = sorted.reduce((acc, item) => acc + (item.salesVolume * item.price), 0);
    
    let cumulativeValue = 0;
    return sorted.map(item => {
      cumulativeValue += (item.salesVolume * item.price);
      let grade = 'C';
      if (cumulativeValue <= totalValue * 0.7) grade = 'A';
      else if (cumulativeValue <= totalValue * 0.9) grade = 'B';
      return { ...item, grade };
    });
  }, [inventory]);

  const stockAlerts = useMemo(() => {
    return inventory.filter(i => i.stock < i.minThreshold);
  }, [inventory]);

  return (
    <div className="p-4 space-y-6 pb-24">
      <div className="grid grid-cols-2 gap-3">
        <StatCard 
          icon={<Users className="text-blue-500" />} 
          title="会员总数" 
          value={members.length.toString()} 
          subtitle="+12% 本月"
        />
        <StatCard 
          icon={<TrendingUp className="text-green-500" />} 
          title="月销售额" 
          value="¥ 24,580" 
          subtitle="+8.5% 环比"
        />
      </div>

      {/* Sales Trend */}
      <section className="bg-white p-4 rounded-xl shadow-sm">
        <h3 className="font-bold text-gray-700 mb-4 flex items-center gap-2">
          <TrendingUp size={18} className="text-blue-500" /> 销售趋势预测
        </h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} 
              />
              <Bar dataKey="sales" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Member Portraits */}
      <section className="bg-white p-4 rounded-xl shadow-sm">
        <h3 className="font-bold text-gray-700 mb-4 flex items-center gap-2">
          <Briefcase size={18} className="text-purple-500" /> 会员画像分布
        </h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={ageData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {ageData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="grid grid-cols-2 gap-2 mt-2">
          {ageData.map((item, i) => (
            <div key={item.name} className="flex items-center gap-2 text-[10px] text-gray-500">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i] }}></div>
              {item.name}: {item.value}人
            </div>
          ))}
        </div>
      </section>

      {/* Inventory Alerts */}
      <section className="bg-white p-4 rounded-xl shadow-sm">
        <h3 className="font-bold text-gray-700 mb-4 flex items-center gap-2">
          <Package size={18} className="text-orange-500" /> 库存状态与预警
        </h3>
        <div className="space-y-3">
          {stockAlerts.map(item => (
            <div key={item.id} className="flex items-center justify-between bg-red-50 p-2 rounded-lg border border-red-100">
              <div className="flex items-center gap-2">
                <AlertTriangle size={14} className="text-red-500" />
                <span className="text-xs font-medium text-red-700">{item.name}</span>
              </div>
              <div className="text-xs font-bold text-red-600">剩余: {item.stock} / 阈值: {item.minThreshold}</div>
            </div>
          ))}
          {stockAlerts.length === 0 && <p className="text-center text-xs text-gray-400">目前库存充足</p>}
        </div>
      </section>

      {/* ABC Inventory */}
      <section className="bg-white p-4 rounded-xl shadow-sm overflow-hidden">
        <h3 className="font-bold text-gray-700 mb-4">ABC 分类法库存优化</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-[10px]">
            <thead>
              <tr className="bg-gray-100 text-gray-500 text-left">
                <th className="p-2">商品名称</th>
                <th className="p-2">销量</th>
                <th className="p-2">分类</th>
                <th className="p-2">建议</th>
              </tr>
            </thead>
            <tbody>
              {abcInventory.map(item => (
                <tr key={item.id} className="border-b border-gray-50">
                  <td className="p-2 font-medium">{item.name}</td>
                  <td className="p-2">{item.salesVolume}</td>
                  <td className="p-2">
                    <span className={`px-2 py-0.5 rounded-full font-bold ${
                      item.grade === 'A' ? 'bg-green-100 text-green-700' : 
                      item.grade === 'B' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-500'
                    }`}>
                      {item.grade}类
                    </span>
                  </td>
                  <td className="p-2 text-gray-500">
                    {item.grade === 'A' ? '重点关注/高周转' : item.grade === 'B' ? '常规周转' : '促销处理'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

const StatCard: React.FC<{ icon: React.ReactNode, title: string, value: string, subtitle: string }> = ({ icon, title, value, subtitle }) => (
  <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
    <div className="flex items-center gap-2 mb-2">
      <div className="p-2 bg-gray-50 rounded-lg">{icon}</div>
      <span className="text-[10px] text-gray-500 font-bold uppercase">{title}</span>
    </div>
    <div className="text-xl font-bold text-gray-800">{value}</div>
    <div className="text-[10px] text-gray-400 mt-1">{subtitle}</div>
  </div>
);

export default StatsPage;
