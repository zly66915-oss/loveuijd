
import React, { useState } from 'react';
import { BuyerRequest } from '../types';

interface BuyerRequestFormProps {
  onSuccess: (request: BuyerRequest) => void;
}

const BuyerRequestForm: React.FC<BuyerRequestFormProps> = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    wantedBrand: '',
    wantedModel: '',
    minYear: 2015,
    maxYear: new Date().getFullYear(),
    minBudget: '',
    maxBudget: '',
    minBudgetUsd: '',
    maxBudgetUsd: '',
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newRequest: BuyerRequest = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name,
      phone: formData.phone,
      wantedBrand: formData.wantedBrand,
      wantedModel: formData.wantedModel,
      yearRange: { min: Number(formData.minYear), max: Number(formData.maxYear) },
      budget: { min: Number(formData.minBudget), max: Number(formData.maxBudget) },
      budgetUsd: formData.maxBudgetUsd ? { min: Number(formData.minBudgetUsd || 0), max: Number(formData.maxBudgetUsd) } : undefined,
      notes: formData.notes,
      createdAt: new Date().toISOString(),
    };
    onSuccess(newRequest);
  };

  return (
    <div className="max-w-3xl mx-auto p-10 bg-white rounded-[3rem] shadow-2xl border border-gray-100">
      <h2 className="text-4xl font-black mb-4 text-gray-900 text-center tracking-tight">اطلب سيارة خاصة</h2>
      <p className="text-blue-600 font-black text-center text-xl bg-blue-50 px-8 py-3 rounded-2xl mb-12">
        اكتب تفاصيل سيارة شراء او بيع ونحنوا سوف نلاقيلك الانسب ويصلك طلبك على وتساب
      </p>
      
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <label className="block text-sm font-black text-gray-700">الاسم الكريم</label>
            <input 
              type="text" 
              className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-blue-500/10 outline-none font-bold" 
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-black text-gray-700">رقم الجوال</label>
            <input 
              type="tel" 
              placeholder="07xxxxxxxx"
              className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-blue-500/10 outline-none font-bold" 
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              required
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-black text-gray-700">الماركة المطلوبة</label>
            <input 
              type="text" 
              className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-blue-500/10 outline-none font-bold" 
              placeholder="مثال: لكزس"
              value={formData.wantedBrand}
              onChange={(e) => setFormData({...formData, wantedBrand: e.target.value})}
              required
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-black text-gray-700">الموديل</label>
            <input 
              type="text" 
              className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-blue-500/10 outline-none font-bold" 
              placeholder="مثال: ES 350"
              value={formData.wantedModel}
              onChange={(e) => setFormData({...formData, wantedModel: e.target.value})}
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <label className="block text-sm font-black text-gray-700">نطاق السنة (من - إلى)</label>
            <div className="flex gap-4">
              <input 
                type="number" 
                className="w-full px-4 py-4 rounded-2xl border border-gray-200 outline-none font-bold" 
                value={formData.minYear}
                onChange={(e) => setFormData({...formData, minYear: parseInt(e.target.value)})}
              />
              <input 
                type="number" 
                className="w-full px-4 py-4 rounded-2xl border border-gray-200 outline-none font-bold" 
                value={formData.maxYear}
                onChange={(e) => setFormData({...formData, maxYear: parseInt(e.target.value)})}
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-black text-gray-700">الميزانية بالدينار</label>
            <div className="flex gap-4">
              <input 
                type="number" 
                placeholder="من"
                className="w-full px-4 py-4 rounded-2xl border border-gray-200 outline-none font-black text-blue-600" 
                value={formData.minBudget}
                onChange={(e) => setFormData({...formData, minBudget: e.target.value})}
              />
              <input 
                type="number" 
                placeholder="إلى"
                className="w-full px-4 py-4 rounded-2xl border border-gray-200 outline-none font-black text-blue-600" 
                value={formData.maxBudget}
                onChange={(e) => setFormData({...formData, maxBudget: e.target.value})}
              />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-black text-gray-700">الميزانية بالدولار ($)</label>
          <div className="flex gap-4">
            <input 
              type="number" 
              placeholder="الحد الأدنى $"
              className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-green-500/10 focus:border-green-500 outline-none font-black text-green-600" 
              value={formData.minBudgetUsd}
              onChange={(e) => setFormData({...formData, minBudgetUsd: e.target.value})}
            />
            <input 
              type="number" 
              placeholder="الحد الأقصى $"
              className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-green-500/10 focus:border-green-500 outline-none font-black text-green-600" 
              value={formData.maxBudgetUsd}
              onChange={(e) => setFormData({...formData, maxBudgetUsd: e.target.value})}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-black text-gray-700">ملاحظات إضافية</label>
          <textarea 
            className="w-full px-6 py-4 rounded-[2rem] border border-gray-200 focus:ring-4 focus:ring-blue-500/10 outline-none transition min-h-[120px] font-bold"
            placeholder="مثال: يفضل لون أبيض، مواصفات خليجية، بدون صبغ..."
            value={formData.notes}
            onChange={(e) => setFormData({...formData, notes: e.target.value})}
          />
        </div>

        <button 
          type="submit" 
          className="w-full bg-slate-900 text-white py-6 rounded-3xl font-black text-2xl hover:bg-blue-600 transition-all shadow-2xl hover:shadow-blue-100 flex items-center justify-center gap-4 active:scale-95"
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
          إرسال طلب الشراء
        </button>
      </form>
    </div>
  );
};

export default BuyerRequestForm;
