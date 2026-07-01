import React from 'react';

export default function PipelineMonitoring() {
  const queue = [
    { id: 1, label: 'Zapravka', icon: true, active: false },
    { id: 2, label: 'Servis tugallandi', desc: '01 | A 777 AA', active: false, img: 'https://placehold.co/60x40/png?text=🚗' },
    { id: 3, label: 'Sizning avtomobilingiz', desc: '40 | Z 001 ZZ', badge: 'XIZMATDA', active: true, img: 'https://placehold.co/60x40/png?text=🚘' },
    { id: 4, label: 'Navbatda: 1-chi', desc: '10 | B 222 BB', active: false, img: 'https://placehold.co/60x40/png?text=🚗' },
    { id: 5, label: 'Navbatda: 2-chi', desc: '01 | O 555 OO', active: false, img: 'https://placehold.co/60x40/png?text=🚗' },
  ];

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm mb-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2 font-bold text-gray-800">
          <span className="text-blue-600">📊</span> Pipeline Monitoring
        </div>
        <div className="flex gap-4 text-xs font-semibold text-gray-500">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span> Hozirgi (Siz)
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span> Navbatda
          </div>
        </div>
      </div>

      <div className="relative flex items-center justify-between overflow-x-auto py-4 min-w-[700px]">
        <div className="absolute top-1/2 left-0 right-0 h-1 bg-blue-600 -translate-y-6 z-0"></div>

        {queue.map((item) => (
          <div key={item.id} className="flex flex-col items-center flex-1 text-center relative z-10">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 ${item.active ? 'border-2 border-blue-600 bg-white shadow-md scale-110' : ''}`}>
              {item.icon ? (
                <div className="w-10 h-10 rounded-full bg-emerald-800 text-white flex items-center justify-center text-lg">⛽</div>
              ) : (
                <img src={item.img} alt="car" className="w-12 h-10 object-contain" />
              )}
            </div>
            {item.badge && (
              <span className="bg-blue-600 text-white text-[8px] font-bold px-2 py-0.5 rounded mb-1">{item.badge}</span>
            )}
            <p className={`text-xs font-bold ${item.active ? 'text-blue-600' : 'text-gray-400'}`}>{item.label}</p>
            {item.desc && <p className="text-[10px] font-medium text-gray-400 mt-0.5">{item.desc}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}