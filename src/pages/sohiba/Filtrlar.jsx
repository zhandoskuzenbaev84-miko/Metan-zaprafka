import React, { useState } from 'react';

// 15 ta mukammal va realistik zapravka ma'lumotlari banki
const ZAPRAVKA_DATA = [
  { id: 1, name: "UNG Petrol", location: "Yunusobod", type: "Metan (CNG)", distance: 2.4, status: "Ochiq", hours: "24/7 ishlaydi", price: 3250, queueTime: 15, queueDensity: "Low Density", progress: "Yoqilg'i" },
  { id: 2, name: "Lukoil Energy", location: "Minor", type: "Propan (LPG)", distance: 5.8, status: "Ochiq", hours: "Tushlik: 13:00 - 14:00", price: 5400, queueTime: 45, queueDensity: "High Density", hasMap: true },
  { id: 3, name: "Mustang Station", location: "Chilonzor", type: "Metan (CNG)", distance: 12.1, status: "Yopiq", hours: "Ochilishi: 08:00", price: 3100, queueTime: null, queueDensity: "", progress: "" },
  { id: 4, name: "Uzbekneftegaz", location: "Sergeli", type: "Metan (CNG)", distance: 4.2, status: "Ochiq", hours: "24/7 ishlaydi", price: 3250, queueTime: 10, queueDensity: "Low Density", progress: "To'lov" },
  { id: 5, name: "Segas Gaz", location: "Mirzo Ulug'bek", type: "Propan (LPG)", distance: 15.5, status: "Ochiq", hours: "24/7 ishlaydi", price: 5300, queueTime: 30, queueDensity: "Medium Density", progress: "Kirish" },
  { id: 6, name: "Caravan Oil", location: "Yakkasaroy", type: "Metan (CNG)", distance: 8.0, status: "Ochiq", hours: "24/7 ishlaydi", price: 3250, queueTime: 25, queueDensity: "Medium Density", progress: "Yoqilg'i" },
  { id: 7, name: "Bek Petrol", location: "Bektemir", type: "Metan (CNG)", distance: 22.4, status: "Yopiq", hours: "Ochilishi: 06:00", price: 3150, queueTime: null, queueDensity: "" },
  { id: 8, name: "Grand Gas", location: "Uchtepa", type: "Propan (LPG)", distance: 1.2, status: "Ochiq", hours: "24/7 ishlaydi", price: 5400, queueTime: 50, queueDensity: "High Density", progress: "Kirish" },
  { id: 9, name: "Real Gas", location: "Olmazor", type: "Metan (CNG)", distance: 9.3, status: "Ochiq", hours: "Tushlik: 12:00 - 13:00", price: 3250, queueTime: 20, queueDensity: "Low Density", progress: "To'lov" },
  { id: 10, name: "Yashnobod Metan", location: "Yashnobod", type: "Metan (CNG)", distance: 14.7, status: "Ochiq", hours: "24/7 ishlaydi", price: 3200, queueTime: 5, queueDensity: "Low Density", progress: "Yoqilg'i" },
  { id: 11, name: "Shayxontohur Gaz", location: "Chorsu", type: "Metan (CNG)", distance: 3.1, status: "Ochiq", hours: "24/7 ishlaydi", price: 3250, queueTime: 18, queueDensity: "Low Density", progress: "Kirish" },
  { id: 12, name: "Euro Petrol", location: "Mirobod", type: "Propan (LPG)", distance: 7.5, status: "Ochiq", hours: "24/7 ishlaydi", price: 5350, queueTime: 40, queueDensity: "High Density" },
  { id: 13, name: "Mega Gas", location: "Qoraqamish", type: "Metan (CNG)", distance: 11.2, status: "Yopiq", hours: "Ochilishi: 07:00", price: 3100, queueTime: null, queueDensity: "" },
  { id: 14, name: "Sayhun Metan", location: "Sergeli 7", type: "Metan (CNG)", distance: 6.4, status: "Ochiq", hours: "24/7 ishlaydi", price: 3250, queueTime: 32, queueDensity: "Medium Density", progress: "To'lov" },
  { id: 15, name: "Eco Fuel", location: "Tashkent City", type: "Propan (LPG)", distance: 2.0, status: "Ochiq", hours: "24/7 ishlaydi", price: 5400, queueTime: 12, queueDensity: "Low Density", progress: "Yoqilg'i" }
];

export default function Filtrlar() {
  // Input holatlari (Interfeysdagi boshqaruvlar uchun)
  const [maxDistance, setMaxDistance] = useState(15);
  const [selectedTypes, setSelectedTypes] = useState({ metan: true, propan: false });
  const [statusFilter, setStatusFilter] = useState("Ochiq");

  // Qidirish tugmasi bosilganda filtrni qo'llash uchun state
  const [appliedFilters, setAppliedFilters] = useState({
    maxDistance: 15,
    selectedTypes: { metan: true, propan: false },
    statusFilter: "Ochiq"
  });

  // Pagination holati
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  // Checkbox o'zgarish funksiyasi
  const handleTypeChange = (type) => {
    setSelectedTypes(prev => ({ ...prev, [type]: !prev[type] }));
  };

  // Qidirish tugmasi mantiqi
  const handleSearch = () => {
    setAppliedFilters({ maxDistance, selectedTypes, statusFilter });
    setCurrentPage(1);
  };

  // Haqiqiy filtrlash mantiqi
  const filteredStations = ZAPRAVKA_DATA.filter(station => {
    if (station.distance > appliedFilters.maxDistance) return false;

    const matchesMetan = appliedFilters.selectedTypes.metan && station.type === "Metan (CNG)";
    const matchesPropan = appliedFilters.selectedTypes.propan && station.type === "Propan (LPG)";

    if (!appliedFilters.selectedTypes.metan && !appliedFilters.selectedTypes.propan) return false;
    if (!matchesMetan && !matchesPropan) return false;
    if (station.status !== appliedFilters.statusFilter) return false;

    return true;
  });

  // Sahifalash hisob-kitoblari
  const totalPages = Math.ceil(filteredStations.length / itemsPerPage) || 1;
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredStations.slice(indexOfFirstItem, indexOfLastItem);

  const stepsList = ["Kirish", "To'lov", "Yoqilg'i", "Chiqish"];

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6 font-sans text-[#1E293B]">

      {/* Sarlavha bosh qismi */}
      <div className="max-w-6xl mx-auto mb-8">
        <h1 className="text-4xl font-extrabold tracking-tight mb-2">Zapravkalarni Toping</h1>
        <p className="text-gray-500 font-medium text-base">Real vaqtdagi navbatlar va yoqilg'i narxlari bo'yicha saralang.</p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6 items-start">

        {/* CHAP PANEL: FILTRLAR INTERFEYSI */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-6">
          <div className="flex items-center gap-2 text-blue-600 font-bold border-b border-gray-100 pb-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="21" x2="4" y2="14"></line><line x1="4" y1="10" x2="4" y2="3"></line><line x1="12" y1="21" x2="12" y2="12"></line><line x1="12" y1="8" x2="12" y2="3"></line><line x1="20" y1="21" x2="20" y2="16"></line><line x1="20" y1="12" x2="20" y2="3"></line><line x1="2" y1="14" x2="6" y2="14"></line><line x1="10" y1="8" x2="14" y2="8"></line><line x1="18" y1="16" x2="22" y2="16"></line></svg>
            <span className="text-lg">Filtrlar</span>
          </div>

          {/* Masofa (Range Slider) */}
          <div>
            <div className="flex justify-between text-sm font-bold text-gray-700 mb-2">
              <span>Masofa (0-50km)</span>
            </div>
            <input
              type="range"
              min="0"
              max="50"
              value={maxDistance}
              onChange={(e) => setMaxDistance(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600 focus:outline-none"
            />
            <div className="flex justify-between text-xs font-semibold text-gray-400 mt-2">
              <span>0 km</span>
              <span className="text-blue-600 font-bold text-sm bg-blue-50 px-2 py-0.5 rounded-md">{maxDistance} km</span>
              <span>50 km</span>
            </div>
          </div>

          {/* Yoqilg'i turi */}
          <div>
            <span className="block text-sm font-bold text-gray-700 mb-3">Yoqilg'i turi</span>
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer select-none text-sm font-medium">
                <input
                  type="checkbox"
                  checked={selectedTypes.metan}
                  onChange={() => handleTypeChange('metan')}
                  className="w-5 h-5 rounded border-gray-300 text-blue-600 cursor-pointer accent-blue-600"
                />
                Metan (CNG)
              </label>
              <label className="flex items-center gap-3 cursor-pointer select-none text-sm font-medium">
                <input
                  type="checkbox"
                  checked={selectedTypes.propan}
                  onChange={() => handleTypeChange('propan')}
                  className="w-5 h-5 rounded border-gray-300 text-blue-600 cursor-pointer accent-blue-600"
                />
                Propan (LPG)
              </label>
            </div>
          </div>

          {/* Holat */}
          <div>
            <span className="block text-sm font-bold text-gray-700 mb-3">Holat</span>
            <div className="grid grid-cols-2 gap-2 bg-gray-100 p-1 rounded-xl">
              <button
                type="button"
                onClick={() => setStatusFilter("Ochiq")}
                className={`py-2 text-xs font-bold rounded-lg transition-all ${statusFilter === "Ochiq" ? "bg-blue-600 text-white shadow-sm" : "text-gray-500 hover:text-gray-900"}`}
              >
                Ochiq
              </button>
              <button
                type="button"
                onClick={() => setStatusFilter("Yopiq")}
                className={`py-2 text-xs font-bold rounded-lg transition-all ${statusFilter === "Yopiq" ? "bg-blue-600 text-white shadow-sm" : "text-gray-500 hover:text-gray-900"}`}
              >
                Yopiq
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSearch}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl shadow-md shadow-blue-200 transition-colors flex items-center justify-center gap-2 text-sm"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            Qidirish
          </button>
        </div>

        {/* O'NG PANEL: ZAPRAVKALAR CARD RO'YXATI */}
        <div className="col-span-1 md:col-span-3 space-y-4">
          {currentItems.length > 0 ? (
            currentItems.map((station) => {
              const activeIndex = stepsList.indexOf(station.progress);

              return (
                <div key={station.id} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 transition-all hover:shadow-md">

                  <div className="flex-1 space-y-2 w-full">
                    <div className="flex items-center gap-3">
                      <h3 className="text-xl font-bold text-slate-800">{station.name} — {station.location}</h3>
                      <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                        station.status === "Ochiq" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"
                      }`}>
                        ● {station.status}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-400 font-medium">
                      <div className="flex items-center gap-1.5">
                        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                        <span>{station.distance} km yaqinlikda</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                        <span>{station.hours}</span>
                      </div>
                    </div>

                    {/* Jonli progress chizig'i shu yerning o'zida render bo'ladi */}
                    {station.status === "Ochiq" && station.progress && (
                      <div className="relative w-full mt-4 flex items-center justify-between px-2">
                        <div className="absolute left-4 right-4 top-1/2 -translate-y-1/2 h-[3px] bg-gray-200 z-0">
                          <div
                            className="h-full bg-blue-600 transition-all duration-300"
                            style={{ width: `${activeIndex >= 0 ? (activeIndex / (stepsList.length - 1)) * 100 : 0}%` }}
                          />
                        </div>
                        {stepsList.map((step, idx) => {
                          const isDone = idx < activeIndex;
                          const isCurrent = idx === activeIndex;
                          return (
                            <div key={step} className="relative z-10 flex flex-col items-center">
                              <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors ${
                                isDone ? "bg-green-600 border-green-600" :
                                isCurrent ? "bg-blue-600 border-blue-600 scale-125 shadow-md shadow-blue-200" : "bg-white border-gray-300"
                              }`}>
                                {isDone && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                              </div>
                              <span className={`text-[10px] mt-1 font-medium ${isCurrent ? "text-blue-600 font-semibold" : "text-gray-400"}`}>
                                {step}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {station.hasMap && (
                      <div className="mt-4 relative rounded-xl overflow-hidden h-28 bg-sky-100 border border-sky-100 flex items-center justify-center">
                        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#0284c7_1px,transparent_1px)] [background-size:16px_16px]"></div>
                        <button type="button" onClick={() => window.open('https://maps.google.com', '_blank')} className="relative z-10 flex items-center gap-2 bg-white/90 backdrop-blur-sm shadow-sm hover:bg-white text-blue-600 font-bold px-4 py-2 rounded-xl text-xs transition-colors border border-blue-50">
                          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"></polygon><line x1="9" y1="3" x2="9" y2="18"></line><line x1="15" y1="6" x2="15" y2="21"></line></svg>
                          Kartada ko'rish
                        </button>
                      </div>
                    )}
                  </div>

                  {/* NARX VA NAVBAT INFO SEKTORI */}
                  <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-3 w-full sm:w-auto border-t sm:border-t-0 pt-3 sm:pt-0 border-gray-50">
                    <div className="flex items-center gap-3">
                      <div className="bg-slate-50 border border-slate-100 rounded-xl px-4 py-2 text-center min-w-[90px]">
                        <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                          {station.type.split(" ")[0]}
                        </span>
                        <span className="text-base font-extrabold text-blue-700">
                          {station.price.toLocaleString('uz-UZ')} <span className="text-[10px] font-normal text-gray-500">UZS</span>
                        </span>
                      </div>

                      <div className={`rounded-xl px-4 py-2 text-center min-w-[100px] ${
                        station.status === "Yopiq" ? "bg-gray-50 text-gray-300" :
                        station.queueDensity === "High Density" ? "bg-red-50 border border-red-100 text-red-600" :
                        station.queueDensity === "Medium Density" ? "bg-amber-50 border border-amber-100 text-amber-600" :
                        "bg-blue-50 border border-blue-100 text-blue-600"
                      }`}>
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-400">Navbat</span>
                        <span className="text-base font-extrabold block">
                          {station.queueTime ? `${station.queueTime} daqiqa` : "-- daqiqa"}
                        </span>
                        {station.queueDensity && (
                          <span className="text-[9px] font-bold block opacity-80">{station.queueDensity}</span>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={station.status === "Yopiq"}
                      onClick={() => alert(`${station.name} stansiyasiga muvaffaqiyatli navbat olindi!`)}
                      className={`w-full sm:w-auto font-bold py-2.5 px-5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all ${
                        station.status === "Yopiq"
                          ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                          : "bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-100"
                      }`}
                    >
                      <span>Navbat Olish</span>
                      {station.status === "Ochiq" && (
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
                      )}
                    </button>
                  </div>

                </div>
              );
            })
          ) : (
            <div className="bg-white p-12 text-center rounded-2xl border border-gray-100 text-gray-400 font-medium">
              Kechirasiz, filtrlarga mos keladigan zapravkalar topilmadi.
            </div>
          )}

          {/* PAGINATION */}
          {filteredStations.length > 0 && (
            <div className="flex items-center justify-center gap-1.5 pt-4">
              <button
                type="button"
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="w-9 h-9 border border-gray-200 bg-white rounded-full flex items-center justify-center text-gray-500 hover:border-gray-400 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  type="button"
                  onClick={() => setCurrentPage(page)}
                  className={`w-9 h-9 rounded-full text-sm font-bold transition-all ${
                    currentPage === page
                      ? "bg-blue-600 text-white shadow-md shadow-blue-100"
                      : "bg-white border border-gray-200 text-gray-600 hover:border-gray-400"
                  }`}
                >
                  {page}
                </button>
              ))}

              <button
                type="button"
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="w-9 h-9 border border-gray-200 bg-white rounded-full flex items-center justify-center text-gray-500 hover:border-gray-400 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}