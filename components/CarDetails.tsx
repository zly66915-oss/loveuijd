
import React from 'react';
import { Car } from '../types';

interface CarDetailsProps {
  car: Car;
  onBack: () => void;
}

const CarDetails: React.FC<CarDetailsProps> = ({ car, onBack }) => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <button 
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-blue-600 font-black hover:bg-blue-50 px-6 py-2 rounded-xl transition-all"
      >
        <svg className="w-5 h-5 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M15 19l-7-7 7-7" /></svg>
        العودة للنتائج
      </button>

      <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-gray-100">
        <div className="grid md:grid-cols-2">
          <div className="p-0">
            <img src={car.image} className="w-full h-full object-cover min-h-[500px]" alt={car.model} />
          </div>
          
          <div className="p-10">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h1 className="text-4xl font-black text-gray-900 mb-2">{car.brand} {car.model}</h1>
                <p className="text-gray-400 text-lg font-bold">{car.year} | {car.location}</p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-black text-blue-600">
                  {car.price.toLocaleString()} <span className="text-sm">د.ع</span>
                </div>
                {car.priceUsd && (
                  <div className="text-xl font-bold text-green-600 mt-1">
                    $ {car.priceUsd.toLocaleString()}
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-gray-50 p-5 rounded-3xl border border-gray-100">
                <p className="text-gray-400 text-sm font-bold mb-1">الممشى</p>
                <p className="text-xl font-black text-gray-800">{car.mileage.toLocaleString()} كم</p>
              </div>
              <div className="bg-gray-50 p-5 rounded-3xl border border-gray-100">
                <p className="text-gray-400 text-sm font-bold mb-1">ناقل الحركة</p>
                <p className="text-xl font-black text-gray-800">{car.transmission}</p>
              </div>
              <div className="bg-gray-50 p-5 rounded-3xl border border-gray-100">
                <p className="text-gray-400 text-sm font-bold mb-1">المحرك</p>
                <p className="text-xl font-black text-gray-800">{car.engineSize}</p>
              </div>
              <div className="bg-gray-50 p-5 rounded-3xl border border-gray-100">
                <p className="text-gray-400 text-sm font-bold mb-1">اللون</p>
                <p className="text-xl font-black text-gray-800">{car.color}</p>
              </div>
            </div>

            <div className="mb-10">
              <h2 className="text-xl font-black text-gray-900 mb-4 border-r-4 border-blue-600 pr-4">وصف السيارة</h2>
              <p className="text-gray-500 font-bold leading-relaxed">
                {car.description}
              </p>
            </div>

            <div className="bg-blue-50 border border-blue-100 p-8 rounded-[2.5rem] flex items-center justify-between shadow-inner">
              <div>
                <p className="text-sm text-blue-600 font-bold opacity-60">البائع</p>
                <p className="text-xl font-black text-blue-900">{car.seller.name}</p>
              </div>
              <a 
                href={`tel:${car.seller.phone}`}
                className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-black hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 flex items-center gap-3 hover:scale-105 active:scale-95"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                اتصل الآن
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarDetails;
