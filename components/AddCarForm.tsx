
import React, { useState } from 'react';

interface AddCarFormProps {
  onSuccess: (car: any) => void;
}

const AddCarForm: React.FC<AddCarFormProps> = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    year: new Date().getFullYear(),
    price: '',
    priceUsd: '',
    mileage: '',
    fuelType: 'بنزين',
    transmission: 'أوتوماتيك',
    engineSize: '',
    color: '',
    location: '',
    description: '',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newCar = {
      ...formData,
      id: Math.random().toString(36).substr(2, 9),
      price: Number(formData.price),
      priceUsd: formData.priceUsd ? Number(formData.priceUsd) : undefined,
      mileage: Number(formData.mileage),
      seller: { name: 'المستخدم الحالي', phone: '07xxxxxxxx' }
    };
    onSuccess(newCar);
  };

  return (
    <div className="max-w-3xl mx-auto p-10 bg-white rounded-[3rem] shadow-2xl border border-gray-100">
      <div className="mb-10 text-center">
        <h2 className="text-4xl font-black text-gray-900 mb-4 tracking-tight">أضف سيارتك للبيع</h2>
        <p className="text-blue-600 font-black text-xl bg-blue-50 inline-block px-8 py-3 rounded-2xl">
          اكتب تفاصيل سيارة شراء او بيع ونحنوا سوف نلاقيلك الانسب ويصلك طلبك على وتساب
        </p>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <label className="block text-sm font-black text-gray-700">الماركة</label>
            <input 
              type="text" 
              className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none font-bold" 
              placeholder="مثال: تويوتا"
              value={formData.brand}
              onChange={(e) => setFormData({...formData, brand: e.target.value})}
              required
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-black text-gray-700">الموديل</label>
            <input 
              type="text" 
              className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none font-bold" 
              placeholder="مثال: كامري"
              value={formData.model}
              onChange={(e) => setFormData({...formData, model: e.target.value})}
              required
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-black text-gray-700">السنة</label>
            <input 
              type="number" 
              className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-blue-500/10 outline-none font-bold" 
              value={formData.year}
              onChange={(e) => setFormData({...formData, year: parseInt(e.target.value)})}
              required
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-black text-gray-700">المكان</label>
            <input 
              type="text" 
              className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-blue-500/10 outline-none font-bold" 
              placeholder="المدينة"
              value={formData.location}
              onChange={(e) => setFormData({...formData, location: e.target.value})}
              required
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-black text-gray-700">السعر (دينار عراقي)</label>
            <input 
              type="number" 
              className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-blue-500/10 outline-none font-black text-blue-600" 
              value={formData.price}
              onChange={(e) => setFormData({...formData, price: e.target.value})}
              required
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-black text-gray-700">السعر (بالدولار $)</label>
            <input 
              type="number" 
              placeholder="اختياري"
              className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-green-500/10 focus:border-green-500 outline-none font-black text-green-600" 
              value={formData.priceUsd}
              onChange={(e) => setFormData({...formData, priceUsd: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-black text-gray-700">الممشى (كم)</label>
            <input 
              type="number" 
              className="w-full px-6 py-4 rounded-2xl border border-gray-200 outline-none font-bold" 
              value={formData.mileage}
              onChange={(e) => setFormData({...formData, mileage: e.target.value})}
              required
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-black text-gray-700">اللون</label>
            <input 
              type="text" 
              className="w-full px-6 py-4 rounded-2xl border border-gray-200 outline-none font-bold" 
              value={formData.color}
              onChange={(e) => setFormData({...formData, color: e.target.value})}
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-black text-gray-700">وصف السيارة بالكامل</label>
          <textarea 
            className="w-full px-6 py-4 rounded-3xl border border-gray-200 focus:ring-4 focus:ring-blue-500/10 outline-none min-h-[150px] font-bold"
            placeholder="اذكر حالة المحرك، الهيكل، المواصفات الداخلية..."
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
            required
          />
        </div>

        <button 
          type="submit" 
          className="w-full bg-slate-900 text-white py-6 rounded-3xl font-black text-2xl hover:bg-blue-600 transition-all shadow-2xl hover:shadow-blue-200 active:scale-[0.98] flex items-center justify-center gap-4"
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
          إرسال التفاصيل للمسؤول
        </button>
      </form>
    </div>
  );
};

export default AddCarForm;
