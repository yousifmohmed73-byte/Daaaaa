'use client';
import { SUBJECTS } from '@/lib/subjects';
import Link from 'next/link';

export default function SubjectsPage() {
  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-4xl font-black text-center mb-8"><span className="text-red-600">المواد</span> <span className="gold-text">الدراسية</span></h1>
      <div className="grid md:grid-cols-3 gap-6">
        {SUBJECTS.map(s => (
          <Link key={s.id} href={`/subjects/${s.id}`} className="glass rounded-2xl p-6 hover:border-yellow-500 transition">
            <div className="text-5xl mb-3">{s.icon}</div>
            <h2 className="text-2xl font-bold gold-text mb-2">{s.name}</h2>
            <p className="text-gray-400 text-sm">{s.topics.length} موضوع بحثي</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
