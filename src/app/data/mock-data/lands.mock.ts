import { Land } from 'src/app/core/models/land.model';

export const MOCK_LANDS: Land[] = [
  {
    id: 'land-1',
    ownerId: 'user-3',
    ownerName: 'محمد الخطيب',
    title: {
      ar: 'أرض زراعية خصبة في البلقاء',
      en: 'Fertile Agricultural Land in Balqa'
    },
    description: {
      ar: 'أرض زراعية خصبة بمساحة 50 دونم، مزروعة بأشجار الزيتون والتين. تحتوي على بئر ماء ارتوازي وكهرباء. الأرض مناسبة للزراعات المختلفة والمشاريع الزراعية المستدامة.',
      en: 'Fertile agricultural land of 50 donums, planted with olive and fig trees. Contains artesian water well and electricity. The land is suitable for various crops and sustainable agricultural projects.'
    },
    location: {
      governorate: 'Balqa',
      city: 'Salt',
      coordinates: { lat: 32.0392, lng: 35.7272 },
      address: {
        ar: 'السلط - منطقة الجدعة',
        en: 'Salt - Al-Jad\'a Area'
      }
    },
    area: 50,
    price: 500000,
    priceType: 'investment',
    landType: 'agricultural',
    features: ['well_water', 'electricity', 'olive_trees', 'fig_trees', 'fenced'],
    images: [
      'assets/images/lands/land1-1.jpg',
      'assets/images/lands/land1-2.jpg',
      'assets/images/lands/land1-3.jpg'
    ],
    documents: [
      {
        id: 'doc-1',
        name: 'سند الملكية',
        type: 'ownership',
        url: '/documents/land1-ownership.pdf',
        size: 524288,
        uploadedAt: new Date('2023-05-01')
      }
    ],
    status: 'approved',
    waterSource: true,
    electricity: true,
    roadAccess: true,
    soilType: 'خصبة',
    irrigation: true,
    createdAt: new Date('2023-05-10'),
    updatedAt: new Date('2023-05-15'),
    approvedBy: 'user-5',
    approvedAt: new Date('2023-05-15'),
    viewCount: 245,
    featured: true
  },
  {
    id: 'land-2',
    ownerId: 'user-4',
    ownerName: 'فاطمة حسن',
    title: {
      ar: 'أرض زراعية للإيجار في جرش',
      en: 'Agricultural Land for Rent in Jerash'
    },
    description: {
      ar: 'أرض زراعية 30 دونم في منطقة جرش، مناسبة للزراعات الموسمية. تحتوي على نظام ري حديث وكهرباء. الأرض محاطة بسياج ولها مدخل واسع.',
      en: '30 donum agricultural land in Jerash area, suitable for seasonal crops. Contains modern irrigation system and electricity. The land is fenced with a wide entrance.'
    },
    location: {
      governorate: 'Jerash',
      city: 'Jerash',
      coordinates: { lat: 32.2808, lng: 35.8997 },
      address: {
        ar: 'جرش - منطقة برما',
        en: 'Jerash - Burma Area'
      }
    },
    area: 30,
    price: 5000,
    priceType: 'rent',
    landType: 'agricultural',
    features: ['irrigation_system', 'electricity', 'fenced', 'greenhouse'],
    images: [
      'assets/images/lands/land2-1.jpg',
      'assets/images/lands/land2-2.jpg'
    ],
    documents: [
      {
        id: 'doc-2',
        name: 'سند الملكية',
        type: 'ownership',
        url: '/documents/land2-ownership.pdf',
        size: 524288,
        uploadedAt: new Date('2023-06-01')
      }
    ],
    status: 'approved',
    waterSource: true,
    electricity: true,
    roadAccess: true,
    soilType: 'طينية',
    irrigation: true,
    createdAt: new Date('2023-06-05'),
    updatedAt: new Date('2023-06-10'),
    approvedBy: 'user-5',
    approvedAt: new Date('2023-06-10'),
    viewCount: 189,
    featured: true
  },
  {
    id: 'land-3',
    ownerId: 'user-3',
    ownerName: 'محمد الخطيب',
    title: {
      ar: 'أرض سكنية للبيع في عمان',
      en: 'Residential Land for Sale in Amman'
    },
    description: {
      ar: 'قطعة أرض سكنية مميزة بمساحة 750 متر مربع في منطقة راقية. الأرض مستوية وجاهزة للبناء، قريبة من الخدمات والمدارس.',
      en: 'Premium residential plot of 750 sqm in upscale area. The land is level and ready for construction, close to services and schools.'
    },
    location: {
      governorate: 'Amman',
      city: 'Amman',
      coordinates: { lat: 31.9454, lng: 35.9284 },
      address: {
        ar: 'عمان - دابوق',
        en: 'Amman - Dabouq'
      }
    },
    area: 0.75, // 750 sqm = 0.75 donum
    price: 250000,
    priceType: 'sale',
    landType: 'residential',
    features: ['electricity', 'water', 'asphalt_road'],
    images: [
      'assets/images/lands/land3-1.jpg',
      'assets/images/lands/land3-2.jpg'
    ],
    documents: [
      {
        id: 'doc-3',
        name: 'سند الملكية',
        type: 'ownership',
        url: '/documents/land3-ownership.pdf',
        size: 524288,
        uploadedAt: new Date('2023-07-01')
      }
    ],
    status: 'approved',
    waterSource: true,
    electricity: true,
    roadAccess: true,
    createdAt: new Date('2023-07-05'),
    updatedAt: new Date('2023-07-08'),
    approvedBy: 'user-6',
    approvedAt: new Date('2023-07-08'),
    viewCount: 312,
    featured: false
  },
  {
    id: 'land-4',
    ownerId: 'user-4',
    ownerName: 'فاطمة حسن',
    title: {
      ar: 'أرض حكومية للتضمين في إربد',
      en: 'Government Land for Investment in Irbid'
    },
    description: {
      ar: 'أرض حكومية بمساحة 100 دونم متاحة للتضمين والاستثمار الزراعي. الأرض مناسبة لزراعة الحبوب والخضروات. يوجد مصدر مياه قريب.',
      en: '100 donum government land available for agricultural investment. Suitable for grain and vegetable cultivation. Water source nearby.'
    },
    location: {
      governorate: 'Irbid',
      city: 'Irbid',
      coordinates: { lat: 32.5556, lng: 35.8469 },
      address: {
        ar: 'إربد - الطيبة',
        en: 'Irbid - Al-Taybeh'
      }
    },
    area: 100,
    price: 1000000,
    priceType: 'investment',
    landType: 'government',
    features: ['water_nearby', 'large_area', 'suitable_for_grains'],
    images: [
      'assets/images/lands/land4-1.jpg',
      'assets/images/lands/land4-2.jpg',
      'assets/images/lands/land4-3.jpg',
      'assets/images/lands/land4-4.jpg'
    ],
    documents: [
      {
        id: 'doc-4',
        name: 'قرار التخصيص الحكومي',
        type: 'license',
        url: '/documents/land4-government.pdf',
        size: 524288,
        uploadedAt: new Date('2023-08-01')
      }
    ],
    status: 'approved',
    waterSource: true,
    electricity: false,
    roadAccess: true,
    soilType: 'رملية',
    irrigation: false,
    createdAt: new Date('2023-08-10'),
    updatedAt: new Date('2023-08-15'),
    approvedBy: 'user-6',
    approvedAt: new Date('2023-08-15'),
    viewCount: 567,
    featured: true
  },
  {
    id: 'land-5',
    ownerId: 'user-3',
    ownerName: 'محمد الخطيب',
    title: {
      ar: 'أرض تجارية في الزرقاء',
      en: 'Commercial Land in Zarqa'
    },
    description: {
      ar: 'أرض تجارية على شارع رئيسي بمساحة 2000 متر مربع. موقع استراتيجي مناسب للمشاريع التجارية والصناعية الصغيرة.',
      en: 'Commercial land on main street, 2000 sqm. Strategic location suitable for commercial and small industrial projects.'
    },
    location: {
      governorate: 'Zarqa',
      city: 'Zarqa',
      coordinates: { lat: 32.0728, lng: 36.0881 },
      address: {
        ar: 'الزرقاء - شارع الملك عبدالله',
        en: 'Zarqa - King Abdullah Street'
      }
    },
    area: 2,
    price: 400000,
    priceType: 'sale',
    landType: 'commercial',
    features: ['main_street', 'electricity', 'water', 'commercial_area'],
    images: [
      'assets/images/lands/land5-1.jpg'
    ],
    documents: [],
    status: 'pending',
    waterSource: true,
    electricity: true,
    roadAccess: true,
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-05'),
    viewCount: 45
  },
  {
    id: 'land-6',
    ownerId: 'user-4',
    ownerName: 'فاطمة حسن',
    title: {
      ar: 'أرض زراعية مختلطة في المفرق',
      en: 'Mixed Agricultural Land in Mafraq'
    },
    description: {
      ar: 'أرض زراعية 40 دونم في المفرق، مناسبة للزراعة وتربية المواشي. تحتوي على بئر ماء ومظلة للحيوانات.',
      en: '40 donum agricultural land in Mafraq, suitable for farming and livestock. Contains water well and animal shelter.'
    },
    location: {
      governorate: 'Mafraq',
      city: 'Mafraq',
      coordinates: { lat: 32.3404, lng: 36.2081 },
      address: {
        ar: 'المفرق - البادية الشمالية',
        en: 'Mafraq - Northern Badia'
      }
    },
    area: 40,
    price: 300000,
    priceType: 'investment',
    landType: 'mixed',
    features: ['well_water', 'animal_shelter', 'fenced'],
    images: [
      'assets/images/lands/land6-1.jpg',
      'assets/images/lands/land6-2.jpg'
    ],
    documents: [],
    status: 'rejected',
    waterSource: true,
    electricity: false,
    roadAccess: true,
    soilType: 'رملية',
    irrigation: false,
    createdAt: new Date('2023-12-20'),
    updatedAt: new Date('2023-12-25'),
    rejectionReason: 'المستندات غير كاملة',
    viewCount: 23
  },
  {
    id: 'land-7',
    ownerId: 'user-3',
    ownerName: 'محمد الخطيب',
    title: {
      ar: 'أرض زراعية في عجلون',
      en: 'Agricultural Land in Ajloun'
    },
    description: {
      ar: 'أرض زراعية 25 دونم في منطقة عجلون الجبلية، مزروعة بأشجار الزيتون المعمرة. منطقة خضراء وجميلة.',
      en: '25 donum agricultural land in mountainous Ajloun area, planted with old olive trees. Green and beautiful area.'
    },
    location: {
      governorate: 'Ajloun',
      city: 'Ajloun',
      coordinates: { lat: 32.3326, lng: 35.7517 },
      address: {
        ar: 'عجلون - عين جنا',
        en: 'Ajloun - Ein Jana'
      }
    },
    area: 25,
    price: 3500,
    priceType: 'rent',
    landType: 'agricultural',
    features: ['olive_trees', 'mountain_view', 'natural_spring'],
    images: [
      'assets/images/lands/land7-1.jpg',
      'assets/images/lands/land7-2.jpg',
      'assets/images/lands/land7-3.jpg'
    ],
    documents: [],
    status: 'reserved',
    waterSource: true,
    electricity: false,
    roadAccess: true,
    soilType: 'جبلية',
    irrigation: false,
    createdAt: new Date('2023-09-15'),
    updatedAt: new Date('2023-10-01'),
    approvedBy: 'user-5',
    approvedAt: new Date('2023-09-20'),
    viewCount: 178,
    featured: false
  }
];
