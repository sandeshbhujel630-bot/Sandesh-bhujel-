
import React, { useState } from 'react';
import { ShopItem, OrderState, User, AppView, SecurityLog, PointRequest, OrderRecord, Announcement } from './types';
import { DIAMOND_PACKAGES, WHATSAPP_NUMBER, MOCK_ORDERS, ADMIN_PIN, INITIAL_SECURITY_LOGS } from './constants';
import PackageCard from './components/PackageCard';
import HostingDashboard from './components/HostingDashboard';

const App: React.FC = () => {
  const [state, setState] = useState<OrderState>({
    uid: '',
    selectedPackage: null,
    user: null,
    view: 'landing',
    orderHistory: MOCK_ORDERS,
    isAdminAuthenticated: false,
    securityLogs: INITIAL_SECURITY_LOGS,
    packages: DIAMOND_PACKAGES,
    adminPin: ADMIN_PIN,
    adminQrCode: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=FireUpNRS_Payment',
    whatsappNumber: WHATSAPP_NUMBER,
    pointRequests: [],
    announcements: [
      { id: '1', text: '🔥 BIG SALE: Use points to get 10% extra diamonds!', timestamp: Date.now() },
      { id: '2', text: '📢 Contact Host on WhatsApp for bulk discounts.', timestamp: Date.now() - 100000 }
    ],
  });

  const [isLoading, setIsLoading] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);
  const [showWalletModal, setShowWalletModal] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [loadAmount, setLoadAmount] = useState('');
  const [transactionId, setTransactionId] = useState('');
  const [storeTab, setStoreTab] = useState<'diamonds' | 'memberships'>('diamonds');

  const addSecurityLog = (event: string, type: 'info' | 'warning' | 'critical' = 'info') => {
    const newLog: SecurityLog = {
      id: `sec_${Date.now()}`,
      event,
      type,
      timestamp: Date.now(),
    };
    setState(prev => ({
      ...prev,
      securityLogs: [...prev.securityLogs, newLog]
    }));
  };

  const handleUpdatePackage = (id: string, amount: number, price: number) => {
    setState(prev => ({
      ...prev,
      packages: prev.packages.map(p => p.id === id ? { ...p, amount, price } : p)
    }));
    addSecurityLog(`Price/Qty updated for item ${id}`, 'info');
  };

  const handleUpdatePin = (newPin: string) => {
    setState(prev => ({ ...prev, adminPin: newPin }));
    addSecurityLog('Host Access Pin changed', 'warning');
  };

  const handleUpdateQr = (newQr: string) => {
    setState(prev => ({ ...prev, adminQrCode: newQr }));
  };

  const handleUpdateWhatsapp = (newNumber: string) => {
    setState(prev => ({ ...prev, whatsappNumber: newNumber }));
  };

  const handleAddAnnouncement = (text: string) => {
    const newAnn: Announcement = { id: `ann_${Date.now()}`, text, timestamp: Date.now() };
    setState(prev => ({ ...prev, announcements: [newAnn, ...prev.announcements] }));
  };

  const handleDeleteAnnouncement = (id: string) => {
    setState(prev => ({ ...prev, announcements: prev.announcements.filter(a => a.id !== id) }));
  };

  const handleApprovePoints = (requestId: string) => {
    const request = state.pointRequests.find(r => r.id === requestId);
    if (!request) return;

    setState(prev => ({
      ...prev,
      user: prev.user ? { ...prev.user, walletBalance: prev.user.walletBalance + request.amount } : null,
      pointRequests: prev.pointRequests.map(r => r.id === requestId ? { ...r, status: 'approved' } : r)
    }));
    addSecurityLog(`Balance Load: +${request.amount} PTS to ${request.userName}`, 'info');
  };

  const handleRejectPoints = (requestId: string) => {
    setState(prev => ({
      ...prev,
      pointRequests: prev.pointRequests.map(r => r.id === requestId ? { ...r, status: 'rejected' } : r)
    }));
  };

  const handleCompleteOrder = (orderId: string) => {
    setState(prev => ({
      ...prev,
      orderHistory: prev.orderHistory.map(o => o.id === orderId ? { ...o, status: 'completed' } : o)
    }));
  };

  const handleSubmitPointRequest = () => {
    if (!state.user || !loadAmount || !transactionId) return;
    const newRequest: PointRequest = {
      id: `req_${Date.now()}`,
      userName: state.user.name,
      amount: parseFloat(loadAmount),
      transactionId: transactionId,
      status: 'pending',
      timestamp: Date.now(),
    };
    setState(prev => ({
      ...prev,
      pointRequests: [newRequest, ...prev.pointRequests]
    }));
    setLoadAmount('');
    setTransactionId('');
    setShowWalletModal(false);
    alert("Load request sent to host! Please wait for approval.");
  };

  const handleInAppOrder = () => {
    const pkg = state.selectedPackage!;
    
    // STRICT BALANCE SECURITY - REJECTS INVALID ORDERS
    if (!state.user || state.user.walletBalance < pkg.price) {
      alert("⚠️ INVALID ORDER: Your point balance is too low. Please load NRS points first.");
      setShowConfirmModal(false);
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      const itemName = pkg.type === 'diamonds' ? `${pkg.amount} Diamonds` : pkg.type === 'weekly' ? 'Weekly Membership' : 'Monthly Membership';
      
      const newOrder: OrderRecord = {
        id: `ord_${Date.now()}`,
        uid: state.uid,
        userName: state.user?.name || 'Guest',
        itemName: itemName,
        packageAmount: pkg.amount,
        price: pkg.price,
        status: 'pending',
        timestamp: Date.now(),
        method: 'wallet'
      };

      setState(prev => ({
        ...prev,
        user: prev.user ? { ...prev.user, walletBalance: prev.user.walletBalance - pkg.price } : null,
        orderHistory: [newOrder, ...prev.orderHistory],
        uid: '',
        selectedPackage: null
      }));
      setIsLoading(false);
      setShowConfirmModal(false);
      alert("Order Successful! Target UID: " + newOrder.uid);
    }, 1500);
  };

  const handlePinSubmit = () => {
    if (pinInput === state.adminPin) {
      setState(prev => ({ ...prev, isAdminAuthenticated: true }));
      setPinInput('');
    } else {
      setPinError(true);
      setPinInput('');
      setTimeout(() => setPinError(false), 2000);
    }
  };

  const handleLogin = (provider: 'google' | 'facebook') => {
    setState(prev => ({
      ...prev,
      user: {
        name: 'Gamer ' + (provider === 'google' ? 'Alpha' : 'Beta'),
        email: 'user@fireup.com',
        photo: `https://i.pravatar.cc/150?u=${provider}`,
        provider,
        walletBalance: 0,
      }
    }));
  };

  const filteredPackages = state.packages.filter(p => 
    storeTab === 'diamonds' ? p.type === 'diamonds' : p.type !== 'diamonds'
  );

  const isBalanceEnough = state.user && state.selectedPackage && state.user.walletBalance >= state.selectedPackage.price;
  const isFormValid = state.uid.length >= 8 && state.selectedPackage !== null && state.user !== null && isBalanceEnough;

  const userOrders = state.orderHistory.filter(o => o.userName === state.user?.name);

  if (state.view === 'landing') {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 space-y-8">
        <div className="text-center animate-in fade-in zoom-in duration-700">
          <div className="w-24 h-24 bg-orange-500 rounded-3xl mx-auto mb-6 flex items-center justify-center shadow-[0_0_50px_rgba(249,115,22,0.3)] rotate-12">
            <svg className="w-14 h-14 text-white -rotate-12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L3 9l9 13 9-13-9-7z" /></svg>
          </div>
          <h1 className="text-4xl font-black text-white italic tracking-tighter">FIRE<span className="text-orange-500">UP</span></h1>
          <p className="text-slate-500 font-bold uppercase tracking-[0.3em] text-[10px] mt-2">Professional FF Top-Up</p>
        </div>
        <div className="w-full max-w-sm space-y-4">
          <button onClick={() => setState(p => ({...p, view: 'store'}))} className="w-full bg-slate-900 border border-white/10 p-6 rounded-[2rem] flex items-center gap-6 group hover:bg-orange-500 transition-all shadow-xl active:scale-95">
            <div className="w-14 h-14 bg-orange-500 rounded-2xl flex items-center justify-center group-hover:bg-white"><svg className="w-8 h-8 text-white group-hover:text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg></div>
            <div className="text-left"><h3 className="text-lg font-black text-white uppercase italic">Open Store</h3><p className="text-xs text-slate-500 group-hover:text-white/80">Diamonds & Memberships</p></div>
          </button>
          <button onClick={() => setState(p => ({...p, view: 'admin'}))} className="w-full bg-slate-900 border border-white/10 p-6 rounded-[2rem] flex items-center gap-6 group hover:bg-indigo-600 transition-all shadow-xl active:scale-95">
            <div className="w-14 h-14 bg-indigo-500 rounded-2xl flex items-center justify-center group-hover:bg-white"><svg className="w-8 h-8 text-white group-hover:text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg></div>
            <div className="text-left"><h3 className="text-lg font-black text-white uppercase italic">Host Panel</h3><p className="text-xs text-slate-500 group-hover:text-white/80">Manage Prices & Orders</p></div>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen max-w-md mx-auto flex flex-col pb-48 bg-slate-950">
      <button onClick={() => setState(p => ({...p, view: 'landing', isAdminAuthenticated: false}))} className="fixed top-4 left-4 z-[100] w-10 h-10 bg-slate-900/50 backdrop-blur-xl rounded-full border border-white/10 flex items-center justify-center text-white"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg></button>
      
      {state.view === 'store' && state.user && (
        <button onClick={() => setShowHistoryModal(true)} className="fixed bottom-36 left-4 z-50 w-12 h-12 bg-slate-800 rounded-full shadow-2xl flex items-center justify-center border border-white/10 transition-transform active:scale-90">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
        </button>
      )}

      {state.view === 'store' ? (
        <>
          <header className="relative h-44 flex flex-col items-center justify-center p-6 overflow-hidden">
            <div className="absolute inset-0 bg-orange-500/10 blur-3xl rounded-full -top-10 scale-150"></div>
            <div className="relative z-10 text-center">
              <h1 className="text-3xl font-black text-white italic tracking-tighter">GAMER<span className="text-orange-500">STORE</span></h1>
              <p className="text-[10px] text-slate-500 tracking-[0.3em] font-black uppercase mt-1">Direct UID Delivery</p>
            </div>
          </header>

          <main className="flex-1 px-5 relative z-20 space-y-6">
            {/* ANNOUNCEMENT BOX */}
            {state.announcements.length > 0 && (
              <div className="bg-orange-500/5 border border-orange-500/20 rounded-2xl p-4 overflow-hidden shadow-xl animate-in slide-in-from-top duration-500">
                <div className="flex items-center gap-3 mb-2">
                   <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></div>
                   <p className="text-[10px] font-black text-orange-400 uppercase tracking-widest italic">Announcements</p>
                </div>
                <div className="space-y-3 max-h-28 overflow-y-auto pr-2 custom-scrollbar">
                  {state.announcements.map(ann => (
                    <div key={ann.id} className="text-xs text-slate-300 font-medium leading-relaxed italic border-l-2 border-orange-500/30 pl-3">
                      {ann.text}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {!state.user ? (
              <div className="flex flex-col items-center justify-center py-10 space-y-6">
                <h2 className="text-xl font-black italic">LOGIN TO START</h2>
                <div className="w-full space-y-3">
                  <button onClick={() => handleLogin('google')} className="w-full h-14 bg-white text-slate-950 rounded-2xl font-black shadow-lg">Login with Google</button>
                  <button onClick={() => handleLogin('facebook')} className="w-full h-14 bg-[#1877F2] text-white rounded-2xl font-black shadow-lg">Login with Facebook</button>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="glass-card rounded-3xl p-5 border border-orange-500/20 shadow-xl flex items-center justify-between">
                  <div><p className="text-[10px] text-slate-500 uppercase font-black tracking-widest mb-1">My Balance</p><h3 className="text-2xl font-black text-white italic">{state.user.walletBalance} PTS</h3></div>
                  <button onClick={() => setShowWalletModal(true)} className="bg-orange-500 text-white px-5 py-2.5 rounded-xl text-[10px] font-black shadow-lg transition-all active:scale-95 uppercase italic">Load NRS</button>
                </div>

                <div className="bg-slate-900/60 p-2 rounded-2xl border border-slate-800 flex gap-2">
                  <button onClick={() => setStoreTab('diamonds')} className={`flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${storeTab === 'diamonds' ? 'bg-orange-500 text-white shadow-lg' : 'text-slate-500'}`}>Diamonds</button>
                  <button onClick={() => setStoreTab('memberships')} className={`flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${storeTab === 'memberships' ? 'bg-orange-500 text-white shadow-lg' : 'text-slate-500'}`}>Memberships</button>
                </div>

                <section className="glass-card rounded-3xl p-6 shadow-xl">
                  <h2 className="text-xs font-black uppercase text-slate-400 mb-4 tracking-widest">Target Game UID</h2>
                  <input type="number" value={state.uid} onChange={e => setState(p=>({...p, uid: e.target.value}))} placeholder="Enter FF UID (e.g. 12345678)" className="w-full bg-slate-950 border-2 border-slate-800 rounded-2xl py-4 px-5 text-lg font-mono text-white focus:border-orange-500 outline-none transition-all" />
                </section>

                <section className="glass-card rounded-3xl p-6 shadow-xl">
                  <h2 className="text-xs font-black uppercase text-slate-400 mb-4 tracking-widest italic">Available Packages</h2>
                  <div className="grid grid-cols-2 gap-3">
                    {filteredPackages.map(pkg => (
                      <PackageCard key={pkg.id} pkg={pkg} isSelected={state.selectedPackage?.id === pkg.id} onSelect={p => setState(prev => ({ ...prev, selectedPackage: p }))} />
                    ))}
                  </div>
                </section>
              </div>
            )}
          </main>
        </>
