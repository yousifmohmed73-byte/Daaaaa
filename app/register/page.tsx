'use client';
import { useState } from 'react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth, db } from '@/lib/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const router = useRouter();

  const handleRegister = async (e: any) => {
    e.preventDefault();
    setErr('');
    try {
      const res = await createUserWithEmailAndPassword(auth, email, password);
      const isAdmin = res.user.uid === '2iITWpzO5UTqNBYKGkyBdeLGtxz2';
      await setDoc(doc(db, 'users', res.user.uid), {
        name, email, role: isAdmin ? 'admin' : 'student',
        freeUsed: false, points: 0, createdAt: Date.now()
      });
      router.push(isAdmin ? '/admin' : '/subjects');
    } catch (e: any) {
      setErr('فشل التسجيل: ' + e.message);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 glass rounded-2xl p-8">
      <h1 className="text-3xl font-bold gold-text text-center mb-6">إنشاء حساب</h1>
      <form onSubmit={handleRegister} className="space-y-4">
        <input placeholder="الاسم الكامل" value={name} onChange={e => setName(e.target.value)}
          className="w-full p-3 rounded-lg bg-black/50 border border-yellow-700/30" required />
        <input type="email" placeholder="البريد الإلكتروني" value={email} onChange={e => setEmail(e.target.value)}
          className="w-full p-3 rounded-lg bg-black/50 border border-yellow-700/30" required />
        <input type="password" placeholder="كلمة السر" value={password} onChange={e => setPassword(e.target.value)}
          className="w-full p-3 rounded-lg bg-black/50 border border-yellow-700/30" required />
        {err && <p className="text-red-500 text-sm">{err}</p>}
        <button type="submit" className="btn-gold w-full py-3 rounded-lg">تسجيل</button>
      </form>
      <p className="text-center mt-4 text-sm text-gray-400">
        عندك حساب؟ <Link href="/login" className="gold-text">ادخل</Link>
      </p>
    </div>
  );
}
