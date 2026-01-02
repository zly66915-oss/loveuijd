
import React from 'react';
import { Car } from '../types';

interface CarCardProps {
  car: Car;
  onClick: (car: Car) => void;
}

const CarCard: React.FC<CarCardProps> = ({ car, onClick }) => {
  return (
    <div 
      className="bg-white rounded-[3rem] border border-gray-50 overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.05)] hover:shadow-[0_40px_80px_rgba(0,0,0,0.12)] transition-all duration-700 cursor-pointer group flex flex-col h-full transform hover:-translate-y-3"
      onClick={() => onClick(car)}
    >
      <div className="relative aspect-[16/11] overflow-hidden">
        <img 
          src={car.image} 
          alt={`${car.brand} ${car.model}`}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <div className="absolute top-5 right-5 bg-white/95 backdrop-blur-md px-5 py-2 rounded-2xl text-sm font-black text-blue-600 shadow-xl border border-white/20">
          موديل {car.year}
        </div>
        <div className="absolute bottom-5 left-5 bg-slate-900/80 backdrop-blur-xl px-5 py-2 rounded-2xl text-xs font-black text-white flex items-center gap-2">
          <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
          {car.location}
        </div>
      </div>
      
      <div className="p-8 flex flex-col flex-1">
        <div className="mb-6">
          <h3 className="text-3xl font-black text-slate-900 mb-3 leading-tight group-hover:text-blue-600 transition-colors tracking-tighter">
            {car.brand} {car.model}
          </h3>
          
          <div className="space-y-2 bg-blue-50/50 p-4 rounded-3xl border border-blue-100/50">
            <p className="text-3xl font-black text-blue-600 tracking-tighter">
              {car.price.toLocaleString()} <span className="text-sm font-black text-blue-400">د.ع</span>
            </p>
            {car.priceUsd && (
              <p className="text-2xl font-black text-green-600 flex items-center gap-2">
                <span className="text-gray-300 text-lg">$</span>
                {car.priceUsd.toLocaleString()} 
                <span className="text-xs font-bold bg-green-100 px-2 py-1 rounded-lg">دولار</span>
              </p>
            )}
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4 text-sm text-slate-500 font-black mb-8">
          <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-2xl">
            <div className="bg-blue-100 p-1.5 rounded-lg text-blue-600">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </div>
            {car.engineSize}
          </div>
          <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-2xl">
             <div className="bg-blue-100 p-1.5 rounded-lg text-blue-600">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            {car.mileage.toLocaleString()} كم
          </div>
        </div>

        <button className="mt-auto w-full py-5 bg-slate-950 text-white font-black text-lg rounded-[1.8rem] group-hover:bg-blue-600 transition-all shadow-xl active:scale-95 flex items-center justify-center gap-3">
          تفاصيل السيارة
          <svg className="w-5 h-5 group-hover:translate-x-[-4px] transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M15 19l-7-7 7-7" /></svg>
        </button>
      </div>
    </div>
  );
};

export default CarCard;
