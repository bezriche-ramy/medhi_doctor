import React, { createContext, useContext, useState, useEffect } from 'react';

const translations = {
  fr: {
    // Navigation
    home: 'Accueil',
    services: 'Nos Services',
    clients: 'Clients',
    reviews: 'Avis',
    about: 'À Propos',
    doctors: 'Nos Docteurs',
    
    // Hero Section
    heroTitle: 'Soins Vétérinaires Experts',
    heroTitlePart1: 'Soins Vétérinaires',
    heroTitlePart2: 'de Classe Mondiale',
    heroSubtitle: 'Votre Compagnon Mérite les Meilleurs Soins',
    heroDescription: 'Nous offrons des soins vétérinaires complets avec compassion et expertise. Notre équipe dévouée est là pour assurer la santé et le bien-être de vos animaux de compagnie.',
    bookAppointment: 'Prendre Rendez-vous',
    learnMore: 'En Savoir Plus',
    callNow: 'Appeler Maintenant',
    trustedVet: 'Vétérinaire de Confiance',
    
    // Features
    feature1: 'Consultations 24/7 disponibles',
    feature2: 'Équipement médical moderne',
    feature3: 'Équipe de vétérinaires expérimentés',
    
    // Card Content
    onlineNow: 'En ligne maintenant',
    recentCheckup: 'Dernier contrôle de santé réussi ✓',
    viewDetails: 'Voir Détails',
    schedule: 'Programmer',
    rating: 'Évaluation',
    satisfaction: 'Satisfaction',
    
    // Contact Info
    emergency: 'Urgence 24/7',
    phone: 'Téléphone',
    email: 'Email',
    
    // Stats
    happyPatients: 'Patients Heureux',
    yearsExperience: 'Années d\'Expérience',
    treatedAnimalsLabel: 'Animaux Traités',
    specialistsLabel: 'Spécialistes',
    
    // Additional sections
    ourServices: 'Nos Services',
    servicesSubtitle: 'Des soins vétérinaires complets pour tous vos besoins',
    whyChooseUs: 'Pourquoi Nous Choisir',
    testimonials: 'Témoignages',
    contact: 'Contact',
    footer: 'Pied de page',
    ourStory: 'Notre Histoire',
    aboutDescription: 'Depuis plus de 15 ans, notre clinique vétérinaire se consacre à offrir des soins exceptionnels à vos compagnons bien-aimés. Notre équipe passionnée de vétérinaires experts utilise les technologies les plus avancées pour garantir la santé et le bien-être de vos animaux. Nous croyons que chaque animal mérite les meilleurs soins, c\'est pourquoi nous nous engageons à fournir un service personnalisé, compatissant et professionnel à chaque visite.',
    
    // Feature Cards
    expertCare: 'Soins d\'Expert',
    expertCareDesc: 'Notre équipe de vétérinaires qualifiés fournit des soins médicaux de la plus haute qualité',
    modernEquipment: 'Équipement Moderne',
    modernEquipmentDesc: 'Technologie de pointe pour des diagnostics précis et des traitements efficaces',
    personalizedCare: 'Soins Personnalisés',
    personalizedCareDesc: 'Chaque animal reçoit un plan de traitement adapté à ses besoins spécifiques',
    happyPets: 'Animaux Heureux',
    happyPetsDesc: 'Notre priorité est le bien-être et le bonheur de vos compagnons bien-aimés',
    
    // Services
    checkups: 'Examens de Routine',
    checkupsDesc: 'Examens de santé complets pour maintenir votre animal en bonne santé',
    vaccinations: 'Vaccinations',
    vaccinationsDesc: 'Programmes de vaccination pour protéger contre les maladies',
    surgery: 'Chirurgie',
    surgeryDesc: 'Interventions chirurgicales avec équipement moderne et expertise',
    emergencyDesc: 'Service d\'urgence disponible 24h/24 pour les cas critiques',
    
    // Appointment Page
    appointmentTitle: 'Prendre Rendez-vous',
    appointmentSubtitle: 'Planifiez une consultation pour votre compagnon',
    petDetails: 'Détails de l\'Animal',
    petName: 'Nom de l\'animal',
    petType: 'Type d\'animal',
    petAge: 'Âge',
    petBreed: 'Race',
    ownerDetails: 'Informations du Propriétaire',
    ownerName: 'Nom complet',
    ownerEmail: 'Email',
    ownerPhone: 'Téléphone',
    appointmentDetails: 'Détails du Rendez-vous',
    appointmentDate: 'Date',
    appointmentTime: 'Heure',
    serviceType: 'Type de service',
    reasonForVisit: 'Motif de la visite',
    additionalNotes: 'Notes supplémentaires',
    submitAppointment: 'Confirmer le Rendez-vous',
    selectServiceType: 'Sélectionnez le type de service',
    selectTime: 'Sélectionnez l\'heure',
    backToHome: 'Retour à l\'accueil',
    
    // Testimonials Section
    clientReviews: 'Avis Clients',
    whatClientsSay: 'Ce que Disent Nos Clients',
    testimonialsSubtitle: 'Découvrez les témoignages de nos clients satisfaits',
    averageRating: 'Note Moyenne',
    reviewsCount: 'Avis',
    recommendRate: 'Taux de Recommandation',
    
    // Client Names and Locations
    clientYoucef: 'Youcef Benali',
    clientFatima: 'Fatima Khelifi',
    clientKarim: 'Karim Mansouri',
    algiers: 'Alger',
    oran: 'Oran',
    constantine: 'Constantine',
    
    // Testimonial Content
    testimonial1: 'Excellent service ! Le Dr. Mehdi a pris un soin extraordinaire de mon chat. L\'équipe est très professionnelle et la clinique est impeccable. Je recommande vivement !',
    testimonial2: 'Une expérience formidable ! Mon chien a reçu les meilleurs soins possibles. Le personnel est très attentionné et les installations sont modernes. Merci beaucoup !',
    testimonial3: 'Service exceptionnel et équipe très compétente. Ma lapine a été traitée avec beaucoup de douceur et de professionnalisme. Je reviendrai certainement !',
    
    // Doctors Section
    meetOurTeam: 'Rencontrez Notre Équipe',
    expertDoctors: 'Docteurs Experts',
    doctorsSubtitle: 'Notre équipe de vétérinaires qualifiés et expérimentés',
    drBezriche: 'Dr. Mehdi Bezriche',
    drBezricheSpecialty: 'Spécialiste en Chirurgie Vétérinaire',
    experience8: '8 ans d\'expérience'
  },
  ar: {
    // Navigation
    home: 'الرئيسية',
    services: 'خدماتنا',
    clients: 'العملاء',
    reviews: 'التقييمات',
    about: 'من نحن',
    doctors: 'أطباؤنا',
    
    // Hero Section
    heroTitle: 'رعاية بيطرية متخصصة',
    heroTitlePart1: 'رعاية بيطرية',
    heroTitlePart2: 'على مستوى عالمي',
    heroSubtitle: 'رفيقك يستحق أفضل رعاية',
    heroDescription: 'نحن نقدم رعاية بيطرية شاملة بالتعاطف والخبرة المهنية. فريقنا المتفاني موجود هنا لضمان صحة ورفاهية حيواناتك الأليفة وتقديم أفضل الخدمات الطبية.',
    bookAppointment: 'احجز موعداً',
    learnMore: 'اعرف المزيد',
    callNow: 'اتصل الآن',
    trustedVet: 'طبيب بيطري موثوق',
    
    // Features
    feature1: 'استشارات متاحة 24/7',
    feature2: 'معدات طبية حديثة',
    feature3: 'فريق من الأطباء البيطريين ذوي الخبرة',
    
    // Card Content
    onlineNow: 'متصل الآن',
    recentCheckup: 'آخر فحص صحي ناجح ✓',
    viewDetails: 'عرض التفاصيل',
    schedule: 'جدولة',
    rating: 'التقييم',
    satisfaction: 'الرضا',
    
    // Contact Info
    emergency: 'طوارئ 24/7',
    phone: 'الهاتف',
    email: 'البريد الإلكتروني',
    
    // Stats
    happyPatients: 'مريض سعيد',
    yearsExperience: 'سنة خبرة',
    treatedAnimalsLabel: 'حيوان تم علاجه',
    specialistsLabel: 'أخصائي',
    
    // Additional sections
    ourServices: 'خدماتنا',
    servicesSubtitle: 'رعاية بيطرية شاملة لجميع احتياجاتكم',
    whyChooseUs: 'لماذا تختارنا',
    testimonials: 'آراء العملاء',
    contact: 'اتصل بنا',
    footer: 'تذييل الصفحة',
    ourStory: 'قصتنا',
    aboutDescription: 'منذ أكثر من 15 عاماً، تكرس عيادتنا البيطرية جهودها لتقديم رعاية استثنائية لرفاقكم الأعزاء. فريقنا المتحمس من الأطباء البيطريين الخبراء يستخدم أحدث التقنيات لضمان صحة ورفاهية حيواناتكم الأليفة. نؤمن بأن كل حيوان يستحق أفضل رعاية، لذلك نلتزم بتقديم خدمة شخصية ومتعاطفة ومهنية في كل زيارة.',
    
    // Feature Cards
    expertCare: 'رعاية متخصصة',
    expertCareDesc: 'فريقنا من الأطباء البيطريين المؤهلين يوفر رعاية طبية عالية الجودة',
    modernEquipment: 'معدات حديثة',
    modernEquipmentDesc: 'تقنيات متطورة للتشخيص الدقيق والعلاجات الفعالة',
    personalizedCare: 'رعاية شخصية',
    personalizedCareDesc: 'كل حيوان يحصل على خطة علاج مخصصة لاحتياجاته الخاصة',
    happyPets: 'حيوانات سعيدة',
    happyPetsDesc: 'أولويتنا هي رفاهية وسعادة رفاقكم الأعزاء',
    
    // Services
    checkups: 'الفحوصات الدورية',
    checkupsDesc: 'فحوصات صحية شاملة للحفاظ على صحة حيوانك الأليف',
    vaccinations: 'التطعيمات',
    vaccinationsDesc: 'برامج تطعيم للحماية من الأمراض',
    surgery: 'الجراحة',
    surgeryDesc: 'عمليات جراحية بمعدات حديثة وخبرة متقدمة',
    emergencyDesc: 'خدمة طوارئ متاحة 24 ساعة للحالات الحرجة',
    
    // Appointment Page
    appointmentTitle: 'حجز موعد',
    appointmentSubtitle: 'احجز استشارة لرفيقك',
    petDetails: 'تفاصيل الحيوان الأليف',
    petName: 'اسم الحيوان',
    petType: 'نوع الحيوان',
    petAge: 'العمر',
    petBreed: 'السلالة',
    ownerDetails: 'معلومات المالك',
    ownerName: 'الاسم الكامل',
    ownerEmail: 'البريد الإلكتروني',
    ownerPhone: 'الهاتف',
    appointmentDetails: 'تفاصيل الموعد',
    appointmentDate: 'التاريخ',
    appointmentTime: 'الوقت',
    serviceType: 'نوع الخدمة',
    reasonForVisit: 'سبب الزيارة',
    additionalNotes: 'ملاحظات إضافية',
    submitAppointment: 'تأكيد الموعد',
    selectServiceType: 'اختر نوع الخدمة',
    selectTime: 'اختر الوقت',
    backToHome: 'العودة للرئيسية',
    
    // Testimonials Section
    clientReviews: 'آراء العملاء',
    whatClientsSay: 'ماذا يقول عملاؤنا',
    testimonialsSubtitle: 'اكتشف شهادات عملائنا الراضين',
    averageRating: 'التقييم المتوسط',
    reviewsCount: 'تقييم',
    recommendRate: 'معدل التوصية',
    
    // Client Names and Locations
    clientYoucef: 'يوسف بن علي',
    clientFatima: 'فاطمة خليفي',
    clientKarim: 'كريم منصوري',
    algiers: 'الجزائر',
    oran: 'وهران',
    constantine: 'قسنطينة',
    
    // Testimonial Content
    testimonial1: 'خدمة ممتازة! الدكتور مهدي اعتنى بقطي بشكل استثنائي. الفريق محترف جداً والعيادة نظيفة جداً. أنصح بشدة!',
    testimonial2: 'تجربة رائعة! كلبي حصل على أفضل رعاية ممكنة. الطاقم متفهم جداً والمرافق حديثة. شكراً جزيلاً!',
    testimonial3: 'خدمة استثنائية وفريق كفؤ جداً. أرنبتي تم علاجها بلطف ومهنية عالية. سأعود بالتأكيد!',
    
    // Doctors Section
    meetOurTeam: 'تعرف على فريقنا',
    expertDoctors: 'أطباء خبراء',
    doctorsSubtitle: 'فريقنا من الأطباء البيطريين المؤهلين وذوي الخبرة',
    drBezriche: 'د. مهدي بزريش',
    drBezricheSpecialty: 'أخصائي الجراحة البيطرية',
    experience8: '8 سنوات خبرة'
  }
};

// Create Language Context
const LanguageContext = createContext();

// Language Provider Component
export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('fr');
  const [forceUpdate, setForceUpdate] = useState(0);

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') || 'fr';
    setLanguage(savedLanguage);
    updateDocumentLanguage(savedLanguage);
  }, []);

  const updateDocumentLanguage = (lang) => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    document.body.className = lang === 'ar' ? 'rtl-lang' : 'ltr-lang';
    document.body.style.direction = lang === 'ar' ? 'rtl' : 'ltr';
  };

  const changeLanguage = (newLanguage) => {
    console.log('Changing language to:', newLanguage);
    setLanguage(newLanguage);
    localStorage.setItem('language', newLanguage);
    updateDocumentLanguage(newLanguage);
    
    // Force all components to re-render
    setForceUpdate(prev => prev + 1);
  };

  const t = (key) => {
    const translation = translations[language]?.[key] || key;
    return translation;
  };

  const value = {
    language,
    changeLanguage,
    t,
    forceUpdate // This will trigger re-renders when changed
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

// Custom hook to use language context
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
