/**
 * ============================================================================
 * CONFIGURATION COMMERCIALE CENTRALISÉE — Ta3n Kira2 Sayarat
 * ============================================================================
 * Modifiez uniquement ce fichier pour personnaliser l'identité, les coordonnées,
 * les couleurs, les tarifs additionnels, Google Maps, les conditions et les
 * mentions légales du site sans toucher au HTML.
 *
 * IMPORTANT : Les valeurs marquées "À compléter" ou "Démonstration" doivent être
 * remplacées par les informations réelles de votre agence avant la mise en ligne.
 */
export const AGENCY_CONFIG = {
  // Commercial identity
  brandName: 'Ta3n Kira2 Sayarat',
  isDemoData: true, // Set to false once real agency details and reviews are filled in
  defaultLanguage: 'en', // 'en' | 'fr' | 'ar'

  branding: {
    logo: '/assets/logo/logo-primary.svg',
    logoWhite: '/assets/logo/logo-white.svg',
    logoIcon: '/assets/logo/logo-icon.svg',
    logoTransparent: '/assets/logo/logo-transparent.png',
    favicon: '/assets/logo/favicon.svg',
    slogan: {
      en: 'Rent a Car with Ease and Confidence in Morocco',
      fr: 'Location de voitures au Maroc en toute confiance',
      ar: 'كراء السيارات بسهولة وثقة في المغرب'
    },
    footerDescription: {
      en: 'Your trusted car rental partner in Morocco with modern vehicles, clear terms and transparent pricing.',
      fr: 'Votre partenaire de confiance pour la location de voitures au Maroc avec une flotte moderne et des tarifs transparents.',
      ar: 'شريكك الموثوق لكراء السيارات في المغرب بأسعار شفافة وأسطول حديث ومتجدد.'
    }
  },

  // Theme tokens synchronized with CSS custom properties
  theme: {
    primaryColor: '#092855',      // Primary deep navy
    primaryDarkColor: '#041634',  // Dark footer / hero contrast
    secondaryColor: '#0059BD',    // Secondary royal blue
    accentColor: '#009DE0',       // Accent luminous sky blue
    buttonColor: '#16BE59',       // Action WhatsApp green
    fontArabic: '"Cairo", "Inter", system-ui, -apple-system, sans-serif',
    fontLatin: '"Manrope", "Inter", "Cairo", system-ui, -apple-system, sans-serif'
  },

  // Contact details (leave empty until verified agency contact info is configured)
  whatsappNumber: '', // International format without "+" or spaces (e.g., 212612345678). Leave '' to disable.
  whatsappDisplay: '',
  phoneNumber: '',    // International format (e.g., +212612345678). Leave '' to disable.
  phoneDisplay: '',
  email: '',          // e.g., 'contact@your-agency.ma'. Leave '' to hide.

  // Address & City (leave empty to hide Location section until configured)
  city: {
    en: '',
    fr: '',
    ar: ''
  },
  address: {
    en: '',
    fr: '',
    ar: ''
  },

  // Opening hours (leave empty to hide when unconfirmed)
  hours: {
    en: '',
    fr: '',
    ar: ''
  },

  // Google Maps location
  // IMPORTANT: Keep configured: false until your real agency address/map is set.
  googleMaps: {
    configured: false,
    embedUrl: '',      // Google Maps iframe embed src URL
    directionsUrl: ''  // Google Maps directions link URL
  },

  // Client reviews (hidden automatically in production when empty and isDemoData = false)
  testimonials: {
    showDemoWhenUnconfigured: true,
    items: [] // Add verified client reviews: [{ name, city, quote, avatar }]
  },

  // Social networks (full https:// URLs; leave '' to hide)
  socials: {
    whatsapp: true,
    facebook: '',
    instagram: '',
    tiktok: ''
  },

  // Currency
  currency: {
    code: 'MAD',
    en: 'MAD',
    fr: 'MAD',
    ar: 'درهم'
  },

  // Additional pricing settings (disabled by default — no invented fees)
  pricing: {
    graceHours: 2,
    deliveryFee: {
      enabled: false,
      amountMAD: 0,
      label: {
        en: 'Delivery fee (by city)',
        fr: 'Frais de livraison (selon ville)',
        ar: 'رسوم التوصيل (حسب المدينة)'
      }
    },
    extras: [
      {
        id: 'baby-seat',
        enabled: false,
        pricePerDay: 0,
        label: { en: 'Baby seat', fr: 'Siège bébé', ar: 'مقعد أطفال' }
      },
      {
        id: 'additional-driver',
        enabled: false,
        pricePerDay: 0,
        label: { en: 'Additional driver', fr: 'Conducteur additionnel', ar: 'سائق إضافي' }
      },
      {
        id: 'gps',
        enabled: false,
        pricePerDay: 0,
        label: { en: 'Onboard GPS', fr: 'GPS embarqué', ar: 'جهاز ملاحة GPS' }
      }
    ]
  },

  // Pick-up & drop-off locations
  locations: [
    {
      id: 'marrakech-airport',
      en: 'Marrakech Menara Airport',
      fr: 'Aéroport Marrakech Menara',
      ar: 'مطار مراكش المنارة'
    },
    {
      id: 'marrakech-city',
      en: 'Marrakech City Center',
      fr: 'Marrakech Centre-Ville',
      ar: 'وسط مدينة مراكش'
    },
    {
      id: 'casablanca-airport',
      en: 'Casablanca Mohammed V Airport',
      fr: 'Aéroport Casablanca Mohammed V',
      ar: 'مطار محمد الخامس الدار البيضاء'
    },
    {
      id: 'casablanca-city',
      en: 'Casablanca City Center',
      fr: 'Casablanca Centre-Ville',
      ar: 'وسط مدينة الدار البيضاء'
    },
    {
      id: 'agadir-airport',
      en: 'Agadir Al Massira Airport',
      fr: 'Aéroport Agadir Al Massira',
      ar: 'مطار المسيرة أكادير'
    },
    {
      id: 'rabat-city',
      en: 'Rabat Agdal',
      fr: 'Rabat Agdal',
      ar: 'الرباط أكدال'
    },
    {
      id: 'tanger-airport',
      en: 'Tangier Ibn Battouta Airport',
      fr: 'Aéroport Tanger Ibn Battouta',
      ar: 'مطار ابن بطوطة طنجة'
    }
  ],

  timeSlots: [
    '08:00', '09:00', '10:00', '11:00', '12:00',
    '13:00', '14:00', '15:00', '16:00', '17:00',
    '18:00', '19:00', '20:00', '21:00', '22:00'
  ],

  // Configurable rental conditions template
  rentalConditions: {
    isTemplate: true,
    items: [
      {
        id: 'documents',
        label: {
          en: 'Required Documents',
          fr: 'Documents nécessaires',
          ar: 'الوثائق المطلوبة'
        },
        value: {
          en: 'Valid driving license + national ID card or passport (exact agency terms confirmed at booking)',
          fr: 'Permis de conduire + CIN ou passeport en cours de validité (détails à confirmer par l’agence)',
          ar: 'رخصة السياقة + بطاقة التعريف الوطنية أو جواز السفر (تُحدد التفاصيل النهائية من طرف الوكالة)'
        }
      },
      {
        id: 'minAge',
        label: {
          en: 'Minimum Age',
          fr: 'Âge minimum',
          ar: 'السن الأدنى'
        },
        value: {
          en: 'Defined by agency policy (typically 21 or 23 years depending on vehicle category)',
          fr: 'À définir par l’agence (souvent 21 ou 23 ans selon la catégorie)',
          ar: 'يُحدد من طرف الوكالة (غالباً 21 أو 23 سنة حسب فئة السيارة)'
        }
      },
      {
        id: 'license',
        label: {
          en: 'Driver License Tenure',
          fr: 'Ancienneté du permis',
          ar: 'أقدمية رخصة السياقة'
        },
        value: {
          en: 'Minimum license holding period set according to agency rules',
          fr: 'Ancienneté minimale du permis à préciser selon la politique de l’agence',
          ar: 'تُحدد المدة المطلوبة لرخصة السياقة حسب شروط الوكالة'
        }
      },
      {
        id: 'deposit',
        label: {
          en: 'Security Deposit',
          fr: 'Caution',
          ar: 'الضمانة'
        },
        value: {
          en: 'Deposit amount and accepted method confirmed per vehicle category',
          fr: 'Montant et modalités (empreinte bancaire / chèque / espèces) à définir selon le véhicule',
          ar: 'تُحدد قيمة الضمانة وطريقة أدائها حسب نوع السيارة عند التأكيد'
        }
      },
      {
        id: 'insurance',
        label: {
          en: 'Insurance',
          fr: 'Assurance',
          ar: 'التأمين'
        },
        value: {
          en: 'Basic insurance details, excess and optional coverage specified in the rental contract',
          fr: 'Détails de l’assurance incluse, franchise et options complémentaires à préciser au contrat',
          ar: 'تفاصيل التأمين الأساسي ومبلغ التحمل تُوضّح في عقد الكراء الفعلي'
        }
      },
      {
        id: 'mileage',
        label: {
          en: 'Mileage',
          fr: 'Kilométrage',
          ar: 'الكيلومتراج'
        },
        value: {
          en: 'Unlimited or capped daily mileage depending on the agreed package',
          fr: 'Kilométrage illimité ou plafonné selon le tarif et la durée convenus',
          ar: 'يُحدد السقف اليومي أو الكيلومتراج غير المحدود حسب العرض المعتمد'
        }
      },
      {
        id: 'fuel',
        label: {
          en: 'Fuel Policy',
          fr: 'Carburant',
          ar: 'الوقود'
        },
        value: {
          en: 'Return the vehicle with the same fuel level as at pick-up (per contract)',
          fr: 'Restitution au même niveau de carburant qu’au départ (à confirmer selon contrat)',
          ar: 'إرجاع السيارة بنفس مستوى الوقود عند الاستلام (يُضبط حسب عقد الوكالة)'
        }
      },
      {
        id: 'cancellation',
        label: {
          en: 'Cancellation & Changes',
          fr: 'Annulation',
          ar: 'شروط الإلغاء والتعديل'
        },
        value: {
          en: 'Free cancellation and modification notice defined by agency policy',
          fr: 'Délai et conditions d’annulation ou de modification à définir par l’agence',
          ar: 'يُحدد أجل الإلغاء المجاني والتعديل من طرف الوكالة'
        }
      },
      {
        id: 'extension',
        label: {
          en: 'Rental Extension',
          fr: 'Prolongation',
          ar: 'تمديد مدة الكراء'
        },
        value: {
          en: 'Subject to prior agency approval via WhatsApp or phone based on availability',
          fr: 'Soumise à l’accord préalable de l’agence (WhatsApp / téléphone) selon disponibilité',
          ar: 'يخضع لموافقة مسبقة من الوكالة عبر واتساب أو الهاتف قبل انتهاء العقد حسب التوفر'
        }
      }
    ]
  },

  // Configurable legal info (complete with RC, ICE, IF before production launch)
  legal: {
    companyName: {
      en: 'Legal company name to be completed before launch',
      fr: 'Raison sociale à compléter avant mise en ligne',
      ar: 'الاسم القانوني للشركة (يُستكمل قبل النشر)'
    },
    registration: {
      rc: {
        en: 'To be completed (RC)',
        fr: 'À compléter (RC)',
        ar: 'يُستكمل قبل النشر (السجل التجاري)'
      },
      ice: {
        en: 'To be completed (ICE)',
        fr: 'À compléter (ICE)',
        ar: 'يُستكمل قبل النشر (ICE)'
      },
      ifCode: {
        en: 'To be completed (IF)',
        fr: 'À compléter (IF)',
        ar: 'يُستكمل قبل النشر (IF)'
      }
    },
    terms: {
      en: [
        'This website is a customizable commercial showcase for a Moroccan car rental agency. Displayed prices and terms are indicative until confirmed by the agency.',
        'Sending a request via WhatsApp constitutes an availability inquiry and does not represent a confirmed booking without agency approval.'
      ],
      fr: [
        'Ce site est un modèle commercial personnalisable destiné à une agence de location de voitures au Maroc. Les tarifs et conditions affichés sont indicatifs tant que l’agence n’a pas renseigné ses données officielles.',
        'L’envoi d’une demande sur WhatsApp constitue une demande de disponibilité et ne vaut pas confirmation automatique de réservation.'
      ],
      ar: [
        'هذا الموقع قالب عرض تجاري قابل للتخصيص لوكالة كراء السيارات في المغرب. جميع الأسعار والشروط الظاهرة مؤقتة وتخضع للتأكيد الرسمي من الوكالة.',
        'إرسال طلب عبر واتساب يمثل طلب استعلام عن التوفر ولا يُعد حجزاً مؤكداً إلا بعد موافقة الوكالة وإبرام عقد الكراء.'
      ]
    },
    privacy: {
      en: [
        'This static site does not collect or transmit personal data to third-party servers; selected dates and preferences are used locally to calculate estimates and prepare your WhatsApp inquiry.',
        'Only your selected language preference (EN/FR/AR) is saved locally in your browser (localStorage).'
      ],
      fr: [
        'Ce site statique ne collecte ni ne transmet vos données personnelles à un serveur tiers : vos choix servent uniquement au calcul estimatif et à la préparation du message WhatsApp.',
        'Seule votre préférence de langue (EN/FR/AR) est mémorisée localement dans votre navigateur (localStorage).'
      ],
      ar: [
        'لا يقوم هذا الموقع الثابت بتخزين أو جمع معطياتك الشخصية على خوادم خارجية؛ تُستعمل التواريخ والاختيارات محلياً فقط لحساب التقدير وإعداد رسالة واتساب.',
        'تحفظ اللغة المختارة فقط في ذاكرة المتصفح المحلية (localStorage) لتحسين تجربة التصفح.'
      ]
    }
  }
};
