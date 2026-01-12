
import React, { useState, useEffect } from 'react';
import { Member, Prescription, EyePrescription, Order, AppSettings } from '../types';
// Added missing Package icon to imports
import { ArrowLeft, Save, Printer, User, History, Calculator, CheckCircle, Package } from 'lucide-react';

interface PrescriptionPageProps {
  member: Member | null;
  onUpdate: (member: Member) => void;
  onBack: () => void;
  settings: AppSettings;
  onCompleteOrder: () => void;
}

const PrescriptionPage: React.FC<PrescriptionPageProps> = ({ member, onUpdate, onBack, settings, onCompleteOrder }) => {
  if (!member) return null;

  const [name, setName] = useState(member.name);
  const [gender, setGender] = useState(member.gender);
  const [age, setAge] = useState(member.age || '');
  const [birthday, setBirthday] = useState(member.birthday || '');

  const emptyRx: Prescription = { sph: '', cyl: '', ax: '', pd: '', ph: '', add: '', va: '' };
  const [currentRx, setCurrentRx] = useState<EyePrescription>({
    date: new Date().toISOString().split('T')[0],
    right: { ...emptyRx },
    left: { ...emptyRx }
  });

  const [orderInfo, setOrderInfo] = useState({
    frameModel: '',
    frameMaterial: '金属',
    lensName: '',
    lensRefractiveIndex: '1.60',
    lensCoating: '防蓝光',
    originalPrice: 0,
    discount: 10,
    actualAmount: 0
  });

  const [showPreview, setShowPreview] = useState(false);

  // Auto-fill old prescription if exists
  useEffect(() => {
    if (member.prescriptions && member.prescriptions.length > 0) {
      const last = member.prescriptions[0];
      setCurrentRx({
        ...last,
        date: new Date().toISOString().split('T')[0]
      });
    }
  }, [member]);

  const handleSave = () => {
    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      date: new Date().toISOString().split('T')[0],
      ...orderInfo,
      prescription: currentRx
    };

    const updatedMember: Member = {
      ...member,
      name,
      gender,
      age: Number(age),
      birthday,
      points: member.points + Math.floor(orderInfo.actualAmount * settings.pointsRate),
      prescriptions: [currentRx, ...member.prescriptions],
      orders: [newOrder, ...member.orders]
    };

    onUpdate(updatedMember);
    setShowPreview(true);
  };

  const calculateActual = () => {
    const amount = (orderInfo.originalPrice * orderInfo.discount) / 10;
    setOrderInfo(prev => ({ ...prev, actualAmount: amount }));
  };

  return (
    <div className="flex flex-col h-full bg-gray-50 pb-20">
      <div className="p-4 flex items-center gap-3 bg-white border-b sticky top-0 z-10">
        <button onClick={onBack} className="p-1"><ArrowLeft size={20} /></button>
        <h2 className="font-bold flex-1">
          {member.type === 'VIP' ? 'VIP 录入' : '普通消费'} - {member.phone || '散客'}
        </h2>
      </div>

      <div className="p-4 space-y-4">
        {/* Basic Info */}
        <section className="bg-white p-4 rounded-xl shadow-sm space-y-3">
          <div className="flex items-center gap-2 text-blue-600 font-semibold mb-2">
            <User size={18} />
            <span>客户基本信息</span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="text-xs text-gray-500">姓名</label>
              <input 
                value={name} onChange={e => setName(e.target.value)}
                className="w-full border-b py-1 outline-none focus:border-blue-500 text-lg" 
                placeholder="请输入姓名"
              />
            </div>
            <div>
              <label className="text-xs text-gray-500">性别</label>
              <select 
                value={gender} onChange={e => setGender(e.target.value as any)}
                className="w-full border-b py-1 outline-none bg-transparent"
              >
                <option value="Male">男</option>
                <option value="Female">女</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-gray-500">年龄</label>
              <input 
                type="number" value={age} onChange={e => setAge(e.target.value)}
                className="w-full border-b py-1 outline-none" 
                placeholder="年龄"
              />
            </div>
            <div className="col-span-2">
              <label className="text-xs text-gray-500">生日</label>
              <input 
                type="date" value={birthday} onChange={e => setBirthday(e.target.value)}
                className="w-full border-b py-1 outline-none"
              />
            </div>
          </div>
        </section>

        {/* Prescription Table */}
        <section className="bg-white p-4 rounded-xl shadow-sm">
          <div className="flex items-center justify-between text-blue-600 font-semibold mb-3">
            <div className="flex items-center gap-2">
              <Calculator size={18} />
              <span>验光处方</span>
            </div>
            {member.prescriptions.length > 0 && (
              <span className="text-[10px] bg-blue-100 px-2 py-0.5 rounded-full flex items-center gap-1">
                <History size={10} /> 已调用旧度数
              </span>
            )}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-center text-xs">
              <thead>
                <tr className="bg-gray-100 text-gray-600">
                  <th className="py-2 px-1">眼</th>
                  <th className="py-2 px-1">球镜(S)</th>
                  <th className="py-2 px-1">柱镜(C)</th>
                  <th className="py-2 px-1">轴位(A)</th>
                  <th className="py-2 px-1">瞳距</th>
                  <th className="py-2 px-1">瞳高</th>
                  <th className="py-2 px-1">Add</th>
                </tr>
              </thead>
              <tbody>
                <RxRow side="右 (R)" rx={currentRx.right} onChange={val => setCurrentRx({ ...currentRx, right: val })} />
                <RxRow side="左 (L)" rx={currentRx.left} onChange={val => setCurrentRx({ ...currentRx, left: val })} />
              </tbody>
            </table>
          </div>
        </section>

        {/* Order Details */}
        <section className="bg-white p-4 rounded-xl shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-blue-600 font-semibold">
            <Package size={18} />
            <span>镜架镜片信息</span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="text-xs text-gray-500">镜架型号/材质</label>
              <input 
                value={orderInfo.frameModel} onChange={e => setOrderInfo({ ...orderInfo, frameModel: e.target.value })}
                className="w-full border-b py-1 outline-none" placeholder="型号/品牌"
              />
            </div>
            <div className="col-span-2">
              <label className="text-xs text-gray-500">镜片名称/规格</label>
              <input 
                value={orderInfo.lensName} onChange={e => setOrderInfo({ ...orderInfo, lensName: e.target.value })}
                className="w-full border-b py-1 outline-none" placeholder="依视路/蔡司..."
              />
            </div>
            <div>
              <label className="text-xs text-gray-500">原价 (¥)</label>
              <input 
                type="number" 
                value={orderInfo.originalPrice} 
                onChange={e => setOrderInfo({ ...orderInfo, originalPrice: Number(e.target.value) })}
                onBlur={calculateActual}
                className="w-full border-b py-1 outline-none font-bold text-red-600"
              />
            </div>
            <div>
              <label className="text-xs text-gray-500">折扣 (折)</label>
              <input 
                type="number" 
                value={orderInfo.discount} 
                onChange={e => setOrderInfo({ ...orderInfo, discount: Number(e.target.value) })}
                onBlur={calculateActual}
                className="w-full border-b py-1 outline-none"
              />
            </div>
            <div className="col-span-2 flex justify-between items-center bg-blue-50 p-3 rounded-lg">
              <span className="text-gray-600 font-medium">实收金额:</span>
              <span className="text-2xl font-bold text-blue-700">¥ {orderInfo.actualAmount.toFixed(2)}</span>
            </div>
          </div>
        </section>

        <button 
          onClick={handleSave}
          className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform"
        >
          <Save size={20} />
          <span>确认并生成订单</span>
        </button>
      </div>

      {/* Print Preview Modal */}
      {showPreview && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-6">
          <div className="bg-white w-full max-w-sm rounded-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-4 border-b text-center bg-gray-50 relative">
              <h3 className="font-bold">热敏打印预览</h3>
              <button onClick={() => setShowPreview(false)} className="absolute right-4 top-4 text-gray-400">✕</button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-8 no-scrollbar bg-white">
              <div className="text-center font-bold text-xl mb-4">{settings.storeName}</div>
              <div className="border-t border-dashed border-gray-300 my-4"></div>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span>姓名:</span> <span>{name} ({gender})</span></div>
                <div className="flex justify-between"><span>电话:</span> <span>{member.phone || '散客'}</span></div>
                <div className="flex justify-between"><span>卡号:</span> <span className="text-[10px]">{member.id}</span></div>
                <div className="flex justify-between"><span>日期:</span> <span>{new Date().toLocaleString()}</span></div>
              </div>

              <div className="my-4 font-bold text-xs bg-gray-100 p-1 text-center">验光数据</div>
              <table className="w-full text-[10px] border-collapse mb-4">
                <thead>
                  <tr className="border-b">
                    <th className="text-left">眼</th><th className="text-center">S</th><th className="text-center">C</th><th className="text-center">A</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>右</td><td className="text-center">{currentRx.right.sph}</td><td className="text-center">{currentRx.right.cyl}</td><td className="text-center">{currentRx.right.ax}</td></tr>
                  <tr><td>左</td><td className="text-center">{currentRx.left.sph}</td><td className="text-center">{currentRx.left.cyl}</td><td className="text-center">{currentRx.left.ax}</td></tr>
                  <tr><td colSpan={4} className="pt-1 text-gray-500">瞳距: {currentRx.right.pd}/{currentRx.left.pd} mm</td></tr>
                </tbody>
              </table>

              <div className="my-4 font-bold text-xs bg-gray-100 p-1 text-center">商品详情</div>
              <div className="space-y-1 text-xs mb-4">
                <div>镜架: {orderInfo.frameModel} ({orderInfo.frameMaterial})</div>
                <div>镜片: {orderInfo.lensName} ({orderInfo.lensRefractiveIndex})</div>
              </div>

              <div className="border-t border-dashed border-gray-300 my-4"></div>
              <div className="text-right space-y-1">
                <div className="text-xs">原价: ¥{orderInfo.originalPrice.toFixed(2)}</div>
                <div className="text-xs">折扣: {orderInfo.discount}折</div>
                <div className="text-lg font-bold">应收: ¥{orderInfo.actualAmount.toFixed(2)}</div>
              </div>
              
              <div className="mt-8 text-[10px] text-center text-gray-400">
                地址: {settings.address}<br/>
                电话: {settings.contactPhone}<br/>
                谢谢惠顾，欢迎下次光临！
              </div>
            </div>

            <div className="p-4 bg-gray-50 flex gap-3">
              <button 
                onClick={() => { alert('蓝牙热敏打印机指令已发送！'); setShowPreview(false); onCompleteOrder(); }}
                className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2"
              >
                <Printer size={18} />
                打印
              </button>
              <button 
                onClick={() => { setShowPreview(false); onCompleteOrder(); }}
                className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-bold"
              >
                完成
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const RxRow: React.FC<{ side: string, rx: Prescription, onChange: (rx: Prescription) => void }> = ({ side, rx, onChange }) => (
  <tr className="border-b">
    <td className="py-3 px-1 font-bold text-gray-700 bg-gray-50">{side}</td>
    <td className="px-0.5">
      <input 
        type="tel" value={rx.sph} onChange={e => onChange({ ...rx, sph: e.target.value })}
        className="w-full text-center border-none outline-none focus:bg-blue-50 py-2 rounded" placeholder="0.00"
      />
    </td>
    <td className="px-0.5">
      <input 
        type="tel" value={rx.cyl} onChange={e => onChange({ ...rx, cyl: e.target.value })}
        className="w-full text-center border-none outline-none focus:bg-blue-50 py-2 rounded" placeholder="0.00"
      />
    </td>
    <td className="px-0.5">
      <input 
        type="tel" value={rx.ax} onChange={e => onChange({ ...rx, ax: e.target.value })}
        className="w-full text-center border-none outline-none focus:bg-blue-50 py-2 rounded" placeholder="0"
      />
    </td>
    <td className="px-0.5">
      <input 
        type="tel" value={rx.pd} onChange={e => onChange({ ...rx, pd: e.target.value })}
        className="w-full text-center border-none outline-none focus:bg-blue-50 py-2 rounded" placeholder="32"
      />
    </td>
    <td className="px-0.5">
      <input 
        type="tel" value={rx.ph} onChange={e => onChange({ ...rx, ph: e.target.value })}
        className="w-full text-center border-none outline-none focus:bg-blue-50 py-2 rounded" placeholder="18"
      />
    </td>
    <td className="px-0.5">
      <input 
        type="tel" value={rx.add} onChange={e => onChange({ ...rx, add: e.target.value })}
        className="w-full text-center border-none outline-none focus:bg-blue-50 py-2 rounded" placeholder="0.00"
      />
    </td>
  </tr>
);

export default PrescriptionPage;
