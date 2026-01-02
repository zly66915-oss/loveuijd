
import React from 'react';
import { BuyerRequest } from '../types';

interface BuyerRequestListProps {
  requests: BuyerRequest[];
  onAddRequest: () => void;
}

const BuyerRequestList: React.FC<BuyerRequestListProps> = ({ requests, onAddRequest }) => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
        <div>
          <h1 className="text-4xl font-black text-gray-900 mb-2">طلبات الشراء الحالية</h1>
          <p className="text-gray-500 font-medium">سيارات يبحث عنها أشخاص حقيقيون الآن</p>
        </div>
        <button 
          onClick={onAddRequest}
          className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-blue-100 hover:bg-blue-700 transition flex items-center gap-2"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
          أضف طلبك الخاص
        </button>
      </div>

      {requests.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-[3rem] border border-gray-100 shadow-sm">
          <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-10 h-10 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          </div>
          <p className="text-xl font-bold text-gray-800">لا يوجد طلبات حالياً</p>
          <p className="text-gray-400">كن أول من يطلب سيارته المثالية</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {requests.map(req => (
            <div key={req.id} className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-md transition group">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 font-bold text-xl">
                  {req.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">{req.name}</h3>
                  <p className="text-xs text-gray-400">{new Date(req.createdAt).toLocaleDateString('ar-SA')}</p>
                </div>
              </div>

              <div className="mb-4">
                <h4 className="text-lg font-black text-blue-600 mb-1">{req.wantedBrand} {req.wantedModel}</h4>
                <div className="flex gap-2 flex-wrap text-sm">
                  <span className="bg-gray-100 px-3 py-1 rounded-full font-medium">سنة: {req.yearRange.min} - {req.yearRange.max}</span>
                  <span className="bg-green-50 text-green-700 px-3 py-1 rounded-full font-bold">ميزانية: {req.budget.max.toLocaleString()} دينار</span>
                </div>
              </div>

              {req.notes && (
                <p className="text-gray-600 text-sm mb-6 line-clamp-2">
                  "{req.notes}"
                </p>
              )}

              <a 
                href={`tel:${req.phone}`}
                className="w-full py-3 bg-gray-50 text-blue-600 font-bold rounded-xl flex items-center justify-center gap-2 group-hover:bg-blue-600 group-hover:text-white transition"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                تواصل مع المشتري
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BuyerRequestList;
