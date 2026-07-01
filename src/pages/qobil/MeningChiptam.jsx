import React from 'react';

// Sening shaxsiy komponentlaring (MeningChiptam.jsx bilan bitta papkada joylashgan)
import Sidebar from './Sidebar';
import ActiveTicket from './ActiveTicket';
import RecentActivities from './RecentActivities';

export default function MeningChiptam() {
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