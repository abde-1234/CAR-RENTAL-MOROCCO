/**
 * ============================================================================
 * CATALOGUE AUTOMOBILE CONFIGURABLE — js/cars.js
 * ============================================================================
 * Ajoutez, modifiez ou masquez (visible: false) des véhicules librement sans
 * modifier le code HTML.
 *
 * IMPORTANT : La propriété `visible` contrôle uniquement l'affichage dans le
 * catalogue vitrine. Elle ne garantit pas la disponibilité réelle du véhicule
 * aux dates choisies par le client (confirmée uniquement par l'agence).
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
    weeklyPrice: null,  // Tarif hebdomadaire facultatif en MAD (ex: 1600) ou null
    monthlyPrice: null, // Tarif mensuel facultatif en MAD (ex: 5800) ou null
    fuel: 'diesel',
    transmission: 'manual',
    seats: 5,
    doors: 5,
    ac: true,
    deposit: null,      // Caution facultative en MAD (ex: 5000) ou null = "à confirmer"
    visible: true,
    description: {
      ar: 'سيارة مدينة عملية واقتصادية في استهلاك الوقود، مثالية للتنقل اليومي والرحلات القصيرة.',
      fr: 'Citadine polyvalente et sobre en carburant, idéale pour vos déplacements urbains et courts séjours.'
    },
    features: {
      ar: ['اقتصادية في الاستهلاك', 'مكيف هواء', 'شاشة بلوتوث', 'مساعدة على التوقف'],
      fr: ['Faible consommation', 'Climatisation', 'Écran Bluetooth', 'Aide au stationnement']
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
      ar: 'سيارة SUV مريحة ومتينة تناسب العائلات والطرقات الجبلية والرحلات الطويلة.',
      fr: 'SUV spacieux et robuste, parfaitement adapté aux longs trajets, routes de montagne et voyages en famille.'
    },
    features: {
      ar: ['صندوق أمتعة واسع', 'مناسبة للطرقات الجبلية', 'مثبت سرعة', 'كاميرا خلفية'],
      fr: ['Grand coffre', 'Idéale longs trajets', 'Régulateur de vitesse', 'Caméra de recul']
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
      ar: 'SUV عائلي عصري بناقل حركة أوتوماتيكي ومقصورة رحبة وتجهيزات قيادة متطورة.',
      fr: 'SUV familial moderne avec boîte automatique, habitacle généreux et aides à la conduite avancées.'
    },
    features: {
      ar: ['SUV عائلي مريح', 'علبة سرعة أوتوماتيكية', 'تكييف مزدوج المناطق', 'شاشة لمس ذكية'],
      fr: ['SUV familial spacieux', 'Boîte automatique', 'Clim bi-zone', 'Écran tactile Apple/Android']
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
      ar: 'سيدان اقتصادية بصندوق أمتعة واسع وتكلفة كراء تنافسية للرحلات اليومية.',
      fr: 'Berline économique fiable avec grand coffre, idéale pour les déplacements professionnels ou familiaux.'
    },
    features: {
      ar: ['اقتصادية وموثوقة', 'صندوق خلفي كبير', 'مكيف هواء', 'مناسبة للمدينة والسفر'],
      fr: ['Économique et fiable', 'Coffre spacieux', 'Climatisation', 'Ville et route']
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
      ar: 'سيارة مرنة وسهلة القيادة داخل المدن مع استهلاك منخفض وتجهيزات عملية.',
      fr: 'Compacte maniable et agréable en ville, offrant confort essentiel et faible consommation.'
    },
    features: {
      ar: ['قيادة مريحة في المدينة', 'مكيف هواء', 'منافذ USB وبلوتوث', 'استهلاك منخفض'],
      fr: ['Conduite agile en ville', 'Climatisation', 'USB & Bluetooth', 'Basse consommation']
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
      ar: 'سيارة شبابية أنيقة بعلبة سرعة أوتوماتيكية وتصميم داخلي حديث.',
      fr: 'Citadine élégante avec boîte automatique, poste de conduite ergonomique et signature lumineuse LED.'
    },
    features: {
      ar: ['تصميم عصري', 'علبة سرعة أوتوماتيكية', 'شاشة رقمية', 'أضواء LED'],
      fr: ['Design moderne', 'Boîte automatique', 'Combiné numérique', 'Phares LED']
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
      ar: 'هاتشباك ألمانية معروفة بثباتها على الطريق وراحة ناقل الحركة الأوتوماتيكي.',
      fr: 'Berline compacte réputée pour son agrément de conduite, sa finition soignée et sa boîte automatique DSG.'
    },
    features: {
      ar: ['راحة وثبات عالي', 'ناقل حركة أوتوماتيكي DSG', 'شاشة لمس كبيرة', 'حساسات ركن أمامية وخلفية'],
      fr: ['Confort et tenue de route', 'Boîte auto DSG', 'Grand écran tactile', 'Radars avant/arrière']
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
      ar: 'سيارة فاخرة بتجهيزات راقية مناسبة للمناسبات الخاصة وتنقلات الشخصيات ورجال الأعمال.',
      fr: 'Berline premium raffinée offrant un haut niveau de confort pour vos déplacements VIP et événements.'
    },
    features: {
      ar: ['فئة فاخرة VIP', 'مقصورة جلدية راقية', 'أوتوماتيك بالكامل', 'إضاءة داخلية محيطية'],
      fr: ['Gamme Luxe VIP', 'Finition intérieure premium', '100% Automatique', 'Éclairage d’ambiance']
    }
  }
];
