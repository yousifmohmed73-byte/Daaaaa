import './globals.css';
import Link from 'next/link';

export const metadata = { title: 'بكالوريا برو | مشاريع الأبحاث', description: 'منصة أبحاث البكالوريا' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <nav className="glass sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-black">
            <span className="text-red-700">بكالوريا</span> <span className="gold-text">برو</span>
          </Link>
          <div className="flex gap-4 text-sm font-bold">
            <Link href="/" className="hover:gold-text">الرئيسية</Link>
            <Link href="/subjects" className="hover:gold-text">المواد</Link>
            <Link href="/my-research" className="hover:gold-text">أبحاثي</Link>
            <Link href="/payment" className="hover:gold-text">الدفع</Link>
            <Link href="/login" className="btn-red px-4 py-2 rounded-lg">دخول</Link>
          </div>
        </nav>
        {children}
        <footer className="text-center py-8 text-sm text-gray-500 border-t border-yellow-700/30 mt-16">
          بكالوريا برو © {new Date().getFullYear()} — جميع الحقوق محفوظة
        </footer>
      </body>
    </html>
  );
}
