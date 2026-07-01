import React from 'react';

export default function ActiveTicket() {
  return (
    <div className="bg-white border-l-4 border-l-blue-600 border border-gray-100 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row justify-between gap-6 relative">
      <div className="flex-1">
        <div className="flex items-center gap-2 text-[10px] font-bold text-blue-600 uppercase tracking-wider">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-ping"></span>
          Faol Navbat
        </div>
        <h2 className="text-2xl font-black text-gray-900 mt-1">Chinoz Metan Gaz</h2>
        <p className="text-xs text-gray-400 mt-0.5">Toshkent viloyati, Chinoz tumani, M-39 yo'li</p>

        <div className="grid grid-cols-2 gap-4 mt-4 max-w-sm">
          <div className="bg-slate-50 rounded-xl p-3">
            <p className="text-[9px] text-gray-400 font-bold uppercase">Kolonka №</p>
            <p className="text-base font-black text-blue-600 mt-0.5">B-04</p>
          </div>
          <div className="bg-slate-50 rounded-xl p-3">
            <p className="text-[9px] text-gray-400 font-bold uppercase">Navbat raqami</p>
            <p className="text-base font-black text-blue-600 mt-0.5">#128</p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-5">
          <div className="flex justify-between items-center text-[10px] font-bold text-gray-500 mb-1">
            <span>Kutish vaqti</span>
            <span className="text-blue-600">12:44</span>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div className="bg-blue-600 h-full w-[65%]"></div>
          </div>
          <p className="text-[10px] text-gray-400 mt-1.5">Sizning navbatingizga taxminan 12 daqiqa qoldi</p>
        </div>
      </div>

      /********* QR Kod qismi *********/
      <div className="w-full md:w-52 border border-dashed border-gray-200 rounded-xl p-4 flex flex-col items-center justify-center bg-slate-50/50 text-center">
        <div className="bg-blue-600 p-4 rounded-xl shadow-inner w-32 h-32 flex items-center justify-center">
          {/* Real loyihada bu yerda qrcode kutubxonasi bo'ladi */}
          <div className="bg-white p-2 rounded-lg w-full h-full flex items-center justify-center font-bold text-xs">
            [QR KOD]
          </div>
        </div>
        <p className="text-[10px] font-bold text-gray-800 mt-3">CHECK-IN QR KODI</p>
        <p className="text-[9px] text-gray-400 mt-0.5">Zapravkaga kelganda ushbu kodni terminalga ko'rsating</p>
      </div>
    </div>
  );
}