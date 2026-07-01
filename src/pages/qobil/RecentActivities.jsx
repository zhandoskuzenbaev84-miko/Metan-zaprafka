import React from 'react';

export default function RecentActivities() {
  const history = [
    { id: 1, name: 'Zangiota Metan Gaz', date: '14 Noyabr, 2023 • 18:30', price: "32 000 so'm", status: 'YAKUNLANGAN', color: 'emerald' },
    { id: 2, name: 'Sergeli Avto Gaz', date: '12 Noyabr, 2023 • 09:15', price: "28 500 so'm", status: 'YAKUNLANGAN', color: 'emerald' },
    { id: 3, name: 'Bektemir Propan', date: '10 Noyabr, 2023 • 21:45', price: "0 so'm", status: 'BEKOR QILINGAN', color: 'red' },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mt-6">
        <h3 className="text-sm font-bold text-gray-800">Oxirgi amallar</h3>
        <button className="text-xs font-bold text-blue-600 hover:underline">Barchasini ko'rish</button>
      </div>

      {/* Amallar ro'yxati */}
      <div className="space-y-2">
        {history.map((item) => (
          <div key={item.id} className="bg-white border border-gray-100 rounded-xl p-4 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-3">
              <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-base ${item.color === 'emerald' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-500'}`}>
                {item.color === 'emerald' ? '⛽' : '❌'}
              </div>
              <div>
                <p className="text-xs font-bold text-gray-800">{item.name}</p>
                <p className="text-[10px] text-gray-400 mt-0.5">{item.date}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs font-black text-gray-900">{item.price}</p>
              <span className={`inline-block text-[8px] font-bold px-2 py-0.5 rounded mt-1 ${item.color === 'emerald' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-500'}`}>
                {item.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Ko'k rangli Reklama/Bonus Banner */}
      <div className="bg-blue-600 rounded-2xl p-6 text-white shadow-md flex flex-col md:flex-row justify-between items-center gap-4 relative overflow-hidden">
        <div className="z-10 text-center md:text-left">
          <h3 className="text-lg font-black">Keyingi zapravka bepul!</h3>
          <p className="text-xs opacity-80 mt-1 max-w-md leading-relaxed">
            Siz yana 3 marta navbat olsangiz, 10% chegirma kuoniga ega bo'lasiz. E-Navbat bilan vaqtingizni va pulingizni tejang.
          </p>
          <button className="bg-white text-blue-600 font-bold text-xs px-5 py-2 rounded-xl mt-4 shadow hover:bg-gray-50 transition">
            Bonuslarni ko'rish
          </button>
        </div>
        
        {/* Sovg'a ikonka qismi */}
        <div className="w-24 h-24 bg-blue-500/50 rounded-full flex items-center justify-center text-4xl shadow-inner border border-blue-400/20">
          🎁
        </div>
      </div>
    </div>
  );
}