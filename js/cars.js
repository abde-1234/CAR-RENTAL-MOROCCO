/**
 * ============================================================================
 * CATALOGUE AUTOMOBILE CONFIGURABLE — js/cars.js
 * ============================================================================
 * Ajoutez, modifiez ou masquez (visible: false) des véhicules librement sans
 * modifier le code HTML.
 */
export const FLEET_CARS = [
  {
    id: 'renault-clio',
    brand: 'Renault',
    model: 'Clio',
    name: 'Renault Clio',
    year: 2024,
    category: 'economic',
    image: '/src/assets/images/car_clio_white_1796587214813.webp',
    pricePerDay: 250,
    weeklyPrice: null,
    monthlyPrice: null,
    fuel: 'diesel',
    transmission: 'manual',
    seats: 5,
    doors: 5,
    ac: true,
    deposit: null,
    visible: true,
    description: {
      en: 'Versatile and fuel-efficient hatchback, ideal for city driving and short trips across Morocco.',
      fr: 'Citadine polyvalente et sobre en carburant, idéale pour vos déplacements urbains et courts séjours.',
      ar: 'سيارة مدينة عملية واقتصادية في استهلاك الوقود، مثالية للتنقل اليومي والرحلات القصيرة.'
    },
    features: {
      en: ['Low fuel consumption', 'Air conditioning', 'Bluetooth display', 'Parking assistance'],
      fr: ['Faible consommation', 'Climatisation', 'Écran Bluetooth', 'Aide au stationnement'],
      ar: ['اقتصادية في الاستهلاك', 'مكيف هواء', 'شاشة بلوتوث', 'مساعدة على التوقف']
    }
  },
  {
    id: 'dacia-duster',
    brand: 'Dacia',
    model: 'Duster',
    name: 'Dacia Duster',
    year: 2024,
    category: 'suv',
    image: '/src/assets/images/car_duster_silver_1796587215011.webp',
    pricePerDay: 350,
    weeklyPrice: null,
    monthlyPrice: null,
    fuel: 'diesel',
    transmission: 'automatic',
    seats: 5,
    doors: 5,
    ac: true,
    deposit: null,
    visible: true,
    description: {
      en: 'Spacious and rugged SUV built for family road trips, mountain passes and long Moroccan routes.',
      fr: 'SUV spacieux et robuste, parfaitement adapté aux longs trajets, routes de montagne et voyages en famille.',
      ar: 'سيارة SUV مريحة ومتينة تناسب العائلات والطرقات الجبلية والرحلات الطويلة.'
    },
    features: {
      en: ['Large luggage trunk', 'Great for long trips', 'Cruise control', 'Rearview camera'],
      fr: ['Grand coffre', 'Idéal longs trajets', 'Régulateur de vitesse', 'Caméra de recul'],
      ar: ['صندوق أمتعة واسع', 'مناسبة للطرقات الجبلية', 'مثبت سرعة', 'كاميرا خلفية']
    }
  },
  {
    id: 'hyundai-tucson',
    brand: 'Hyundai',
    model: 'Tucson',
    name: 'Hyundai Tucson',
    year: 2025,
    category: 'suv',
    image: '/src/assets/images/car_tucson_navy_1796587214764.webp',
    pricePerDay: 550,
    weeklyPrice: null,
    monthlyPrice: null,
    fuel: 'diesel',
    transmission: 'automatic',
    seats: 5,
    doors: 5,
    ac: true,
    deposit: null,
    visible: true,
    description: {
      en: 'Modern family SUV with smooth automatic transmission, generous cabin space and smart driving aids.',
      fr: 'SUV familial moderne avec boîte automatique, habitacle généreux et aides à la conduite avancées.',
      ar: 'سيارة SUV عائلية عصرية بناقل حركة أوتوماتيكي ومقصورة رحبة وتجهيزات قيادة متطورة.'
    },
    features: {
      en: ['Spacious family SUV', 'Automatic gearbox', 'Dual-zone climate', 'Apple/Android touchscreen'],
      fr: ['SUV familial spacieux', 'Boîte automatique', 'Clim bi-zone', 'Écran tactile Apple/Android'],
      ar: ['سيارة SUV عائلية مريحة', 'علبة سرعة أوتوماتيكية', 'تكييف مزدوج المناطق', 'شاشة لمس ذكية']
    }
  },
  {
    id: 'dacia-logan',
    brand: 'Dacia',
    model: 'Logan',
    name: 'Dacia Logan',
    year: 2024,
    category: 'economic',
    image: '/src/assets/images/car_logan_silver_1796588061081.webp',
    pricePerDay: 240,
    weeklyPrice: null,
    monthlyPrice: null,
    fuel: 'diesel',
    transmission: 'manual',
    seats: 5,
    doors: 4,
    ac: true,
    deposit: null,
    visible: true,
    description: {
      en: 'Reliable budget sedan with generous boot capacity, ideal for daily errands and intercity travel.',
      fr: 'Berline économique fiable avec un grand coffre, idéale pour les déplacements professionnels ou familiaux.',
      ar: 'سيدان اقتصادية بصندوق أمتعة واسع وتكلفة كراء تنافسية للرحلات اليومية.'
    },
    features: {
      en: ['Economical & reliable', 'Spacious boot', 'Air conditioning', 'City & highway ready'],
      fr: ['Économique et fiable', 'Coffre spacieux', 'Climatisation', 'Ville et route'],
      ar: ['اقتصادية وموثوقة', 'صندوق خلفي كبير', 'مكيف هواء', 'مناسبة للمدينة والسفر']
    }
  },
  {
    id: 'dacia-sandero',
    brand: 'Dacia',
    model: 'Sandero',
    name: 'Dacia Sandero',
    year: 2024,
    category: 'economic',
    image: '/src/assets/images/car_sandero_blue_1796588061586.webp',
    pricePerDay: 260,
    weeklyPrice: null,
    monthlyPrice: null,
    fuel: 'diesel',
    transmission: 'manual',
    seats: 5,
    doors: 5,
    ac: true,
    deposit: null,
    visible: true,
    description: {
      en: 'Agile and comfortable city compact delivering everyday convenience with very low fuel usage.',
      fr: 'Compacte maniable et agréable en ville, offrant confort essentiel et faible consommation.',
      ar: 'سيارة مرنة وسهلة القيادة داخل المدن مع استهلاك منخفض وتجهيزات عملية.'
    },
    features: {
      en: ['Agile city handling', 'Air conditioning', 'USB & Bluetooth', 'Low consumption'],
      fr: ['Conduite agile en ville', 'Climatisation', 'USB & Bluetooth', 'Basse consommation'],
      ar: ['قيادة مريحة في المدينة', 'مكيف هواء', 'منافذ USB وبلوتوث', 'استهلاك منخفض']
    }
  },
  {
    id: 'peugeot-208',
    brand: 'Peugeot',
    model: '208',
    name: 'Peugeot 208',
    year: 2024,
    category: 'economic',
    image: '/src/assets/images/car_peugeot208_grey_1796588062462.webp',
    pricePerDay: 300,
    weeklyPrice: null,
    monthlyPrice: null,
    fuel: 'petrol',
    transmission: 'automatic',
    seats: 5,
    doors: 5,
    ac: true,
    deposit: null,
    visible: true,
    description: {
      en: 'Stylish urban hatchback featuring an automatic gearbox, digital cockpit and sharp LED lighting.',
      fr: 'Citadine élégante avec boîte automatique, poste de conduite ergonomique et signature lumineuse LED.',
      ar: 'سيارة شبابية أنيقة بعلبة سرعة أوتوماتيكية وتصميم داخلي حديث.'
    },
    features: {
      en: ['Modern styling', 'Automatic gearbox', 'Digital cockpit', 'LED headlights'],
      fr: ['Design moderne', 'Boîte automatique', 'Combiné numérique', 'Phares LED'],
      ar: ['تصميم عصري', 'علبة سرعة أوتوماتيكية', 'شاشة رقمية', 'مصابيح LED']
    }
  },
  {
    id: 'volkswagen-golf',
    brand: 'Volkswagen',
    model: 'Golf',
    name: 'Volkswagen Golf',
    year: 2024,
    category: 'automatic',
    image: '/src/assets/images/car_golf_dark_1796588063210.webp',
    pricePerDay: 480,
    weeklyPrice: null,
    monthlyPrice: null,
    fuel: 'diesel',
    transmission: 'automatic',
    seats: 5,
    doors: 5,
    ac: true,
    deposit: null,
    visible: true,
    description: {
      en: 'Refined compact hatchback known for highway stability, premium interior finish and DSG automatic drive.',
      fr: 'Berline compacte réputée pour son agrément de conduite, sa finition soignée et sa boîte automatique DSG.',
      ar: 'هاتشباك ألمانية معروفة بثباتها على الطريق وراحة ناقل الحركة الأوتوماتيكي.'
    },
    features: {
      en: ['Smooth highway stability', 'DSG automatic gearbox', 'Large touchscreen', 'Front & rear sensors'],
      fr: ['Confort et tenue de route', 'Boîte auto DSG', 'Grand écran tactile', 'Radars avant/arrière'],
      ar: ['راحة وثبات عالٍ', 'ناقل حركة أوتوماتيكي DSG', 'شاشة لمس كبيرة', 'حساسات ركن أمامية وخلفية']
    }
  },
  {
    id: 'mercedes-classe-a',
    brand: 'Mercedes-Benz',
    model: 'Classe A',
    name: 'Mercedes Classe A',
    year: 2025,
    category: 'luxury',
    image: '/src/assets/images/car_mercedes_white_1796587215629.webp',
    pricePerDay: 850,
    weeklyPrice: null,
    monthlyPrice: null,
    fuel: 'diesel',
    transmission: 'automatic',
    seats: 5,
    doors: 5,
    ac: true,
    deposit: null,
    visible: true,
    description: {
      en: 'Executive luxury compact tailored for VIP transfers, business trips and special occasions.',
      fr: 'Berline premium raffinée offrant un haut niveau de confort pour vos déplacements VIP et événements.',
      ar: 'سيارة فاخرة بتجهيزات راقية مناسبة للمناسبات الخاصة وتنقلات الشخصيات ورجال الأعمال.'
    },
    features: {
      en: ['VIP luxury tier', 'Premium cabin trim', 'Full automatic', 'Ambient lighting'],
      fr: ['Gamme Luxe VIP', 'Finition intérieure premium', '100% Automatique', 'Éclairage d’ambiance'],
      ar: ['فئة فاخرة VIP', 'مقصورة جلدية راقية', 'أوتوماتيك بالكامل', 'إضاءة داخلية محيطية']
    }
  }
];
