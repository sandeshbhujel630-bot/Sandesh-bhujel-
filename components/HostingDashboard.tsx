
import React, { useState } from 'react';
import { OrderRecord, SecurityLog, ShopItem, PointRequest, Announcement } from '../types';

interface HostingDashboardProps {
  orders: OrderRecord[];
  securityLogs: SecurityLog[];
  packages: ShopItem[];
  pointRequests: PointRequest[];
  adminQrCode: string;
  whatsappNumber: string;
  announcements: Announcement[];
  onUpdatePackage: (id: string, amount: number, price: number) => void;
  onUpdatePin: (newPin: string) => void;
  onUpdateQr: (newQr: string) => void;
  onUpdateWhatsapp: (newNumber: string) => void;
  onApprovePoints: (requestId: string) => void;
  onRejectPoints: (requestId: string) => void;
  onCompleteOrder: (orderId: string) => void;
  onAddAnnouncement: (text: string) => void;
  onDeleteAnnouncement: (id: string) => void;
}

const HostingDashboard: React.FC<HostingDashboardProps> = ({ 
  orders, 
  securityLogs, 
  packages, 
  pointRequests,
  adminQrCode,
  whatsappNumber,
  announcements,
  onUpdatePackage,
  onUpdatePin,
  onUpdateQr,
  onUpdateWhatsapp,
  onApprovePoints,
  onRejectPoints,
  onCompleteOrder,
  onAddAnnouncement,
  onDeleteAnnouncement
}) => {
  const [newPin, setNewPin] = useState('');
  const [qrInput, setQrInput] = useState(adminQrCode);
  const [waInput, setWaInput] = useState(whatsappNumber);
  const [annInput, setAnnInput] = useState('');
  const [manageTab, setManageTab] = useState<'diamonds' | 'memberships'>('diamonds');

  const pendingRequests = pointRequests.filter(r => r.status === 'pending');
  const pendingOrders = orders.filter(o => o.status === 'pending');
  const filteredItems = packages.filter(p => manageTab === 'diamonds' ? p.type === 'diamonds' : p.type !== 'diamonds');

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <div className="grid grid-cols-2 gap-4">
        <div className="glass-card rounded-3xl p-5 border-l-4 border-l-orange-500 shadow-xl">
          <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1">Queue Orders</p>
          <h3 className="text-2xl font-black text-orange-400 italic">{pendingOrders.length} Ready</h3>
        </div>
        <div className="glass-card rounded-3xl p-5 border-l-4 border-l-indigo-500 shadow-xl">
          <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1">PTS Requests</p>
          <h3 className="text-2xl font-black text-indigo-400 italic">{pendingRequests.length} Check</h3>
        </div>
      </div>

      {/* Announcements Manager */}
      <section className="glass-card rounded-3xl p-6 shadow-xl border border-blue-500/20">
        <h2 className="text-lg font-black mb-4 text-white italic uppercase tracking-tighter flex items-center gap-2">
           <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" /></svg>
           Announcements
        </h2>
        <div className="flex gap-2 mb-4">
          <input 
            type="text" 
            value={annInput} 
            onChange={e => setAnnInput(e.target.value)} 
            placeholder="Important update..." 
            className="flex-1 bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-white text-[10px] outline-none focus:border-blue-500"
          />
          <button 
            onClick={() => { if(annInput) { onAddAnnouncement(annInput); setAnnInput(''); } }} 
            className="bg-blue-600 text-white px-5 rounded-xl text-[10px] font-black uppercase italic shadow-lg"
          >
            Add
          </button>
        </div>
        <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
          {announcements.map(ann => (
            <div key={ann.id} className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 flex justify-between items-center gap-2">
              <p className="text-[10px] text-slate-300 font-bold italic line-clamp-2">{ann.text}</p>
              <button onClick={() => onDeleteAnnouncement(ann.id)} className="text-red-500 hover:text-red-400 p-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
              </button>
            </div>
          ))}
          {announcements.length === 0 && <p className="text-center text-[9px] text-slate-600 font-black uppercase">No active announcements</p>}
        </div>
      </section>

      {/* Item Hosting Section */}
      <section className="glass-card rounded-3xl p-6 shadow-xl border border-slate-700">
        <h2 className="text-lg font-black mb-4 text-white italic uppercase tracking-tighter">Hosting Center</h2>
        
        <div className="flex gap-2 mb-4 bg-slate-950 p-1 rounded-xl">
          <button onClick={() => setManageTab('diamonds')} className={`flex-1 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${manageTab === 'diamonds' ? 'bg-orange-500 text-white' : 'text-slate-500'}`}>Diamonds</button>
          <button onClick={() => setManageTab('memberships')} className={`flex-1 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${manageTab === 'memberships' ? 'bg-orange-500 text-white' : 'text-slate-500'}`}>Memberships</button>
        </div>

        <div className="space-y-3">
          {filteredItems.map(pkg => (
            <div key={pkg.id} className="bg-slate-900/60 p-3 rounded-2xl border border-slate-800 flex flex-col gap-2">
              <div className="flex justify-between items-center px-1">
                <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">
                  {pkg.type === 'diamonds' ? `Diamond ID: ${pkg.id}` : `${pkg.type.toUpperCase()}`}
                </span>
              </div>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <input type="number" value={pkg.amount} onChange={e => onUpdatePackage(pkg.id, parseInt(e.target.value) || 0, pkg.price)} className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-xs font-black text-white" />
                  <span className="absolute right-3 top-2 text-[9px] text-slate-600 font-black">QTY</span>
                </div>
                <div className="relative flex-1">
                  <input type="number" value={pkg.price} onChange={e => onUpdatePackage(pkg.id, pkg.amount, parseFloat(e.target.value) || 0)} className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-xs font-black text-orange-500" />
                  <span className="absolute right-3 top-2 text-[9px] text-slate-600 font-black">NRS</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Gateway Configuration */}
      <section className="glass-card rounded-3xl p-6 shadow-xl space-y-4">
        <h2 className="text-lg font-black text-white italic uppercase tracking-tighter">Payment QR Host</h2>
        <div className="bg-white p-2 rounded-2xl w-24 h-24 mx-auto mb-2 border-2 border-slate-950">
           <img src={adminQrCode} alt="QR" className="w-full h-full object-contain" />
        </div>
        <div className="flex flex-col gap-2">
          <input type="text" value={qrInput} onChange={e => setQrInput(e.target.value)} placeholder="New QR Image URL" className="bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-white text-[10px]" />
          <button onClick={() => onUpdateQr(qrInput)} className="bg-orange-500 text-white py-3 rounded-xl text-[10px] font-black uppercase italic shadow-lg">Change Global QR</button>
        </div>
      </section>

      {/* Order Delivery */}
      <section className="glass-card rounded-3xl p-6 shadow-xl border border-orange-500/20">
        <h2 className="text-lg font-black mb-4 text-white italic uppercase tracking-tighter">Active Deliveries</h2>
        {pendingOrders.length === 0 ? (
          <div className="text-center py-6 text-slate-600 text-[10px] font-black uppercase italic">Everything Done!</div>
        ) : (
          <div className="space-y-4">
            {pendingOrders.map(ord => (
              <div key={ord.id} className="bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
                <div className="flex justify-between items-start mb-3">
                  <div className="space-y-1">
                    <p className="text-[10px] text-slate-500 uppercase font-black">Target UID</p>
                    <p className="text-lg font-mono font-black text-white bg-slate-950 px-2 rounded-lg select-all">{ord.uid}</p>
                    <p className="text-[9px] text-indigo-400 font-bold uppercase">{ord.userName}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-black text-orange-500 italic">{ord.itemName}</p>
                    <p className="text-[8px] text-slate-500 font-bold">NRS {ord.price}</p>
                  </div>
                </div>
                <button onClick={() => onCompleteOrder(ord.id)} className="w-full bg-green-500 text-slate-950 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg active:scale-95 transition-all">Mark as Delivered</button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Security Section */}
      <section className="glass-card rounded-3xl p-6 shadow-xl border border-red-500/10">
        <h2 className="text-xs font-black mb-4 text-red-500 uppercase tracking-widest italic">Host Access Pin</h2>
        <div className="flex gap-2">
          <input type="password" maxLength={4} value={newPin} onChange={(e) => setNewPin(e.target.value.replace(/\D/g, ''))} placeholder="New Pin" className="flex-1 bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-white font-mono tracking-widest text-sm outline-none" />
          <button onClick={() => { onUpdatePin(newPin); setNewPin(''); alert('Pin Updated!'); }} disabled={newPin.length !== 4} className="bg-white text-slate-950 px-6 rounded-xl font-black text-[10px] uppercase">Update</button>
        </div>
      </section>
    </div>
  );
};

export default HostingDashboard;
