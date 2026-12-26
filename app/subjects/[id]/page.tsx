'use client';
import { SUBJECTS } from '@/lib/subjects';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export default function SubjectTopics() {
  const params = useParams();
  const subject = SUBJECTS.find(s => s.id === params.id);
  if (!subject) return <div className="p-10 text-center">المادة غير موجودة</div>;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold gold-text mb-2">{subject.name}</h1>
      <p className="text-gray-400 mb-8">اختر موضوع البحث</p>
      <div className="space-y-4">
        {subject.topics.map((t, i) => (
          <Link key={i} href={`/research/new?subject=${subject.id}&topic=${encodeURIComponent(t)}`}
            className="glass rounded-xl p-5 block hover:border-yellow-500 transition">
            <span className="text-red-500 font-bold ml-2">{i + 1}.</span> {t}
          </Link>
        ))}
      </div>
    </div>
  );
}
