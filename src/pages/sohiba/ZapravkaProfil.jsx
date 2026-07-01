import React, { useState } from 'react';

const ZapravkaProfil = () => {
  // Jonli holatlar uchun state'lar
  const [navbatSoni, setNavbatSoni] = useState(14);
  const [chiptaOlindi, setChiptaOlindi] = useState(false);
  const [currentStep, setCurrentStep] = useState("To'ldirish"); // Kirish, Xavfsizlik, To'ldirish, To'lov, Chiqish
  const [activeTab, setActiveTab] = useState("Metan");

  const steps = ["Kirish", "Xavfsizlik", "To'ldirish", "To'lov", "Chiqish"];

  // Chipta olish funksiyasi
  const handleGetTicket = () => {
    if (!chiptaOlindi) {
      setNavbatSoni(prev => prev + 1);
      setChiptaOlindi(true);
      alert("Muvaffaqiyatli navbatga turdingiz! Chipta raqamingiz: №" + (navbatSoni + 1));
    } else {
      alert("Siz allaqachon chipta olgansiz!");
    }
  };

  // Navbatdan chiqish funksiyasi
  const handleCancelTicket = () => {
    setNavbatSoni(prev => Math.max(14, prev - 1));
    setChiptaOlindi(false);
    alert("Navbatingiz bekor qilindi.");
  };

  return (
    <div className="min-h-screen bg-[#F1F5F9] p-4 md:p-8 flex justify-center items-start font-sans antialiased text-[#1E293B]">
      <div className="max-w-6xl w-full flex flex-col gap-5">
        
        {/* 1. ASOSIY BANNER (TEPADA TO'LIQ ENLI) */}
        <div className="relative h-64 md:h-80 w-full rounded-2xl md:rounded-3xl overflow-hidden shadow-md bg-gradient-to-br from-slate-800 via-slate-900 to-blue-950">
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#60a5fa_1px,transparent_1px)] [background-size:20px_20px]"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
          {/* Badge'lar */}
          <div className="absolute top-5 left-5 flex gap-2">
            <span className="bg-[#10B981] text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
              <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
              OCHIQ
            </span>
            <span className="bg-black/40 backdrop-blur-md text-white text-xs font-semibold px-2.5 py-1 rounded-full">
              ID: 44290
            </span>
          </div>

          {/* Sarlavhalar */}
          <div className="absolute bottom-6 left-6 text-white drop-shadow-sm">
            <h1 className="text-3xl md:text-4xl font-black tracking-tight">Maroqand Oil - Metro</h1>
            <p className="text-xs md:text-sm text-slate-200 flex items-center gap-1.5 mt-1.5 font-medium opacity-90">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              Toshkent sh., Chilonzor tumani, Bunyodkor ko'chasi
            </p>
          </div>
        </div>

        {/* 2 USTUNLI ASOSIY PANEL */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
          
          {/* CHAP USTUN (2 hissa joy oladi: Narxlar, Jonli Navbat, Qulayliklar) */}
          <div className="lg:col-span-2 space-y-5">
            
            {/* YOQILG'I NARXLARI BLOKI */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
              <h2 className="text-sm font-bold text-slate-700 flex items-center gap-2 mb-4 uppercase tracking-wider">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2.5"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
                Yoqilg'i Narxlari (2026)
              </h2> 

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* METAN */}
                <div className="border-l-4 border-blue-500 bg-slate-50/50 rounded-xl p-4 flex flex-col justify-between min-h-[120px]">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Metan</span>
                    <div className="flex items-baseline gap-1 mt-1">
                      <span className="text-3xl font-black text-blue-600 tracking-tight">3,800</span>
                      <span className="text-xs font-bold text-blue-500/80 uppercase">uzs / m³</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-600 mt-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    Navbat o'rtacha: 25 min
                  </div>
                </div>

                {/* PROPAN */}
                <div className="border-l-4 border-teal-500 bg-slate-50/50 rounded-xl p-4 flex flex-col justify-between min-h-[120px]">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Propan</span>
                    <div className="flex items-baseline gap-1 mt-1">
                      <span className="text-3xl font-black text-teal-600 tracking-tight">6,500</span>
                      <span className="text-xs font-bold text-teal-500/80 uppercase">uzs / L</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-600 mt-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    Navbat o'rtacha: 5 min
                  </div>
                </div>
              </div>
            </div>

            {/* JONLI NAVBAT HOLATI BLOKI */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="font-bold text-base text-slate-800">Jonli Navbat Holati</h3>
                  <p className="text-xs text-slate-400 font-medium mt-0.5">Hozirgi vaqtda terminaldagi harakat</p>
                </div>
                <div className="text-right flex items-baseline gap-1 bg-blue-50 px-3 py-1.5 rounded-xl">
                  <span className="text-3xl font-black text-blue-600 leading-none">{navbatSoni}</span>
                  <span className="text-[10px] font-bold text-slate-500 max-w-[70px] leading-tight text-left">mashina kutilmoqda</span>
                </div>
              </div>

              {/* NAVBAT CHIZIG'I (PRETTY TIMELINE) */}
              <div className="relative w-full flex items-center justify-between px-2 mt-8">
                {/* Orqa fon chizig'i */}
                <div className="absolute left-4 right-4 top-3.5 h-[4px] bg-slate-100 z-0">
                  <div 
                    className="h-full bg-blue-600 transition-all duration-500 rounded-full" 
                    style={{ width: `${(steps.indexOf(currentStep) / (steps.length - 1)) * 100}%` }}
                  />
                </div>

                {steps.map((step, idx) => {
                  const activeIndex = steps.indexOf(currentStep);
                  const isDone = idx < activeIndex;
                  const isCurrent = idx === activeIndex;

                  return (
                    <div 
                      key={step} 
                      className="relative z-10 flex flex-col items-center cursor-pointer group"
                      onClick={() => setCurrentStep(step)}
                    >
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 border-2 ${
                        isDone ? "bg-emerald-600 border-emerald-600 text-white shadow-sm shadow-emerald-100" : 
                        isCurrent ? "bg-blue-600 border-blue-600 text-white scale-110 shadow-lg shadow-blue-200" : "bg-white border-slate-200 text-slate-400"
                      }`}>
                        {isDone ? (
                          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                        ) : isCurrent ? (
                          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                        ) : (
                          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                        )}
                      </div>
                      <span className={`text-[10px] mt-2 font-bold tracking-tight transition-all ${
                        isCurrent ? "text-blue-600 font-black scale-105" : isDone ? "text-emerald-600" : "text-slate-400"
                      }`}>
                        {step}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* SMART QULAYLIKLAR */}
            <div className="grid grid-cols-3 gap-3">
              <div className="p-4 bg-white rounded-xl shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center gap-2">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12.55a11 11 0 0 1 14.08 0"></path><path d="M1.42 9a16 16 0 0 1 21.16 0"></path><path d="M8.53 16.11a6 6 0 0 1 6.95 0"></path><line x1="12" y1="20" x2="12.01" y2="20"></line></svg>
                </div>
                <span className="text-[11px] font-bold text-slate-700">Bepul WiFi</span>
              </div>

              <div className="p-4 bg-white rounded-xl shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center gap-2">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M17 8h1a4 4 0 1 1 0 8h-1"></path><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"></path><line x1="6" y1="2" x2="6" y2="4"></line><line x1="10" y1="2" x2="10" y2="4"></line><line x1="14" y1="2" x2="14" y2="4"></line></svg>
                </div>
                <span className="text-[11px] font-bold text-slate-700">Kafe / Market</span>
              </div>

              <div className="p-4 bg-white rounded-xl shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center gap-2">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                </div>
                <span className="text-[11px] font-bold text-slate-700">Yuvinish xonasi</span>
              </div>
            </div>

          </div>

          {/* O'NG USTUN (1 hissa joy oladi: Navbat olish, Xodimlar, Karta) */}
          <div className="space-y-5">
            
            {/* NAVBAT OLING VURGULI BLOKI */}
            <div className="bg-[#0B46CD] rounded-2xl p-6 text-white shadow-md flex flex-col justify-between min-h-[190px]">
              <div>
                <h3 className="font-extrabold text-xl tracking-tight">Navbat Oling</h3>
                <p className="text-xs text-blue-100/80 font-medium mt-1.5 leading-relaxed">
                  Vaxtingizni tejang, ilova orqali raqamli navbatga turing.
                </p>
              </div>
              
              {!chiptaOlindi ? (
                <button 
                  type="button"
                  onClick={handleGetTicket}
                  className="w-full bg-white hover:bg-slate-50 text-[#0B46CD] font-black text-xs py-3.5 rounded-xl shadow-md transition-all active:scale-[0.98] uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><rect x="3" y="4" width="18" height="12" rx="2"></rect><path d="M12 4v12"></path></svg>
                  CHIPTA OLISH
                </button>
              ) : (
                <button 
                  type="button"
                  onClick={handleCancelTicket}
                  className="w-full bg-red-500 hover:bg-red-600 text-white font-black text-xs py-3.5 rounded-xl shadow-md transition-all active:scale-[0.98] uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  BEKOR QILISH
                </button>
              )}
            </div>

            {/* XODIMLAR HOLATI */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 space-y-4">
              <h3 className="font-bold text-[11px] text-slate-400 uppercase tracking-widest">Xodimlar Holati</h3>
              
              <div className="space-y-2">
                {/* Xodim 1 */}
                <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-slate-200 overflow-hidden flex items-center justify-center font-bold text-xs text-slate-600">AQ</div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-800">Alisher Q.</h4>
                      <p className="text-[10px] text-slate-400 font-medium">Smena boshlig'i</p>
                    </div>
                  </div>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-sm border-2 border-white ring-1 ring-emerald-100"></span>
                </div>

                {/* Xodim 2 */}
                <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-slate-200 overflow-hidden flex items-center justify-center font-bold text-xs text-slate-600">JT</div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-800">Javohir T.</h4>
                      <p className="text-[10px] text-slate-400 font-medium">Katta operator</p>
                    </div>
                  </div>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-sm border-2 border-white ring-1 ring-emerald-100"></span>
                </div>

                {/* Xodim 3 */}
                <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-xl opacity-60">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center font-bold text-xs text-slate-400">MS</div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-800">Murod S.</h4>
                      <p className="text-[10px] text-slate-400 font-medium">Kassa (Tanaffus)</p>
                    </div>
                  </div>
                  <span className="w-2.5 h-2.5 rounded-full bg-red-400 shadow-sm border-2 border-white ring-1 ring-red-100"></span>
                </div>
              </div>
            </div>

            {/* GEOLOKATSIYA SKELETONI (KARTA) */}
            <div className="relative rounded-2xl overflow-hidden h-36 bg-sky-100 border border-slate-100 shadow-inner group">
              {/* Xarita simulyatsiyasi */}
              <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#0284c7_1px,transparent_1px)] [background-size:10px_10px]"></div>
              <div className="absolute top-1/2 left-1/4 w-32 h-[2px] bg-sky-300 rounded-full rotate-12"></div>
              <div className="absolute top-1/3 left-1/2 w-40 h-[2px] bg-sky-300 rounded-full -rotate-45"></div>
              
              {/* Markaz nuqtasi */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
                <div className="w-3 h-3 bg-blue-600 rounded-full animate-ping absolute"></div>
                <div className="w-3 h-3 bg-blue-600 rounded-full border-2 border-white shadow-sm relative"></div>
              </div>

              {/* Yo'nalish tugmasi */}
              <div className="absolute bottom-3 left-3 right-3 z-20">
                <button 
                  type="button" 
                  onClick={() => window.open('https://maps.google.com', '_blank')}
                  className="w-full flex items-center justify-between bg-white hover:bg-slate-50 text-slate-700 font-bold px-3 py-2 rounded-xl text-xs transition-all shadow-sm border border-slate-100"
                >
                  <span>Yo'nalishni ko'rish</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2.5"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"></polygon></svg>
                </button>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default ZapravkaProfil;