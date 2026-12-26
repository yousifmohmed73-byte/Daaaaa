'use client';
import { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth, db } from '@/lib/firebase';
import { doc, getDoc } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const router = useRouter();

  const handleLogin = async (e: any) => {
    e.preventDefault();
    setErr('');
    try {
      const res = await signInWithEmailAndPassword(auth, email, password);
      const userDoc = await getDoc(doc(db, 'users', res.user.uid));
      if (userDoc.exists() && userDoc.data().role === 'admin') router.push('/admin');
      else router.push('/subjects');
    } catch (e: any) {
      setErr('بيانات الدخول غير صحيحة');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 glass rounded-2xl p-8">
      <h1 className="text-3xl font-bold gold-text text-center mb-6">تسجيل الدخول</h1>
      <form onSubmit={handleLogin} className="space-y-4">
        <input type="email" placeholder="البريد الإلكتروني" value={email} onChange={e => setEmail(e.target.value)}
          className="w-full p-3 rounded-lg bg-black/50 border border-yellow-700/30" required />
        <input type="password" placeholder="كلمة السر" value={password} onChange={e => setPassword(e.target.value)}
          className="w-full p-3 rounded-lg bg-black/50 border border-yellow-700/30" required />
        {err && <p className="text-red-500 text-sm">{err}</p>}
        <button type="submit" className="btn-red w-full py-3 rounded-lg">دخول</button>
      </form>
      <p className="text-center mt-4 text-sm text-gray-400">
        معندكش حساب؟ <Link href="/register" className="gold-text">سجل دلوقتي</Link>
      </p>
    </div>
  );
}
