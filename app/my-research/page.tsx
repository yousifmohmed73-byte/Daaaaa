'use client';
import { useEffect, useState } from 'react';
import { db, auth } from '@/lib/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';

export default function MyResearch() {
  const [items, setItems] = useState<any[]>([]);
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async user => {
      if (!user) return;
      const q = query(collection(db, "researches"), where("userId", "==", user.uid));
      const snap = await getDocs(q);
      setItems(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, []);
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-black mb-6 text-center"><span className="text-red-600">أبحاثي</span></h1>
      {items.length === 0 ? <p className="text-center text-gray-400">لسه مفيش أبحاث</p> :
        <div className="space-y-4">{items.map(i => (
          <div key={i.id} className="glass rounded-xl p-4"><b className="gold-text">{i.topic || i.subject}</b></div>
        ))}</div>}
    </div>
  );
}
