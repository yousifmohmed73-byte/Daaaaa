'use client';
import { useEffect, useState } from 'react';
import { db, auth } from '@/lib/firebase';
import { collection, getDocs, updateDoc, doc, setDoc, getDoc } from 'firebase/firestore';

export default function AdminPage() {
  const [stats, setStats] = useState({ users: 0, researches: 0 });
  const [pendingPayments, setPendingPayments] = useState<any[]>([]);
  const [settings, setSettings] = useState({ freeEnabled: true, paidEnabled: true, price: 20, freeLimit: 1 });

  useEffect(() => {
    const load = async () => {
      const usersSnap = await getDocs(collection(db, "users"));
      const resSnap = await getDocs(collection(db, "researches"));
      const paySnap = await getDocs(collection(db, "paymentRequests"));
      setStats({ users: usersSnap.size, researches: resSnap.size });
      setPendingPayments(paySnap.docs.map(d => ({ id: d.id, ...d.data() })).filter((p: any) => p.status === "pending"));
      const s = await getDoc(doc(db, "settings", "singleton"));
      if (s.exists()) setSettings(s.data() as any);
    };
    load();
  }, []);

  const saveSettings = async (newSettings: any) => {
    setSettings(newSettings);
    await setDoc(doc(db, "settings", "singleton"), newSettings);
  };

  const approvePayment = async (id: string, userId: string, points: number) => {
    await updateDoc(doc(db, "paymentRequests", id), { status: "approved", reviewedAt: Date.now() });
    const userRef = doc(db, "users", userId);
    const userSnap = await getDoc(userRef);
    const currentPoints = (userSnap.data()?.points || 0) + points;
    await updateDoc(userRef, { points: currentPoints });
    alert("تمت الموافقة وإضافة النقاط");
  };

  const rejectPayment = async (id: string) => {
    await updateDoc(doc(db, "paymentRequests", id), { status: "rejected", reviewedAt: Date.now() });
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-4xl font-black text-center mb-8"><span className="text-red-600">لوحة</span> <span className="gold-text">التحكم</span></h1>
      
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <div className="glass rounded-xl p-6 text-center"><p className="text-gray-400">عدد الطلاب</p><p className="text-4xl font-black gold-text">{stats.users}</p></div>
        <div className="glass rounded-xl p-6 text-center"><p className="text-gray-400">عدد الأبحاث</p><p className="text-4xl font-black gold-text">{stats.researches}</p></div>
        <div className="glass rounded-xl p-6 text-center"><p className="text-gray-400">طلبات دفع معلقة</p><p className="text-4xl font-black text-red-500">{pendingPayments.length}</p></div>
      </div>

      <div className="glass rounded-2xl p-6 mb-8">
        <h2 className="text-2xl font-bold gold-text mb-4">الإعدادات</h2>
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span>النظام المجاني:</span>
            <button onClick={() => saveSettings({ ...settings, freeEnabled: !settings.freeEnabled })}
              className={`px-4 py-2 rounded ${settings.freeEnabled ? 'bg-green-700' : 'bg-red-800'}`}>
              {settings.freeEnabled ? 'مفتوح' : 'مقفول'}
            </button>
          </div>
          <div className="flex justify-between items-center">
            <span>النظام المدفوع:</span>
            <button onClick={() => saveSettings({ ...settings, paidEnabled: !settings.paidEnabled })}
              className={`px-4 py-2 rounded ${settings.paidEnabled ? 'bg-green-700' : 'bg-red-800'}`}>
              {settings.paidEnabled ? 'مفتوح' : 'مقفول'}
            </button>
          </div>
          <div className="flex justify-between items-center">
            <span>عدد الفرص المجانية:</span>
            <input type="number" value={settings.freeLimit} onChange={e => saveSettings({ ...settings, freeLimit: +e.target.value })}
              className="w-20 p-2 rounded bg-black/50 border border-yellow-700/30" />
          </div>
        </div>
      </div>

      <div className="glass rounded-2xl p-6">
        <h2 className="text-2xl font-bold gold-text mb-4">طلبات الدفع المعلقة</h2>
        {pendingPayments.length === 0 ? <p className="text-gray-400">لا توجد طلبات</p> : (
          <div className="space-y-3">
            {pendingPayments.map((p: any) => (
              <div key={p.id} className="flex justify-between items-center bg-black/30 p-4 rounded-lg">
                <div>
                  <p><b>الطالب:</b> {p.userId}</p>
                  <p><b>المبلغ:</b> {p.amount} جنيه</p>
                  <p><b>رقم المحفظة:</b> {p.senderPhone}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => approvePayment(p.id, p.userId, p.points)} className="btn-gold px-4 py-2 rounded">قبول</button>
                  <button onClick={() => rejectPayment(p.id)} className="btn-red px-4 py-2 rounded">رفض</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
