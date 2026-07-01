import React from 'react';

// Sening Jonli Tracker uchun shaxsiy komponentlaring (components papkasidan to'g'ri import)
import EfficiencyAndPrices from './components/EfficiencyAndPrices';
import PipelineMonitoring from './components/PipelineMonitoring';
import RecommendationAlert from './components/RecommendationAlert';

export default function JonliTracker() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-6 md:px-6">
      
      {/* 1. Sahifa sarlavhasi (Dizaynni ochib berish uchun qisqacha ma'lumot) */}
      <div className="mb-6">
        <h1 className="text-xl font-black text-gray-900 md:text-2xl tracking-tight">
          Jonli Tracker
        </h1>
        <p className="text-xs text-gray-400 mt-1">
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