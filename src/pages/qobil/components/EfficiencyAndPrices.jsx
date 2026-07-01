import React from 'react';

export default function EfficiencyAndPrices() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
      <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm lg:col-span-2">
        <h3 className="text-base font-bold text-gray-800 mb-6">Stansiya samaradorligi</h3>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase">Oqim tezligi</p>
            <p className="text-2xl font-black text-gray-900 mt-1">24 <span className="text-xs font-normal text-gray-500">avto/soat</span></p>
            <div className="w-full bg-gray-100 h-1.5 rounded-full mt-2 overflow-hidden">
              <div className="bg-emerald-500 h-full w-[80%]"></div>
            </div>
            <span className="text-[9px] font-bold text-emerald-600 block mt-1">Yuqori samaradorlik</span>
          </div>

          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase">Xizmat vaqti</p>
            <p className="text-2xl font-black text-gray-900 mt-1">3.5 <span className="text-xs font-normal text-gray-500">min/avto</span></p>
            <div className="w-full bg-gray-100 h-1.5 rounded-full mt-2 overflow-hidden">
              <div className="bg-blue-500 h-full w-[60%]"></div>
            </div>
            <span className="text-[9px] font-bold text-blue-600 block mt-1">Optimallashgan</span>
          </div>

          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase">Hozirgi quvvat</p>
            <p className="text-2xl font-black text-gray-900 mt-1">92%</p>
            <div className="w-full bg-gray-100 h-1.5 rounded-full mt-2 overflow-hidden">
              <div className="bg-red-500 h-full w-[92%]"></div>
            </div>
            <span className="text-[9px] font-bold text-red-600 block mt-1">Maksimal yuklama</span>
          </div>
        </div>
      </div>

      <div className="bg-blue-600 rounded-2xl p-6 text-white shadow-md flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold">Narxlar</h3>
            <span className="bg-blue-700 text-[10px] font-semibold px-2 py-0.5 rounded opacity-80">Yangilandi: 08:00</span>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center border-b border-blue-500 pb-2">
              <div>
                <p className="text-[10px] opacity-70 font-bold uppercase">Metan (M3)</p>
                <p className="text-xl font-black">3,750 UZS</p>
              </div>
              <span className="text-emerald-300 text-sm">📉</span>
            </div>
            <div className="flex justify-between items-center">
              <div>
                <p className="text-[10px] opacity-70 font-bold uppercase">Propan (L)</p>
                <p className="text-xl font-black">6,200 UZS</p>
              </div>
              <span className="text-white opacity-60 text-sm">➔</span>
            </div>
          </div>
        </div>
        <button className="w-full bg-white text-blue-600 font-bold text-sm py-2.5 rounded-xl mt-4 flex items-center justify-center gap-2 shadow hover:bg-gray-50 transition">
          💳 Oldindan to'lov
        </button>
      </div>
    </div>
  );
}