'use client';
import { useState } from 'react';
import { db, auth } from '@/lib/firebase';
import { collection, addDoc } from 'firebase/firestore';

export default function PaymentPage() {
  const [senderPhone, setSenderPhone] = useState('');
  const [receiptUrl, setReceiptUrl] = useState('');
  const [sent, setSent] = useState(false);

  const submit = async (e: any) => {
    e.preventDefault();
    if (!auth.currentUser) return alert("سجل دخول أولاً");
    await addDoc(collection(db, "paymentRequests"), {
      userId: auth.currentUser.uid,
      amount: 20, points: 1,
      senderPhone, receiptUrl, status: "pending", createdAt: Date.now()
    });
    setSent(true);
  };

  return (
    <div className="max-w-md mx-auto p-6 mt-10 glass rounded-2xl">
      <h1 className="text-3xl font-bold gold-text text-center mb-4">الدفع (فودافون كاش)</h1>
      <p className="text-center mb-6">حوّل <b className="text-red-500">20 جنيه</b> على رقم: <b className="gold-text text-xl">01035649512</b></p>
      {sent ? <p className="text-center text-green-500 text-lg">✅ تم إرسال طلبك، انتظر موافقة الإدارة</p> :
        <form onSubmit={submit} className="space-y-4">
          <input value={senderPhone} onChange={e => setSenderPhone(e.target.value)} placeholder="رقم المحفظة اللي حوّلت منها" className="w-full p-3 rounded bg-black/50 border border-yellow-700/30" required />
          <input value={receiptUrl} onChange={e => setReceiptUrl(e.target.value)} placeholder="رابط صورة التحويل (اختياري)" className="w-full p-3 rounded bg-black/50 border border-yellow-700/30" />
          <button type="submit" className="btn-gold w-full py-3 rounded-lg">إرسال طلب الدفع</button>
        </form>}
    </div>
  );
}
