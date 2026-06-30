
// import React from 'react';
// import { useLanguage } from '../../context/LanguageContext'

// const JonliTracker = () => {
//   const { t } = useLanguage()
//   return (
//     <div className="flex min-h-[60vh] items-center justify-center px-4 text-center">
//       <p className="text-2xl font-bold text-slate-700 sm:text-3xl dark:text-slate-300">
//         {t('placeholder', 'Qobil', "Jonli tracker")}
//       </p>
//     </div>
//   )
// }

// // Sening Jonli Tracker uchun shaxsiy komponentlaring (components papkasidan to'g'ri import)
// import EfficiencyAndPrices from './components/EfficiencyAndPrices';
// import PipelineMonitoring from './components/PipelineMonitoring';
// import RecommendationAlert from './components/RecommendationAlert';

// export default function JonliTracker() {
//   return (
//     <div className="max-w-6xl mx-auto px-4 py-6 md:px-6">
      
//       {/* 1. Sahifa sarlavhasi (Dizaynni ochib berish uchun qisqacha ma'lumot) */}
//       <div className="mb-6">
//         <h1 className="text-xl font-black text-gray-900 md:text-2xl tracking-tight">
//           Jonli Tracker
//         </h1>
//         <p className="text-xs text-gray-400 mt-1">
//           Metan zapravkalardagi joriy bosim, narxlar va samaradorlik ko'rsatkichlarini real vaqt rejimida kuzatish.
//         </p>
//       </div>

//       {/* 2. Asosiy bloklarning joylashuv tartibi */}
//       <div className="space-y-6">
        
//         {/* Tepadagi asosiy tavsiyalar yoki ogohlantirishlar bloki */}
//         <RecommendationAlert />

//         {/* O'rtadagi asosiy monitoring va grafiklar qismi */}
//         <PipelineMonitoring />

//         {/* Pastdagi samaradorlik va narxlar jadvali/ro'yxati */}
//         <EfficiencyAndPrices />

//       </div>

//     </div>
//   );
// }
import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

// Sening Jonli Tracker uchun shaxsiy komponentlaring (components papkasidan to'g'ri import)
import EfficiencyAndPrices from './components/EfficiencyAndPrices';
import PipelineMonitoring from './components/PipelineMonitoring';
import RecommendationAlert from './components/RecommendationAlert';

export default function JonliTracker() {
  const { t } = useLanguage(); // Agar kelajakda matnlarni tarjima qilmoqchi bo'lsangiz, shu yerda t() funksiyasidan foydalanasiz

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 md:px-6">
      
      {/* 1. Sahifa sarlavhasi (Dizaynni ochib berish uchun qisqacha ma'lumot) */}
      <div className="mb-6">
        <h1 className="text-xl font-black text-gray-900 md:text-2xl tracking-tight dark:text-white">
          Jonli Tracker
        </h1>
        <p className="text-xs text-gray-400 mt-1 dark:text-gray-400">
          Metan zapravkalardagi joriy bosim, narxlar va samaradorlik ko'rsatkichlarini real vaqt rejimida kuzatish.
        </p>
      </div>

      {/* 2. Asosiy bloklarning joylashuv tartibi */}
      <div className="space-y-6">
        
        {/* Tepadagi asosiy tavsiyalar yoki ogohlantirishlar bloki */}
        <RecommendationAlert />

        {/* O'rtadagi asosiy monitoring va grafiklar qismi */}
        <PipelineMonitoring />

        {/* Pastdagi samaradorlik va narxlar jadvali/ro'yxati */}
        <EfficiencyAndPrices />

      </div>

    </div>
  );
}