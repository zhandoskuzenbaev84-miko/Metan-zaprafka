
// import React from 'react';
// import { useLanguage } from '../../context/LanguageContext'



// function MeningChiptam() {
//   const { t } = useLanguage();
//   return (
//     <div className="flex min-h-[60vh] items-center justify-center px-4 text-center">
//       <p className="text-2xl font-bold text-slate-700 sm:text-3xl dark:text-slate-300">
//         {t('placeholder', 'Qobil', "Mening chiptam")}
//       </p>
//     </div>
//   );
// }

// // Sening shaxsiy komponentlaring (MeningChiptam.jsx bilan bitta papkada joylashgan)
// import Sidebar from './Sidebar';
// import ActiveTicket from './ActiveTicket';
// import RecentActivities from './RecentActivities';

// export default function MeningChiptam() {
//   return (
//     <div className="max-w-6xl mx-auto px-4 py-6 md:px-6">
      
//       {/* Grid tizimi: Chap tomon Sidebar, o'ng tomon asosiy qism */}
//       <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
//         {/* 1. Chap tomon (Sidebar) */}
//         <div className="lg:col-span-1">
//           <Sidebar />
//         </div>

//         {/* 2. O'ng tomon (Asosiy chipta va amallar) */}
//         <div className="lg:col-span-3 space-y-6">
//           {/* Faol chipta va QR kod */}
//           <ActiveTicket />
          
//           {/* Tarix va bonus banneri */}
//           <RecentActivities />
//         </div>

//       </div>

//     </div>
//   );
// }
import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

// Sening shaxsiy komponentlaring
import Sidebar from './Sidebar';
import ActiveTicket from './ActiveTicket';
import RecentActivities from './RecentActivities';

export default function MeningChiptam() {
  const { t } = useLanguage(); // Agar til tarjimalari kerak bo'lsa, shu yerda ishlating

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 md:px-6">
      
      {/* Grid tizimi: Chap tomon Sidebar, o'ng tomon asosiy qism */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* 1. Chap tomon (Sidebar) */}
        <div className="lg:col-span-1">
          <Sidebar />
        </div>

        {/* 2. O'ng tomon (Asosiy chipta va amallar) */}
        <div className="lg:col-span-3 space-y-6">
          {/* Faol chipta va QR kod */}
          <ActiveTicket />
          
          {/* Tarix va bonus banneri */}
          <RecentActivities />
        </div>

      </div>

    </div>
  );
}