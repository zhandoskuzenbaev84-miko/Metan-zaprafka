import React from 'react';

export default function Sidebar() {
  return (
    <div className="space-y-4">
      {/* Profil kartasi */}
      <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm text-center">
        <img 
          src="https://placehold.co/150" 
          alt="User avatar" 
          className="w-20 h-20 rounded-full mx-auto object-cover border-2 border-gray-100"
        />
        <h3 className="text-base font-bold text-gray-900 mt-3">Asorbek Olimov</h3>
        <p className="text-xs text-gray-400 mt-0.5">+998 90 123 45 67</p>
        <span className="inline-block bg-emerald-100 text-emerald-600 text-[9px] font-bold px-3 py-1 rounded-full mt-3">
          Premium Foydalanuvchi
        </span>

        {/* Menyu */}
        <div className="mt-6 text-left space-y-1">
          <button className="w-full flex items-center gap-3 px-4 py-2.5 bg-blue-50 text-blue-600 rounded-xl text-xs font-bold transition">
            🎟️ Mening Chiptalarim
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-2.5 text-gray-500 rounded-xl text-xs font-semibold hover:bg-gray-50 transition">
            🕒 Tarix
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-2.5 text-gray-500 rounded-xl text-xs font-semibold hover:bg-gray-50 transition">
            ⚙️ Sozlamalar
          </button>
        </div>
      </div>

      {/* Statistika */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white border border-gray-100 rounded-xl p-3 shadow-sm text-center">
          <p className="text-[9px] font-bold text-gray-400 uppercase">Jami Navbatlar</p>
          <p className="text-lg font-black text-blue-600 mt-1">42</p>
        </div>
        <div className="bg-white border border-gray-100 rounded-xl p-3 shadow-sm text-center">
          <p className="text-[9px] font-bold text-gray-400 uppercase">Tejalgan Vaqt</p>
          <p className="text-lg font-black text-emerald-500 mt-1">8.5s</p>
        </div>
      </div>
    </div>
  );
}