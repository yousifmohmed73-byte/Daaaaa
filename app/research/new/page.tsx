'use client';
import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';

function NewResearchContent() {
  const params = useSearchParams();
  const subject = params.get('subject') || '';
  const topic = params.get('topic') || '';
  const [teamCount, setTeamCount] = useState(3);
  const [students, setStudents] = useState<string[]>(Array(6).fill(''));
  const [subQuestions, setSubQuestions] = useState<string[]>(Array(6).fill(''));
  const [mainQuestion, setMainQuestion] = useState('');
  const [reasons, setReasons] = useState<string[]>(Array(5).fill(''));
  const [supervisor, setSupervisor] = useState('');
  const [school, setSchool] = useState('');
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const generate = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/generate', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject, topic, mainQuestion, reason: reasons, teamCount,
          studentNames: students.slice(0, teamCount), supervisor, school, startDate,
          subQuestions: subQuestions.slice(0, teamCount)
        })
      });
      const data = await res.json();
      if (data.success) setResult(data.research);
      else alert('حدث خطأ: ' + data.error);
    } catch (e: any) { alert('حدث خطأ: ' + e.message); }
    setLoading(false);
  };

  const printPdf = () => window.print();

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-black text-center mb-2"><span className="text-red-600">مشروع</span> <span className="gold-text">بحثي</span></h1>
      <p className="text-center text-sm text-gray-400 mb-6">أول دفعة لنظام البكالوريا المصرية - الصف الثاني الثانوي - وزارة التربية والتعليم</p>

      {!result ? (
        <div className="glass rounded-2xl p-6 space-y-4">
          <div className="p-3 bg-red-900/30 rounded text-center text-sm">يتم إدخال بيانات هذا الجزء بشكل جماعي</div>
          <div><b className="gold-text">المادة:</b> {subject}</div>
          <div><b className="gold-text">عنوان المشروع:</b> {topic}</div>

          <div><label className="block mb-1">السؤال البحثي الرئيسي:</label>
            <input value={mainQuestion} onChange={e => setMainQuestion(e.target.value)} className="w-full p-3 rounded bg-black/50 border border-yellow-700/30" /></div>

          <div><label className="block mb-1">سبب اختيار المجموعة للسؤال (5 نقاط):</label>
            {reasons.map((r, i) => (
              <input key={i} value={r} onChange={e => { const n = [...reasons]; n[i] = e.target.value; setReasons(n); }}
                placeholder={`${i + 1}.`} className="w-full p-2 rounded bg-black/50 border border-yellow-700/30 mb-2" />
            ))}
          </div>

          <div><label className="block mb-2">عدد أعضاء الفريق:</label>
            <div className="flex gap-2 flex-wrap">
              {[1, 2, 3, 4, 5, 6].map(n => (
                <button key={n} onClick={() => setTeamCount(n)} className={`px-4 py-2 rounded-lg font-bold ${teamCount === n ? 'bg-blue-700' : 'bg-black/50 border border-yellow-700/30'}`}>{n}</button>
              ))}
            </div>
          </div>

          <div><label className="block mb-2">أسماء الطلاب (اختياري):</label>
            {Array.from({ length: teamCount }).map((_, i) => (
              <input key={i} value={students[i]} onChange={e => { const n = [...students]; n[i] = e.target.value; setStudents(n); }}
                placeholder={`الطالب ${i + 1}`} className="w-full p-2 rounded bg-black/50 border border-yellow-700/30 mb-2" />
            ))}
          </div>

          <div><label className="block mb-2">توزيع الأسئلة الفرعية:</label>
            {Array.from({ length: teamCount }).map((_, i) => (
              <input key={i} value={subQuestions[i]} onChange={e => { const n = [...subQuestions]; n[i] = e.target.value; setSubQuestions(n); }}
                placeholder={`السؤال الفرعي للطالب ${i + 1}`} className="w-full p-2 rounded bg-black/50 border border-yellow-700/30 mb-2" />
            ))}
          </div>

          <input value={supervisor} onChange={e => setSupervisor(e.target.value)} placeholder="اسم المعلم/المشرف" className="w-full p-3 rounded bg-black/50 border border-yellow-700/30" />
          <input value={school} onChange={e => setSchool(e.target.value)} placeholder="المدرسة والإدارة التعليمية" className="w-full p-3 rounded bg-black/50 border border-yellow-700/30" />
          <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className="w-full p-3 rounded bg-black/50 border border-yellow-700/30" />

          <button onClick={generate} disabled={loading} className="btn-gold w-full py-4 rounded-lg text-lg">
            {loading ? '⏳ جاري توليد البحث...' : '⚡ توليد البحث تلقائياً'}
          </button>
        </div>
      ) : (
        <div>
          <button onClick={printPdf} className="btn-gold px-6 py-3 rounded-lg mb-6">📥 تحميل PDF (طباعة / حفظ كـ PDF)</button>
          <div id="research-pdf" className="bg-white text-black p-10 rounded-lg">
            <div className="text-center border-b-2 border-yellow-600 pb-4 mb-6">
              <p className="font-bold">جمهورية مصر العربية</p>
              <p className="font-bold">وزارة التربية والتعليم والتعليم الفني</p>
              <h1 className="text-3xl font-black mt-4">{topic}</h1>
              <p className="mt-2">المادة: {subject} | المشرف: {supervisor}</p>
              <p>المدرسة: {school} | تاريخ البدء: {startDate}</p>
              <div className="text-sm mt-2">
                <b>أعضاء الفريق:</b> {students.slice(0, teamCount).map((s, i) => s || `الطالب ${i + 1}`).join(" - ")}
              </div>
            </div>
            <h2 className="text-xl font-bold mb-2">مقدمة</h2>
            <p className="whitespace-pre-line mb-4">{result.introduction}</p>
            <h2 className="text-xl font-bold mb-2">المنهجية</h2>
            <p className="whitespace-pre-line mb-4">{result.methodology}</p>
            {result.sections?.map((sec: any, i: number) => (
              <div key={i} className="mb-4">
                <h2 className="text-xl font-bold mb-2">{sec.title}</h2>
                <p className="whitespace-pre-line">{sec.content}</p>
              </div>
            ))}
            <h2 className="text-xl font-bold mb-2">النتائج</h2>
            <p className="whitespace-pre-line mb-4">{result.results}</p>
            <h2 className="text-xl font-bold mb-2">الخاتمة</h2>
            <p className="whitespace-pre-line mb-4">{result.conclusion}</p>
            <h2 className="text-xl font-bold mb-2">المراجع</h2>
            <ul className="list-disc pr-6">{result.references?.map((r: string, i: number) => <li key={i}>{r}</li>)}</ul>
          </div>
        </div>
      )}
    </div>
  );
}

export default function NewResearch() {
  return (
    <Suspense fallback={<div className="text-center p-10">جاري التحميل...</div>}>
      <NewResearchContent />
    </Suspense>
  );
}
