
import React, { useState } from 'react';
import { Car, View, BuyerRequest } from './types';
import { MOCK_CARS } from './constants';
import Navbar from './components/Navbar';
import CarCard from './components/CarCard';
import CarDetails from './components/CarDetails';
import AddCarForm from './components/AddCarForm';
import BuyerRequestForm from './components/BuyerRequestForm';

const WHATSAPP_NUMBER = '9647704382836';

const App: React.FC = () => {
  const [view, setView] = useState<View>('home');
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [cars, setCars] = useState<Car[]>(MOCK_CARS);

  const handleCarClick = (car: Car) => {
    setSelectedCar(car);
    setView('details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddCar = (newCar: Car) => {
    const message = `طلب بيع سيارة جديدة عبر وسيط:
الماركة: ${newCar.brand}
الموديل: ${newCar.model}
السنة: ${newCar.year}
السعر (د.ع): ${newCar.price.toLocaleString()}
السعر ($): ${newCar.priceUsd ? newCar.priceUsd.toLocaleString() : 'غير محدد'}
الممشى: ${newCar.mileage.toLocaleString()} كم
المكان: ${newCar.location}
الوصف: ${newCar.description}`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
    
    setCars([newCar, ...cars]);
    setView('home');
  };

  const handleAddRequest = (newRequest: BuyerRequest) => {
    const message = `طلب شراء سيارة خاص عبر وسيط:
الاسم: ${newRequest.name}
الجوال: ${newRequest.phone}
الماركة المطلوبة: ${newRequest.wantedBrand}
الموديل: ${newRequest.wantedModel}
الميزانية (د.ع): ${newRequest.budget.max.toLocaleString()}
الميزانية ($): ${newRequest.budgetUsd ? newRequest.budgetUsd.max.toLocaleString() : 'غير محدد'}
ملاحظات: ${newRequest.notes}`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
    setView('home');
  };

  return (
    <div className="min-h-screen bg-white pb-20 selection:bg-blue-100 selection:text-blue-900 overflow-x-hidden">
      <Navbar setView={setView} currentView={view} />
      
      {/* أيقونة واتساب الثابتة والواضحة */}
      <a 
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-10 left-10 z-[100] group flex items-center gap-4 transition-all"
        title="تواصل معنا عبر واتساب"
      >
        <div className="bg-white px-5 py-2.5 rounded-2xl shadow-2xl border border-green-100 font-black text-[#128C7E] hidden md:block transition-all opacity-100">
          هل تحتاج لمساعدة؟ راسلنا
        </div>
        <div className="relative transform hover:scale-110 active:scale-95 transition-all duration-300">
          <div className="relative bg-[#25D366] text-white p-5 rounded-full shadow-[0_15px_40px_rgba(37,211,102,0.5)] border-4 border-white">
            <svg className="w-9 h-9" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
          </div>
        </div>
      </a>

      <main className="max-w-7xl mx-auto px-4">
        {view === 'home' && (
          <div className="space-y-24 py-10">
            {/* واجهة العرض الرئيسية - ثابتة وبدون حركة */}
            <div className="relative rounded-[4rem] overflow-hidden bg-slate-950 text-white min-h-[650px] flex items-center shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)]">
              <div className="absolute inset-0 z-0">
                <img 
                  src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=2000" 
                  className="w-full h-full object-cover opacity-40 scale-100"
                  alt="Luxury Car"
                />
                <div className="absolute inset-0 bg-gradient-to-l from-slate-950 via-slate-950/80 to-transparent"></div>
              </div>
              
              <div className="relative z-10 w-full max-w-4xl mr-auto ml-0 text-right pr-12 md:pr-24 pl-8">
                <div className="inline-flex items-center gap-3 bg-blue-600 px-6 py-2.5 rounded-full mb-10 border border-blue-400">
                  <span className="flex h-3 w-3 bg-blue-300 rounded-full"></span>
                  <span className="text-white font-black text-sm uppercase tracking-widest">أفضل وسيط سيارات في العراق</span>
                </div>
                
                <h1 className="text-6xl md:text-[92px] font-black mb-10 leading-[1] tracking-tighter drop-shadow-2xl">
                  بع سيارتك <br/> 
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">بالسعر الذي تستحقه</span>
                </h1>
                
                <div className="mb-14 space-y-4">
                  <div className="bg-white/10 border-r-8 border-blue-500 p-6 rounded-2xl max-w-2xl mr-auto">
                    <p className="text-2xl md:text-3xl font-black text-blue-100 leading-tight">
                      اكتب تفاصيل سيارة شراء او بيع ونحنوا سوف نلاقيلك الانسب ويصلك طلبك على وتساب
                    </p>
                  </div>
                  <p className="text-xl text-slate-400 max-w-xl mr-auto font-medium leading-relaxed">
                    نحن نضمن لك أفضل قيمة سوقية لسيارتك، وتوفير خيارات شراء مثالية تناسب ميزانيتك بالدينار العراقي أو الدولار الأمريكي.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-6 justify-start items-center">
                  <button 
                    onClick={() => setView('add-car')} 
                    className="group bg-blue-600 text-white px-14 py-6 rounded-[2.5rem] font-black text-2xl hover:bg-blue-700 transition-all shadow-[0_20px_50px_rgba(37,99,235,0.4)] flex items-center justify-center gap-4 hover:-translate-y-1 active:scale-95 w-full sm:w-auto"
                  >
                    اعرض سيارتك للبيع
                    <svg className="w-8 h-8 group-hover:translate-x-[-6px] transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                  </button>
                  <button 
                    onClick={() => setView('add-request')} 
                    className="bg-white/10 border-2 border-white/20 text-white px-14 py-6 rounded-[2.5rem] font-black text-2xl hover:bg-white/20 transition-all hover:-translate-y-1 active:scale-95 w-full sm:w-auto"
                  >
                    اطلب سيارة خاصة
                  </button>
                </div>
              </div>
            </div>

            {/* قسم المميزات - ثابت */}
            <section className="bg-slate-900 rounded-[5rem] p-20 text-white relative">
               <div className="relative z-10 grid md:grid-cols-2 gap-20 items-center">
                  <div>
                    <h2 className="text-5xl font-black mb-8 leading-tight">لماذا يختار العراقيون <br/><span className="text-blue-400">وسيط السيارات؟</span></h2>
                    <ul className="space-y-6">
                      {[
                        'تنسيق مباشر وسريع عبر الواتساب مع المسؤول.',
                        'أسعار حقيقية بالدولار والدينار تواكب السوق.',
                        'فحص دقيق ومصداقية كاملة في وصف السيارات.',
                        'نبحث لك عن السيارة المطلوبة حتى لو لم تكن معروضة.'
                      ].map((item, i) => (
                        <li key={i} className="flex items-center gap-5 text-2xl font-bold bg-white/5 p-5 rounded-3xl border border-white/10">
                          <div className="bg-blue-500 p-2 rounded-xl">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7" /></svg>
                          </div>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="hidden md:block">
                    <img src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800" className="rounded-[4rem] shadow-2xl" alt="Success" />
                  </div>
               </div>
            </section>
          </div>
        )}

        {view === 'details' && selectedCar && (
          <CarDetails car={selectedCar} onBack={() => setView('home')} />
        )}

        {view === 'add-car' && (
          <div className="py-16">
            <AddCarForm onSuccess={handleAddCar} />
          </div>
        )}

        {view === 'add-request' && (
          <div className="py-16">
            <BuyerRequestForm onSuccess={handleAddRequest} />
          </div>
        )}
      </main>

      {/* Footer - ثابت */}
      <footer className="mt-40 pt-24 pb-12 bg-slate-950 text-white rounded-t-[6rem]">
        <div className="max-w-7xl mx-auto px-10">
          <div className="grid md:grid-cols-4 gap-20 mb-24">
            <div className="col-span-2 space-y-10">
              <div className="flex items-center gap-4">
                <div className="bg-blue-600 p-3 rounded-2xl">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <span className="text-5xl font-black tracking-tighter">وسيط</span>
              </div>
              <p className="text-3xl font-black text-blue-400 leading-tight">
                اكتب تفاصيل سيارة شراء او بيع ونحنوا سوف نلاقيلك الانسب ويصلك طلبك على وتساب
              </p>
              <div className="flex gap-6">
                <a 
                  href={`https://wa.me/${WHATSAPP_NUMBER}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-white/10 p-5 rounded-3xl hover:bg-green-600 transition-all group flex items-center gap-3"
                >
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  <span className="font-black">تواصل واتساب</span>
                </a>
              </div>
            </div>
            
            <div className="space-y-8">
              <h4 className="text-2xl font-black border-b border-slate-800 pb-5">استكشف</h4>
              <ul className="space-y-5 text-slate-400 font-bold text-xl">
                <li><button onClick={() => setView('home')} className="hover:text-blue-400 transition-all">الرئيسية</button></li>
                <li><button onClick={() => setView('add-car')} className="hover:text-blue-400 transition-all">اعرض للبيع</button></li>
                <li><button onClick={() => setView('add-request')} className="hover:text-blue-400 transition-all">اطلب سيارة</button></li>
              </ul>
            </div>

            <div className="space-y-8">
              <h4 className="text-2xl font-black border-b border-slate-800 pb-5">الدعم</h4>
              <ul className="space-y-5 text-slate-400 font-bold text-xl">
                <li><a href="#" className="hover:text-blue-400 transition-all">كيف يعمل الموقع؟</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-all">سياسة الخصوصية</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-all">اتصل بنا</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-12 border-t border-slate-900 text-center flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-slate-500 font-black text-lg">© 2024 وسيط السيارات العراقي. جميع الحقوق محفوظة.</p>
            <p className="text-slate-700 font-bold">صنع بكل فخر لخدمة العراقيين</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
