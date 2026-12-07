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
  // Identité commerciale
  brandName: 'Ta3n Kira2 Sayarat',
  isDemoData: true, // Passez à false une fois vos vraies coordonnées renseignées
  defaultLanguage: 'ar', // 'ar' | 'fr'

  branding: {
    logo: '/assets/logo/logo.svg',
    logoWhite: '/assets/logo/logo-white.svg',
    favicon: '/assets/logo/favicon.svg',
    slogan: {
      ar: 'كراء السيارات بسهولة وثقة في المغرب',
      fr: 'Location de voitures au Maroc en toute confiance'
    },
    footerDescription: {
      ar: 'شريكك الموثوق لكراء السيارات في المغرب بأسعار شفافة وأسطول حديث ومتجدد.',
      fr: 'Votre partenaire de confiance pour la location de voitures au Maroc avec une flotte moderne et des tarifs clairs.'
    }
  },

  // Charte graphique personnalisable via variables CSS (palette maquette TASK 06)
  theme: {
    primaryColor: '#092855',      // Couleur principale (bleu marine)
    primaryDarkColor: '#041634',  // Fond sombre footer / hero
    secondaryColor: '#0059BD',    // Couleur secondaire (bleu royal)
    accentColor: '#009DE0',       // Couleur d'accentuation (bleu lumineux)
    buttonColor: '#16BE59',       // Couleur des boutons WhatsApp (vert)
    fontArabic: '"Cairo", "Inter", system-ui, -apple-system, sans-serif',
    fontLatin: '"Inter", "Cairo", system-ui, -apple-system, sans-serif'
  },

  // Coordonnées de contact (laisser vide tant que vos vraies coordonnées ne sont pas prêtes)
  whatsappNumber: '', // Format international sans "+" ni espaces (ex: 212612345678). Laissez '' pour masquer/désactiver WhatsApp.
  whatsappDisplay: '',
  phoneNumber: '',    // Format international (ex: +212612345678). Laissez '' pour désactiver l'appel.
  phoneDisplay: '',
  email: '',          // Ex: 'contact@votre-agence.ma'. Laissez '' pour masquer.

  // Adresse & Ville (laisser vide pour masquer la section localisation tant qu'elle n'est pas configurée)
  city: {
    ar: '',
    fr: ''
  },
  address: {
    ar: '',
    fr: ''
  },

  // Horaires d'ouverture (laisser vide pour masquer si non confirmés)
  hours: {
    ar: '',
    fr: ''
  },

  // Localisation Google Maps
  // IMPORTANT : Laissez configured: false tant que votre adresse/position exacte n'est pas renseignée.
  // La carte reste masquée automatiquement tant qu'aucune localisation réelle n'est configurée.
  googleMaps: {
    configured: false,
    embedUrl: '',      // Collez ici l'URL "src" de l'iframe Google Maps (ex: https://www.google.com/maps/embed?pb=...)
    directionsUrl: ''  // Collez ici le lien Google Maps Itinéraire (ex: https://maps.google.com/?q=...)
  },

  // Témoignages clients (masqués automatiquement en production tant que items est vide et isDemoData = false)
  testimonials: {
    showDemoWhenUnconfigured: true,
    items: [] // Ajoutez ici les vrais avis clients vérifiés : [{ name, city, quote, avatar }]
  },

  // Réseaux sociaux (renseignez l'URL complète https://... ; laissez '' pour masquer le réseau)
  socials: {
    whatsapp: true,
    facebook: '',   // Ex: 'https://facebook.com/votre-agence'
    instagram: '',  // Ex: 'https://instagram.com/votre-agence'
    tiktok: ''      // Ex: 'https://tiktok.com/@votre-agence'
  },

  // Devise
  currency: {
    code: 'MAD',
    ar: 'درهم',
    fr: 'MAD'
  },

  // Paramètres tarifaires complémentaires (désactivés par défaut — aucune majoration inventée)
  pricing: {
    graceHours: 2, // Tolérance avant facturation d'une journée supplémentaire
    deliveryFee: {
      enabled: false,
      amountMAD: 0,
      label: {
        ar: 'رسوم التوصيل (حسب المدينة)',
        fr: 'Frais de livraison (selon ville)'
      }
    },
    extras: [
      // Activez (enabled: true) et fixez le tarif réel en MAD si vous proposez ces options :
      {
        id: 'baby-seat',
        enabled: false,
        pricePerDay: 0,
        label: { ar: 'مقعد أطفال', fr: 'Siège bébé' }
      },
      {
        id: 'additional-driver',
        enabled: false,
        pricePerDay: 0,
        label: { ar: 'سائق إضافي', fr: 'Conducteur additionnel' }
      },
      {
        id: 'gps',
        enabled: false,
        pricePerDay: 0,
        label: { ar: 'جهاز ملاحة GPS', fr: 'GPS embarqué' }
      }
    ]
  },

  // Lieux proposés dans le formulaire de recherche et calculateur
  locations: [
    { id: 'marrakech-airport', ar: 'مطار مراكش المنارة', fr: 'Aéroport Marrakech Menara' },
    { id: 'marrakech-city', ar: 'وسط مدينة مراكش', fr: 'Marrakech Centre-Ville' },
    { id: 'casablanca-airport', ar: 'مطار محمد الخامس الدار البيضاء', fr: 'Aéroport Casablanca Mohammed V' },
    { id: 'casablanca-city', ar: 'وسط مدينة الدار البيضاء', fr: 'Casablanca Centre-Ville' },
    { id: 'agadir-airport', ar: 'مطار المسيرة أكادير', fr: 'Aéroport Agadir Al Massira' },
    { id: 'rabat-city', ar: 'الرباط أكدال', fr: 'Rabat Agdal' },
    { id: 'tanger-airport', ar: 'مطار ابن بطوطة طنجة', fr: 'Aéroport Tanger Ibn Battouta' }
  ],

  timeSlots: [
    '08:00', '09:00', '10:00', '11:00', '12:00',
    '13:00', '14:00', '15:00', '16:00', '17:00',
    '18:00', '19:00', '20:00', '21:00', '22:00'
  ],

  // Conditions de location configurables (champs prêts à être complétés par l'agence)
  rentalConditions: {
    isTemplate: true,
    items: [
      {
        id: 'documents',
        label: { ar: 'الوثائق المطلوبة', fr: 'Documents nécessaires' },
        value: {
          ar: 'رخصة السياقة + بطاقة التعريف الوطنية أو جواز السفر (تُحدد التفاصيل النهائية من طرف الوكالة)',
          fr: 'Permis de conduire + CIN ou passeport en cours de validité (détails à confirmer par l’agence)'
        }
      },
      {
        id: 'minAge',
        label: { ar: 'السن الأدنى', fr: 'Âge minimum' },
        value: {
          ar: 'يُحدد من طرف الوكالة (غالباً 21 أو 23 سنة حسب فئة السيارة)',
          fr: 'À définir par l’agence (souvent 21 ou 23 ans selon la catégorie)'
        }
      },
      {
        id: 'license',
        label: { ar: 'أقدمية رخصة السياقة', fr: 'Permis de conduire' },
        value: {
          ar: 'تُحدد المدة المطلوبة لرخصة السياقة حسب شروط الوكالة',
          fr: 'Ancienneté minimale du permis à préciser selon la politique de l’agence'
        }
      },
      {
        id: 'deposit',
        label: { ar: 'الضمانة (Caution)', fr: 'Caution' },
        value: {
          ar: 'تُحدد قيمة الضمانة وطريقة أدائها حسب نوع السيارة عند التأكيد',
          fr: 'Montant et modalités (empreinte bancaire / chèque / espèces) à définir selon le véhicule'
        }
      },
      {
        id: 'insurance',
        label: { ar: 'التأمين', fr: 'Assurance' },
        value: {
          ar: 'تفاصيل التأمين الأساسي ونسبة التحمل (Franchise) تُوضح في العقد الفعلي',
          fr: 'Détails de l’assurance incluse, franchise et options complémentaires à préciser au contrat'
        }
      },
      {
        id: 'mileage',
        label: { ar: 'الكيلومتراج', fr: 'Kilométrage' },
        value: {
          ar: 'يُحدد السقف اليومي أو الكيلومتراج غير المحدود حسب العرض المعتمد',
          fr: 'Kilométrage illimité ou plafonné selon le tarif et la durée convenus'
        }
      },
      {
        id: 'fuel',
        label: { ar: 'الوقود', fr: 'Carburant' },
        value: {
          ar: 'إرجاع السيارة بنفس مستوى الوقود عند الاستلام (يُضبط حسب عقد الوكالة)',
          fr: 'Restitution au même niveau de carburant qu’au départ (à confirmer selon contrat)'
        }
      },
      {
        id: 'cancellation',
        label: { ar: 'شروط الإلغاء والتعديل', fr: 'Annulation' },
        value: {
          ar: 'يُحدد أجل الإلغاء المجاني والتعديل من طرف الوكالة',
          fr: 'Délai et conditions d’annulation ou de modification à définir par l’agence'
        }
      },
      {
        id: 'extension',
        label: { ar: 'تمديد مدة الكراء', fr: 'Prolongation' },
        value: {
          ar: 'يتطلب موافقة مسبقة من الوكالة عبر واتساب أو الهاتف قبل انتهاء العقد للتحقق من التوفر',
          fr: 'Soumise à l’accord préalable de l’agence (WhatsApp / téléphone) selon disponibilité'
        }
      }
    ]
  },

  // Informations légales configurables (à compléter avec RC, ICE, Patente avant publication)
  legal: {
    companyName: {
      ar: 'الاسم القانوني للشركة (يُستكمل قبل النشر)',
      fr: 'Raison sociale à compléter avant mise en ligne'
    },
    registration: {
      rc: 'À compléter (RC)',
      ice: 'À compléter (ICE)',
      ifCode: 'À compléter (IF)'
    },
    terms: {
      ar: [
        'هذا الموقع قالب عرض تجاري قابل للتخصيص لوكالة كراء السيارات في المغرب. جميع الأسعار والشروط الظاهرة مؤقتة وتخضع للتأكيد الرسمي من الوكالة.',
        'إرسال طلب عبر واتساب يمثل طلب استعلام عن التوفر ولا يُعد حجزاً مؤكداً إلا بعد موافقة الوكالة وإبرام عقد الكراء.'
      ],
      fr: [
        'Ce site est un modèle commercial personnalisable destiné à une agence de location de voitures au Maroc. Les tarifs et conditions affichés sont indicatifs tant que l’agence n’a pas renseigné ses données officielles.',
        'L’envoi d’une demande sur WhatsApp constitue une demande de disponibilité et ne vaut pas confirmation automatique de réservation.'
      ]
    },
    privacy: {
      ar: [
        'لا يقوم هذا الموقع الثابت بتخزين أو جمع معطياتك الشخصية على خوادم خارجية؛ تُستعمل التواريخ والاختيارات محلياً فقط لحساب التقدير وإعداد رسالة واتساب.',
        'تحفظ اللغة المختارة فقط في ذاكرة المتصفح المحلية (localStorage) لتحسين تجربة التصفح.'
      ],
      fr: [
        'Ce site statique ne collecte ni ne transmet vos données personnelles à un serveur tiers : vos choix servent uniquement au calcul estimatif et à la préparation du message WhatsApp.',
        'Seule votre préférence de langue (AR/FR) est mémorisée localement dans votre navigateur (localStorage).'
      ]
    }
  }
};
