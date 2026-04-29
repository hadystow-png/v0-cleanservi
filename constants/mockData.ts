export const SERVICES = [
  {
    id: '1',
    title: 'تنظيف منازل',
    description: 'خدمة تنظيف شاملة لجميع أرجاء المنزل',
    image: 'https://images.unsplash.com/photo-1584622181563-430f63602d4b?w=400&h=300&fit=crop',
    startingPrice: 85,
  },
  {
    id: '2',
    title: 'تنظيف عميق',
    description: 'تنظيف عميق وتفصيلي شامل للمساحات',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
    startingPrice: 150,
  },
  {
    id: '3',
    title: 'تنظيف المكاتب',
    description: 'بيئة عمل نظيفة ومنظمة للشركات',
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=300&fit=crop',
    startingPrice: 100,
  },
  {
    id: '4',
    title: 'تنظيف الكنب',
    description: 'تنظيف وتعقيم الكنب والأجهزة',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop',
    startingPrice: 120,
  },
  {
    id: '5',
    title: 'تنظيف المطابخ',
    description: 'تنظيف وتطهير المطابخ والدهون',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop',
    startingPrice: 110,
  },
  {
    id: '6',
    title: 'تنظيف الفلل',
    description: 'خدمة تنظيف متكاملة للفلل الكبيرة',
    image: 'https://images.unsplash.com/photo-1573455494060-50665aaa5e8a?w=400&h=300&fit=crop',
    startingPrice: 250,
  },
];

export const CLEANERS = [
  {
    id: 'c1',
    name: 'فاطمة أحمد',
    role: 'منظفة محترفة',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
    rating: 4.9,
    reviews: 128,
    experience: '5 سنوات',
    available: true,
  },
  {
    id: 'c2',
    name: 'سارة خالد',
    role: 'متخصصة تنظيف',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
    rating: 4.7,
    reviews: 98,
    experience: '3 سنوات',
    available: true,
  },
  {
    id: 'c3',
    name: 'نور عبدالله',
    role: 'منظفة',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
    rating: 4.6,
    reviews: 76,
    experience: '2 سنوات',
    available: false,
  },
];

export const USER_PROFILE = {
  id: 'user1',
  name: 'أحمد محمد',
  phone: '+966 50 123 4567',
  email: 'ahmed.m@example.com',
  avatar: 'https://images.unsplash.com/photo-1570295676220-9bedd514e329?w=200&h=200&fit=crop',
  verified: true,
  membershipLevel: 'premium',
  rating: 4.8,
};

export const SAVED_ADDRESSES = [
  {
    id: 'addr1',
    type: 'المنزل',
    address: 'شارع الملك فهد، حي الروضة، الرياض 12311',
    zipCode: '12311',
  },
  {
    id: 'addr2',
    type: 'العمل',
    address: 'طريق الأمير سلطان، حي العليا، الرياض 12221',
    zipCode: '12221',
  },
  {
    id: 'addr3',
    type: 'منزل العائلة',
    address: 'حي الرحمانية، شارع رقم 15، الرياض 13336',
    zipCode: '13336',
  },
];

export const PAYMENT_METHODS = [
  {
    id: 'pm1',
    type: 'card',
    name: 'Visa',
    lastDigits: '4242',
    selected: true,
  },
  {
    id: 'pm2',
    type: 'apple_pay',
    name: 'Apple Pay',
    selected: false,
  },
  {
    id: 'pm3',
    type: 'cash',
    name: 'الدفع نقداً',
    selected: false,
  },
  {
    id: 'pm4',
    type: 'installment',
    name: 'تمارة - دفع لاحقاً',
    selected: false,
  },
];

export const OFFERS = [
  {
    id: 'offer1',
    title: 'عرض الأسبوع',
    discount: '20%',
    description: 'خصم 20% على جميع خدمات التنظيف لفترة محدودة',
    icon: '⭐',
    color: '#10B981',
  },
  {
    id: 'offer2',
    title: 'عرض الصيف',
    discount: '25%',
    description: 'استعد للصيف مع خصم 25% على تنظيف المكيفات',
    icon: '☀️',
    color: '#F59E0B',
  },
  {
    id: 'offer3',
    title: 'ادع أصدقاءك',
    discount: '30 ر.س',
    description: 'احصل على 30 ريال لكل صديق تدعوه',
    icon: '🎁',
    color: '#A855F7',
  },
];
