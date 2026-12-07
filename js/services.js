/**
 * ============================================================================
 * CONFIGURATION DES SERVICES — js/services.js
 * ============================================================================
 */
export const AGENCY_SERVICES = [
  {
    id: 'car-rental',
    active: true,
    icon: 'car',
    image: null,
    title: {
      en: 'Diverse Car Rental',
      fr: 'Location de voitures',
      ar: 'كراء سيارات متنوعة'
    },
    description: {
      en: 'A modern fleet of economy hatchbacks, family SUVs and premium automatic sedans.',
      fr: 'Une flotte récente de citadines économiques, familiales, SUV et berlines.',
      ar: 'أسطول متجدد من السيارات الاقتصادية والعائلية والفاخرة لتناسب جميع تنقلاتك.'
    },
    details: {
      en: 'Choose from a carefully maintained lineup of modern vehicles inspected before every handover, suited for city errands or cross-Morocco road trips.',
      fr: 'Profitez d’un parc automobile régulièrement renouvelé et contrôlé avant chaque remise de clés, adapté aux trajets urbains comme aux longs voyages à travers le Maroc.',
      ar: 'نوفر لك تشكيلة مختارة بعناية من السيارات الحديثة المفحوصة تقنياً قبل كل رحلة، سواء للتنقل داخل المدينة أو للسفر بين المدن المغربية.'
    },
    highlights: {
      en: [
        'Economy cars, family SUVs and luxury automatic models',
        'Thorough maintenance and spotless cleaning before every handover',
        'Clear insurance options explained upfront in the rental contract'
      ],
      fr: [
        'Citadines économiques, SUV familiaux et berlines automatiques',
        'Entretien complet et nettoyage soigné avant chaque départ',
        'Options d’assurance claires précisées avant la remise des clés'
      ],
      ar: [
        'سيارات اقتصادية وسيارات SUV عائلية وسيارات فاخرة أوتوماتيكية',
        'صيانة دورية ونظافة تامة قبل كل تسليم',
        'خيارات تأمين واضحة وتفاصيل شفافة في العقد'
      ]
    },
    whatsappMessage: {
      en: 'Hello {brand}, I would like more details about: {service}',
      fr: 'Bonjour {brand}, je souhaite obtenir des renseignements sur le service : {service}',
      ar: 'السلام عليكم {brand}، أود الاستفسار عن خدمة: {service}'
    }
  },
  {
    id: 'short-long',
    active: true,
    icon: 'calendar',
    image: null,
    title: {
      en: 'Short & Long-Term',
      fr: 'Location courte et longue durée',
      ar: 'كراء قصير أو طويل المدى'
    },
    description: {
      en: 'Flexible daily, weekly or monthly plans tailored for travelers and businesses.',
      fr: 'Formules souples à la journée, à la semaine ou au mois selon vos besoins.',
      ar: 'باقات مرنة ليوم واحد أو أسبوع أو عقود شهرية بأسعار تفضيلية للأفراد والشركات.'
    },
    details: {
      en: 'Whether you need a vehicle for a single day, a holiday week or a corporate monthly plan, we prepare a quote tailored to your exact duration.',
      fr: 'Que ce soit pour une journée, un séjour touristique ou un besoin mensuel professionnel, nous préparons une proposition adaptée à votre durée réelle.',
      ar: 'سواء كنت بحاجة إلى سيارة ليوم واحد أو لعطلة أسبوعية أو لعقد شهري مهني، نعد لك عرضاً مخصصاً يناسب مدتك وميزانيتك.'
    },
    highlights: {
      en: [
        'Flexible rentals starting from 1 day, weekly or monthly',
        'Custom quotes for extended stays and business accounts',
        'Easy contract extension via WhatsApp subject to availability'
      ],
      fr: [
        'Location flexible dès 1 journée, à la semaine ou au mois',
        'Conditions personnalisées sur devis pour séjours prolongés et entreprises',
        'Prolongation simple par message WhatsApp selon disponibilité'
      ],
      ar: [
        'إمكانية الكراء اليومي أو الأسبوعي أو الشهري',
        'عروض خاصة للمدد الطويلة والشركات عند الطلب',
        'إمكانية تمديد العقد بمرونة عبر واتساب'
      ]
    },
    whatsappMessage: {
      en: 'Hello {brand}, I would like a quote for: {service}',
      fr: 'Bonjour {brand}, je souhaite un devis pour le service : {service}',
      ar: 'السلام عليكم {brand}، أرغب في عرض سعر لخدمة: {service}'
    }
  },
  {
    id: 'private-driver',
    active: true,
    icon: 'driver',
    image: null,
    title: {
      en: 'Private Chauffeur',
      fr: 'Chauffeur privé sur demande',
      ar: 'سائق خاص عند الطلب'
    },
    description: {
      en: 'Experienced, punctual drivers on demand for business travel or guided tours.',
      fr: 'Chauffeurs expérimentés et ponctuels pour vos trajets professionnels ou touristiques.',
      ar: 'سائقون محترفون وموثوقون لتنقلاتك الرسمية والسياحية ورحلات العمل.'
    },
    details: {
      en: 'Travel comfortably with a dedicated professional chauffeur for corporate meetings, intercity transfers or private sightseeing across Morocco.',
      fr: 'Déplacez-vous en toute sérénité avec un chauffeur professionnel pour vos rendez-vous d’affaires, transferts inter-villes ou excursions.',
      ar: 'استفد من خدمة سائق محترف لتنقلاتك الخاصة واجتماعات العمل أو الجولات السياحية بكل راحة وأمان.'
    },
    highlights: {
      en: [
        'Courteous, punctual drivers familiar with Moroccan highways and cities',
        'Full discretion and reliability for executive schedules',
        'Half-day, full-day or custom itinerary availability'
      ],
      fr: [
        'Chauffeurs courtois, ponctuels et familiers des axes routiers marocains',
        'Discrétion et ponctualité pour vos déplacements professionnels',
        'Mise à disposition à la demi-journée, à la journée ou sur mesure'
      ],
      ar: [
        'معرفة تامة بطرقات ومحاور المدن المغربية',
        'التزام دقيق بالمواعيد وسرية تامة في التنقلات المهنية',
        'برامج مخصصة لنصف يوم أو يوم كامل أو رحلات سياحية'
      ]
    },
    whatsappMessage: {
      en: 'Hello {brand}, I would like to book or ask about: {service}',
      fr: 'Bonjour {brand}, je souhaite réserver ou demander un devis pour : {service}',
      ar: 'السلام عليكم {brand}، أود طلب معلومات حول خدمة: {service}'
    }
  },
  {
    id: 'airport-transfer',
    active: true,
    icon: 'plane',
    image: null,
    title: {
      en: 'Airport Delivery',
      fr: 'Transfert aéroport',
      ar: 'التوصيل إلى المطار'
    },
    description: {
      en: 'Direct meet-and-greet at major Moroccan airports with zero waiting hassle.',
      fr: 'Accueil et remise directe aux principaux aéroports du Maroc sans attente.',
      ar: 'استقبال وتسليم مباشر في مطارات المغرب الرئيسية بدون انتظار أو تعقيدات.'
    },
    details: {
      en: 'Our agent greets you directly at your requested airport (Marrakech, Casablanca, Agadir, Rabat or Tangier) so you can drive off right away.',
      fr: 'Notre équipe organise votre accueil à l’aéroport convenu (Marrakech, Casablanca, Agadir, Rabat ou Tanger) afin de prendre la route rapidement.',
      ar: 'نستقبلك مباشرة في المطار المحدد في طلبك (مراكش والدار البيضاء وأكادير والرباط وطنجة) لكي تنطلق بسيارتك فور وصولك.'
    },
    highlights: {
      en: [
        'Coordinated with your flight arrival time',
        'Fast key handover directly at the airport meeting zone',
        'Convenient airport drop-off before your departure flight'
      ],
      fr: [
        'Coordination selon l’horaire d’arrivée de votre vol',
        'Remise rapide du véhicule au point de rendez-vous aéroportuaire',
        'Possibilité de restitution à l’aéroport avant votre vol retour'
      ],
      ar: [
        'تنسيق مسبق حسب توقيت وصول الرحلة الجوية',
        'تسليم سريع للمفاتيح في نقطة الالتقاء بالمطار',
        'إمكانية إرجاع السيارة في المطار عند المغادرة'
      ]
    },
    whatsappMessage: {
      en: 'Hello {brand}, I would like to arrange: {service}',
      fr: 'Bonjour {brand}, je souhaite organiser un : {service}',
      ar: 'السلام عليكم {brand}، أرغب في حجز خدمة: {service}'
    }
  },
  {
    id: 'deliver-to-you',
    active: true,
    icon: 'delivery',
    image: null,
    title: {
      en: 'Door-to-Door Delivery',
      fr: 'Livraison du véhicule',
      ar: 'توصيل السيارة إلى موقعك'
    },
    description: {
      en: 'We bring the prepared vehicle directly to your hotel, home or workplace.',
      fr: 'Livraison de votre voiture directement à votre hôtel, domicile ou bureau.',
      ar: 'نوصل السيارة إلى فندقك أو منزلك أو مقر عملك في الوقت الذي يناسبك.'
    },
    details: {
      en: 'Save valuable time: our team delivers the inspected vehicle straight to your hotel, riad, residence or office at your preferred time.',
      fr: 'Gagnez du temps : nous livrons le véhicule préparé directement à votre hôtel, riad, domicile ou lieu de travail à l’heure convenue.',
      ar: 'وفر وقتك ودع فريقنا يوصل السيارة المجهزة إلى باب منزلك أو الفندق أو مقر عملك في الموعد المتفق عليه.'
    },
    highlights: {
      en: [
        'Coverage across city centers, hotels and train stations',
        'Fast on-site contract completion',
        'Flexible handover time slots scheduled in advance'
      ],
      fr: [
        'Livraison en centre-ville, hôtels et gares ferroviaires selon zone',
        'Finalisation rapide du contrat sur place',
        'Créneaux horaires flexibles convenus à l’avance'
      ],
      ar: [
        'تغطية مراكز المدن والفنادق ومحطات القطار حسب الاتفاق',
        'إتمام إجراءات العقد في عين المكان بسرعة وسهولة',
        'مرونة في تحديد ساعة التسليم'
      ]
    },
    whatsappMessage: {
      en: 'Hello {brand}, I would like to request: {service}',
      fr: 'Bonjour {brand}, je souhaite demander la : {service}',
      ar: 'السلام عليكم {brand}، أود الاستفسار عن خدمة: {service}'
    }
  },
  {
    id: 'pickup-from-you',
    active: true,
    icon: 'pickup',
    image: null,
    title: {
      en: 'Flexible Return Pick-Up',
      fr: 'Récupération du véhicule',
      ar: 'استلام السيارة من موقعك'
    },
    description: {
      en: 'At the end of your rental, we collect the vehicle right from your agreed address.',
      fr: 'En fin de location, notre équipe récupère le véhicule à l’adresse convenue.',
      ar: 'بعد انتهاء مدة الكراء، نستلم السيارة من موقعك بكل مرونة وراحة.'
    },
    details: {
      en: 'When your trip concludes, an agent meets you at your hotel, residence or airport to collect the vehicle with zero extra commute.',
      fr: 'À la fin de votre location, un agent récupère le véhicule directement à votre hôtel, adresse ou aéroport selon l’accord préalable.',
      ar: 'لا داعي للتنقل إلى الوكالة عند نهاية رحلتك؛ يحضر مندوبنا لاستلام السيارة من عنوانك أو الفندق أو المطار.'
    },
    highlights: {
      en: [
        'Quick and transparent return inspection',
        'Intercity return option upon prior arrangement',
        'Smooth, clear contract wrap-up'
      ],
      fr: [
        'État des lieux rapide et transparent lors de la restitution',
        'Option de retour dans un autre lieu sur demande préalable',
        'Clôture simple du dossier'
      ],
      ar: [
        'معاينة سريعة وشفافة للسيارة عند الاستلام',
        'إمكانية التسليم في موقع آخر حسب الاتفاق المسبق',
        'إنهاء العقد بسهولة ووضوح'
      ]
    },
    whatsappMessage: {
      en: 'Hello {brand}, I would like to arrange: {service}',
      fr: 'Bonjour {brand}, je souhaite organiser la : {service}',
      ar: 'السلام عليكم {brand}، أود ترتيب خدمة: {service}'
    }
  }
];
