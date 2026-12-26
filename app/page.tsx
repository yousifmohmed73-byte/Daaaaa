import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen">
      <section className="text-center py-24 px-6">
        <h1 className="text-5xl md:text-7xl font-black mb-6">
          <span className="text-red-600">بكالوريا</span> <span className="gold-text">برو</span>
        </h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10">
          منصتك الأولى لتوليد مشاريع الأبحاث بنظام البكالوريا المصرية — بضغطة واحدة، وبمواصفات الوزارة الرسمية.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link href="/subjects" className="btn-gold px-8 py-4 rounded-xl text-lg">ابدأ الآن</Link>
          <Link href="/register" className="btn-red px-8 py-4 rounded-xl text-lg">سجل مجاناً</Link>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto px-6 pb-16">
        <div className="glass rounded-2xl p-6 text-center">
          <div className="text-4xl mb-3">⚡</div>
          <h3 className="text-xl font-bold gold-text mb-2">توليد فوري</h3>
          <p className="text-gray-400 text-sm">بحث كامل بالذكاء الاصطناعي في ثوانٍ</p>
        </div>
        <div className="glass rounded-2xl p-6 text-center">
          <div className="text-4xl mb-3">📄</div>
          <h3 className="text-xl font-bold gold-text mb-2">PDF رسمي</h3>
          <p className="text-gray-400 text-sm">بغلاف وزارة التربية والتعليم</p>
        </div>
        <div className="glass rounded-2xl p-6 text-center">
          <div className="text-4xl mb-3">🎯</div>
          <h3 className="text-xl font-bold gold-text mb-2">فريد 100%</h3>
          <p className="text-gray-400 text-sm">لا يتشابه مع أي بحث آخر</p>
        </div>
      </section>
    </main>
  );
}
