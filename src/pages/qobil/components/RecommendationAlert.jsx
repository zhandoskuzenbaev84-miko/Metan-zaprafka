import React from 'react';

export default function RecommendationAlert() {
  return (
    <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4 flex items-start justify-between gap-3 mb-6">
      <div className="flex gap-3">
        <span className="bg-emerald-600 text-white w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold mt-0.5">i</span>
        <div>
          <h4 className="text-xs font-bold text-emerald-800">Tavsiya</h4>
          <p className="text-xs text-emerald-700 mt-0.5 leading-relaxed">
            Hozirda stansiya o'rtacha yuklamada. Navbatdagi avtomobillar soni 10 tadan oshishi bilan kutish vaqti 25 daqiqagacha ko'payishi mumkin.
          </p>
        </div>
      </div>
      <a href="#" className="text-xs font-bold text-emerald-800 underline whitespace-nowrap hover:text-emerald-900">Xaritani ko'rish</a>
    </div>
  );
}