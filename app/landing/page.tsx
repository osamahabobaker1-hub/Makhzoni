"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Landing() {
  const screenshots = [
    "/slide-1.png",
    "/slide-2.png",
    "/slide-3.png",
    "/slide-4.png",
    "/slide-5.png",
    "/slide-6.png",
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % screenshots.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [screenshots.length]);

  return (
    <main className="min-h-screen bg-[#aaacb0] dark:bg-[#07070a] text-white transition-colors duration-300 font-sans" dir="rtl">

      {/* Navigation */}
      <nav className="border-b border-white/10 dark:border-gray-800 px-4 sm:px-8 py-4 flex items-center justify-between backdrop-blur-md sticky top-0 z-50 bg-[#2f3133]/90 dark:bg-[#07070a]/90">
        <h1 className="text-lg sm:text-xl font-bold text-white flex items-center gap-1.5">
          مخزوني <span className="bg-purple-500 w-2.5 h-2.5 rounded-full inline-block"></span>
        </h1>
        <div className="flex items-center gap-3">
          <Link 
            href="/login" 
            className="bg-purple-600 hover:bg-purple-700 transition px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs font-bold shadow-lg shadow-purple-600/30 text-white"
          >
            جرب مجاناً 🚀
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-8 py-12 sm:py-20 text-center">
        <div className="inline-block bg-purple-600/20 border border-purple-500/40 text-purple-200 text-xs font-bold px-3 py-1.5 sm:px-4 sm:py-2 rounded-full mb-4 sm:mb-6 glow-btn">
          نظام إدارة المتاجر والمخزون الذكي ⚡
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight mb-4 sm:mb-6 text-white drop-shadow-sm">
          أدر متجرك باحترافية وسرعة
          <span className="text-purple-400"> بدون فوضى</span>
        </h1>
        <p className="text-gray-200 dark:text-gray-400 text-sm sm:text-lg mb-8 sm:mb-10 max-w-2xl mx-auto font-medium leading-relaxed">
          مخزوني نظام متكامل لإدارة المخزون، المبيعات السريعة (POS)، والتقارير المالية المباشرة —
          مصمم خصيصاً لتلبية احتياجات المتاجر في السوق العربي.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-stretch sm:items-center max-w-xs sm:max-w-none mx-auto">
          <Link 
            href="/login" 
            className="bg-purple-600 hover:bg-purple-700 transition px-8 py-3.5 rounded-xl text-xs font-bold text-white shadow-xl shadow-purple-600/40 glow-btn text-center"
          >
            ابدأ التجربة المجانية
          </Link>
          <a 
            href="#features" 
            style={{ backgroundColor: "#2f3133" }}
            className="border border-white/25 hover:border-white/50 transition px-8 py-3.5 rounded-xl text-xs font-bold text-white shadow-md text-center"
          >
            استكشف المميزات
          </a>
        </div>
      </section>

      {/* Dashboard Preview Slider (متجاوِب للجوال) */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="text-xl sm:text-3xl font-bold text-white mb-2">شاهد نظامك القادم بنفسك</h2>
          <p className="text-gray-200 dark:text-gray-400 text-xs sm:text-sm">لوحة تحكم احترافية تعكس أداء متجرك بدقة وفي مكان واحد</p>
        </div>
        <div 
          style={{ backgroundColor: "#2f3133" }} 
          className="relative rounded-2xl overflow-hidden border border-white/20 shadow-2xl glow-btn p-1.5 sm:p-2"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10 pointer-events-none" />
          
          {/* إطار الصورة: ارتفاع ديناميكي مخصص للجوال والشاشات الكبيرة */}
          <div className="relative w-full h-[220px] xs:h-[280px] sm:h-[420px] md:h-[480px] rounded-xl overflow-hidden bg-[#07070a]">
            {screenshots.map((src, index) => (
              <img
                key={src}
                src={src}
                alt={`لقطة شاشة ${index + 1}`}
                className={`absolute inset-0 w-full h-full object-contain bg-[#07070a] rounded-xl transition-opacity duration-1000 ${
                  index === currentSlide ? "opacity-100 scale-100" : "opacity-0 scale-105 pointer-events-none"
                }`}
              />
            ))}
          </div>

          {/* نقاط التنقل السريع */}
          <div className="absolute bottom-3 sm:bottom-6 left-1/2 transform -translate-x-1/2 z-20 flex gap-1.5 sm:gap-2">
            {screenshots.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 sm:h-3 rounded-full transition-all ${
                  index === currentSlide ? "bg-purple-500 w-6 sm:w-8" : "bg-white/50 w-2 sm:w-3 hover:bg-white"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          {[
            { value: "+500", label: "متجر يعتمد على النظام" },
            { value: "99.9%", label: "جاهزية واستقرار بالنظام" },
            { value: "24/7", label: "دعم فني متواصل ومباشر" },
          ].map((s) => (
            <div 
              key={s.label} 
              style={{ backgroundColor: "#2f3133" }}
              className="border border-white/20 rounded-2xl p-5 sm:p-6 text-center shadow-xl glow-btn"
            >
              <p className="text-2xl sm:text-3xl font-extrabold text-purple-400">{s.value}</p>
              <p className="text-gray-200 text-xs font-semibold mt-1 sm:mt-2">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="max-w-4xl mx-auto px-4 sm:px-8 py-8 sm:py-12">
        <h2 className="text-xl sm:text-3xl font-bold text-center mb-8 sm:mb-10 text-white">كل ما تحتاجه لتنمية تجارتك في مكان واحد</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {[
            { icon: "📦", title: "إدارة المخزون الذكية", desc: "أضف وعدّل وتابع منتجاتك وتنبيهات المخزون المنخفض بدقة كاملة." },
            { icon: "🛒", title: "نقطة بيع سريعة (POS)", desc: "سلة مشتريات فورية وطباعة فواتير مبسطة لعملائك بلحظات." },
            { icon: "📈", title: "تقارير مالية وتصدير", desc: "تابع الأرباح والإيرادات مع إمكانية تصدير البيانات إلى Excel و PDF." },
            { icon: "🎨", title: "تخصيص كامل لمتجرك", desc: "نوائم النظام وفق هويتك وألوانك ومتطلبات عملك الخاصة." },
          ].map((f) => (
            <div 
              key={f.title} 
              style={{ backgroundColor: "#2f3133" }}
              className="border border-white/20 rounded-2xl p-5 sm:p-6 hover:border-purple-500/60 transition shadow-xl glow-btn"
            >
              <div className="text-2xl sm:text-3xl mb-3">{f.icon}</div>
              <h3 className="text-sm sm:text-base font-bold mb-2 text-white">{f.title}</h3>
              <p className="text-gray-200 text-xs font-medium leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="max-w-4xl mx-auto px-4 sm:px-8 py-8 sm:py-12">
        <div 
          style={{ backgroundColor: "#2f3133" }}
          className="border border-white/25 rounded-3xl p-6 sm:p-12 text-center shadow-2xl glow-btn relative overflow-hidden"
        >
          <h2 className="text-xl sm:text-3xl font-bold mb-3 sm:mb-4 text-white">جاهز لتطوير أداء متجرك اليوم؟</h2>
          <p className="text-gray-200 text-xs sm:text-sm mb-6 sm:mb-8 font-medium">تواصل معنا وسنقوم بإعداد وتجهيز نظامك المخصص خلال 3 أيام فقط.</p>
          <a
            href="https://wa.me/+967738281535"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-600 hover:bg-emerald-700 transition px-6 sm:px-8 py-3.5 rounded-xl font-bold text-xs text-white shadow-xl shadow-emerald-600/30 inline-flex items-center justify-center gap-2 w-full sm:w-auto"
          >
            <span>📱</span> تواصل معنا مباشرة عبر واتساب
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 dark:border-gray-800 px-4 sm:px-8 py-6 text-center text-gray-200 dark:text-gray-400 text-xs font-medium">
        مخزوني © 2026 — جميع الحقوق محفوظة
      </footer>

    </main>
  );
}