/**
 * ============================================================================
 * CONFIGURATION DES SERVICES — js/services.js
 * ============================================================================
 * Ajoutez, modifiez ou désactivez (active: false) des services ici sans
 * modifier la structure HTML du site.
 */
export const AGENCY_SERVICES = [
  {
    id: 'car-rental',
    active: true,
    icon: 'car',
    image: null, // Optionnel : chemin d'une image (/src/assets/images/...) affichée dans la modale
    title: {
      ar: 'كراء سيارات متنوعة',
      fr: 'Location de voitures'
    },
    description: {
      ar: 'أسطول متجدد من السيارات الاقتصادية، العائلية والفاخرة لتناسب كل تنقلاتك.',
      fr: 'Une flotte récente de citadines économiques, familiales, SUV et berlines.'
    },
    details: {
      ar: 'نوفر لك تشكيلة مختارة بعناية من السيارات الحديثة المفحوصة تقنياً قبل كل رحلة، سواء للتنقل داخل المدينة أو للسفر بين المدن المغربية.',
      fr: 'Profitez d’un parc automobile régulièrement renouvelé et contrôlé avant chaque remise de clés, adapté aux trajets urbains comme aux longs voyages à travers le Maroc.'
    },
    highlights: {
      ar: [
        'سيارات اقتصادية، SUV عائلية وسيارات أوتوماتيك فاخرة',
        'صيانة دورية ونظافة تامة قبل كل تسليم',
        'خيارات تأمين واضحة وتفاصيل شفافة في العقد'
      ],
      fr: [
        'Citadines économiques, SUV familiaux et berlines automatiques',
        'Entretien complet et nettoyage soigné avant chaque départ',
        'Options d’assurance claires précisées avant la remise des clés'
      ]
    },
    whatsappMessage: {
      ar: 'السلام عليكم {brand}، أود الاستفسار عن خدمة: {service}',
      fr: 'Bonjour {brand}, je souhaite obtenir des renseignements sur le service : {service}'
    }
  },
  {
    id: 'short-long',
    active: true,
    icon: 'calendar',
    image: null,
    title: {
      ar: 'كراء قصير أو طويل المدى',
      fr: 'Location courte et longue durée'
    },
    description: {
      ar: 'باقات مرنة ليوم واحد، أسبوع أو عقود شهرية بأسعار تفضيلية للشركات والأفراد.',
      fr: 'Formules souples à la journée, à la semaine ou au mois selon vos besoins.'
    },
    details: {
      ar: 'سواء كنت بحاجة لسيارة ليوم واحد، لعطلة أسبوعية أو لعقد شهري مهني، نعد لك عرضاً مخصصاً يناسب ميزانيتك ومدتك.',
      fr: 'Que ce soit pour une journée, un séjour touristique ou un besoin mensuel professionnel, nous préparons une proposition adaptée à votre durée réelle.'
    },
    highlights: {
      ar: [
        'إمكانية الكراء اليومي، الأسبوعي أو الشهري',
        'عروض خاصة للمدد الطويلة والشركات عند الطلب',
        'إمكانية تمديد العقد بمرونة عبر واتساب'
      ],
      fr: [
        'Location flexible dès 1 journée, à la semaine ou au mois',
        'Conditions personnalisées sur devis pour séjours prolongés et entreprises',
        'Prolongation simple par message WhatsApp selon disponibilité'
      ]
    },
    whatsappMessage: {
      ar: 'السلام عليكم {brand}، أرغب في عرض سعر لخدمة: {service}',
      fr: 'Bonjour {brand}, je souhaite un devis pour le service : {service}'
    }
  },
  {
    id: 'private-driver',
    active: true,
    icon: 'driver',
    image: null,
    title: {
      ar: 'سائق خاص عند الطلب',
      fr: 'Chauffeur privé sur demande'
    },
    description: {
      ar: 'سائقون محترفون وموثوقون لتنقلاتك الرسمية، السياحية أو رحلات العمل.',
      fr: 'Chauffeurs expérimentés et ponctuels pour vos trajets professionnels ou touristiques.'
    },
    details: {
      ar: 'استفد من خدمة سائق محترف لتنقلاتك الخاصة، اجتماعات العمل أو الجولات السياحية بكل راحة وأمان.',
      fr: 'Déplacez-vous en toute sérénité avec un chauffeur professionnel pour vos rendez-vous d’affaires, transferts inter-villes ou excursions.'
    },
    highlights: {
      ar: [
        'معرفة تامة بطرقات ومحاور المدن المغربية',
        'التزام دقيق بالمواعيد وسرية تامة في التنقلات المهنية',
        'برامج مخصصة لنصف يوم، يوم كامل أو رحلات سياحية'
      ],
      fr: [
        'Chauffeurs courtois, ponctuels et familiers des axes routiers marocains',
        'Discrétion et ponctualité pour vos déplacements professionnels',
        'Mise à disposition à la demi-journée, à la journée ou sur mesure'
      ]
    },
    whatsappMessage: {
      ar: 'السلام عليكم {brand}، أود طلب معلومات حول خدمة: {service}',
      fr: 'Bonjour {brand}, je souhaite réserver ou demander un devis pour : {service}'
    }
  },
  {
    id: 'airport-transfer',
    active: true,
    icon: 'plane',
    image: null,
    title: {
      ar: 'التوصيل إلى المطار',
      fr: 'Transfert aéroport'
    },
    description: {
      ar: 'استقبال وتسليم مباشر في مطارات المغرب الرئيسية بدون انتظار أو تعقيدات.',
      fr: 'Accueil et remise directe aux principaux aéroports du Maroc sans attente.'
    },
    details: {
      ar: 'نستقبلك مباشرة في المطار المحدد في طلبك (مراكش، الدار البيضاء، أكادير، الرباط أو طنجة) لكي تنطلق بسيارتك فور وصولك.',
      fr: 'Notre équipe organise votre accueil à l’aéroport convenu (Marrakech, Casablanca, Agadir, Rabat ou Tanger) afin de prendre la route rapidement.'
    },
    highlights: {
      ar: [
        'تنسيق مسبق حسب توقيت وصول الرحلة الجوية',
        'تسليم سريع للمفاتيح في نقطة الالتقاء بالمطار',
        'إمكانية إرجاع السيارة في المطار عند المغادرة'
      ],
      fr: [
        'Coordination selon l’horaire d’arrivée de votre vol',
        'Remise rapide du véhicule au point de rendez-vous aéroportuaire',
        'Possibilité de restitution à l’aéroport avant votre vol retour'
      ]
    },
    whatsappMessage: {
      ar: 'السلام عليكم {brand}، أرغب في حجز خدمة: {service}',
      fr: 'Bonjour {brand}, je souhaite organiser un : {service}'
    }
  },
  {
    id: 'deliver-to-you',
    active: true,
    icon: 'delivery',
    image: null,
    title: {
      ar: 'توصيل السيارة إلى موقعك',
      fr: 'Livraison du véhicule'
    },
    description: {
      ar: 'نوصل السيارة إلى فندقك، منزلك أو مقر عملك في الوقت الذي يناسبك.',
      fr: 'Livraison de votre voiture directement à votre hôtel, domicile ou bureau.'
    },
    details: {
      ar: 'وفر وقتك ودع فريقنا يوصل السيارة المجهزة إلى باب منزلك، الفندق أو مقر عملك في الموعد المتفق عليه.',
      fr: 'Gagnez du temps : nous livrons le véhicule préparé directement à votre hôtel, riad, domicile ou lieu de travail à l’heure convenue.'
    },
    highlights: {
      ar: [
        'تغطية مراكز المدن والفنادق ومحطات القطار حسب الاتفاق',
        'إتمام إجراءات العقد في عين المكان بسرعة وسهولة',
        'مرونة في تحديد ساعة التسليم'
      ],
      fr: [
        'Livraison en centre-ville, hôtels et gares ferroviaires selon zone',
        'Finalisation rapide du contrat sur place',
        'Créneaux horaires flexibles convenus à l’avance'
      ]
    },
    whatsappMessage: {
      ar: 'السلام عليكم {brand}، أود الاستفسار عن خدمة: {service}',
      fr: 'Bonjour {brand}, je souhaite demander la : {service}'
    }
  },
  {
    id: 'pickup-from-you',
    active: true,
    icon: 'pickup',
    image: null,
    title: {
      ar: 'استلام السيارة من موقعك',
      fr: 'Récupération du véhicule'
    },
    description: {
      ar: 'بعد انتهاء مدة الكراء، نستلم السيارة من موقعك بكل مرونة وراحة.',
      fr: 'En fin de location, notre équipe récupère le véhicule à l’adresse convenue.'
    },
    details: {
      ar: 'لا داعي للتنقل إلى الوكالة عند نهاية رحلتك؛ يحضر مندوبنا لاستلام السيارة من عنوانك أو الفندق أو المطار.',
      fr: 'À la fin de votre location, un agent récupère le véhicule directement à votre hôtel, adresse ou aéroport selon l’accord préalable.'
    },
    highlights: {
      ar: [
        'معاينة سريعة وشفافة للسيارة عند الاستلام',
        'إمكانية التسليم في موقع آخر حسب الاتفاق المسبق',
        'إنهاء العقد بسهولة ووضوح'
      ],
      fr: [
        'État des lieux rapide et transparent lors de la restitution',
        'Option de retour dans un autre lieu sur demande préalable',
        'Clôture simple du dossier'
      ]
    },
    whatsappMessage: {
      ar: 'السلام عليكم {brand}، أود ترتيب خدمة: {service}',
      fr: 'Bonjour {brand}, je souhaite organiser la : {service}'
    }
  }
];
