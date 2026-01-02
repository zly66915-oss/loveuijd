
import { Car } from './types';

export const MOCK_CARS: Car[] = [
  {
    id: '1',
    brand: 'تويوتا',
    model: 'كامري',
    year: 2024,
    price: 38000000,
    priceUsd: 25500,
    mileage: 0,
    fuelType: 'هجين',
    transmission: 'أوتوماتيك',
    engineSize: '2.5L',
    color: 'أبيض لؤلؤي',
    location: 'بغداد - الكرادة',
    description: 'سيارة تويوتا كامري 2024 زيرو، ضمان شركة تويوتا العراق، مواصفات خليجية كاملة، رادارات، فتحة سقف، كراسي جلد.',
    image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&q=80&w=1200',
    seller: { name: 'معرض النخبة', phone: '07704382836' }
  },
  {
    id: '2',
    brand: 'هيونداي',
    model: 'سانتا فيه',
    year: 2023,
    price: 42000000,
    priceUsd: 28200,
    mileage: 5000,
    fuelType: 'بنزين',
    transmission: 'أوتوماتيك',
    engineSize: '2.5L',
    color: 'أسود ملكي',
    location: 'أربيل - عينكاوة',
    description: 'هيونداي سانتا فيه الجديدة كلياً، 7 مقاعد، دفع رباعي، شاشات رقمية، نظام صوتي فاخر، بحالة الوكالة تماماً.',
    image: 'https://images.unsplash.com/photo-1702553109315-779836966607?auto=format&fit=crop&q=80&w=1200',
    seller: { name: 'وسيط أربيل الممتاز', phone: '07704382836' }
  },
  {
    id: '3',
    brand: 'لاند كروزر',
    model: 'GXR',
    year: 2022,
    price: 115000000,
    priceUsd: 78000,
    mileage: 12000,
    fuelType: 'بنزين',
    transmission: 'أوتوماتيك',
    engineSize: '3.5L Turbo',
    color: 'سيلفر',
    location: 'البصرة',
    description: 'لاند كروزر VXR فل كامل، توربو مزدوج، ثلاجة، فتحة، نظام زحف، السيارة تحت الضمان وبدون أي صبغ أو حادث.',
    image: 'https://images.unsplash.com/photo-1594502184342-2e12f877aa73?auto=format&fit=crop&q=80&w=1200',
    seller: { name: 'شركة البركة', phone: '07704382836' }
  },
  {
    id: '4',
    brand: 'كيا',
    model: 'سبورتج',
    year: 2023,
    price: 32000000,
    priceUsd: 21500,
    mileage: 8000,
    fuelType: 'بنزين',
    transmission: 'أوتوماتيك',
    engineSize: '2.0L',
    color: 'رمادي ميتاليك',
    location: 'النجف الأشرف',
    description: 'كيا سبورتج 2023، بصمة، شاشة، كاميرا، حساسات أمامية وخلفية، سيارة اقتصادية وعائلية بامتياز.',
    image: 'https://images.unsplash.com/photo-1623126435919-497811910693?auto=format&fit=crop&q=80&w=1200',
    seller: { name: 'معرض الهدى', phone: '07704382836' }
  }
];
