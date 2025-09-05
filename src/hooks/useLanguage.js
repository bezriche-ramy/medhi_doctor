import { useState, useEffect } from 'react';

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
    
    // Additional sections
    ourServices: 'Nos Services',
    servicesSubtitle: 'Des soins vétérinaires complets pour tous vos besoins',
    whyChooseUs: 'Pourquoi Nous Choisir',
    testimonials: 'Témoignages',
    contact: 'Contact',
    footer: 'Pied de page',
    
    // Services
    checkups: 'Examens de Routine',
    checkupsDesc: 'Examens de santé complets pour maintenir votre animal en bonne santé',
    vaccinations: 'Vaccinations',
    vaccinationsDesc: 'Programmes de vaccination pour protéger contre les maladies',
    surgery: 'Chirurgie',
    surgeryDesc: 'Interventions chirurgicales avec équipement moderne et expertise',
    emergencyDesc: 'Service d\'urgence disponible 24h/24 pour les cas critiques'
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
    
    // Additional sections
    ourServices: 'خدماتنا',
    servicesSubtitle: 'رعاية بيطرية شاملة لجميع احتياجاتكم',
    whyChooseUs: 'لماذا تختارنا',
    testimonials: 'آراء العملاء',
    contact: 'اتصل بنا',
    footer: 'تذييل الصفحة',
    
    // Services
    checkups: 'الفحوصات الدورية',
    checkupsDesc: 'فحوصات صحية شاملة للحفاظ على صحة حيوانك الأليف',
    vaccinations: 'التطعيمات',
    vaccinationsDesc: 'برامج تطعيم للحماية من الأمراض',
    surgery: 'الجراحة',
    surgeryDesc: 'عمليات جراحية بمعدات حديثة وخبرة متقدمة',
    emergencyDesc: 'خدمة طوارئ متاحة 24 ساعة للحالات الحرجة'
  }
};

export const useLanguage = () => {
  const [language, setLanguage] = useState('fr');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') || 'fr';
    setLanguage(savedLanguage);
    
    // Set document direction based on language
    document.documentElement.dir = savedLanguage === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = savedLanguage;
    
    // Add a class to body for better CSS targeting
    document.body.className = savedLanguage === 'ar' ? 'rtl-lang' : 'ltr-lang';
  }, []);

  const changeLanguage = (newLanguage) => {
    console.log('Changing language to:', newLanguage);
    setLanguage(newLanguage);
    localStorage.setItem('language', newLanguage);
    document.documentElement.dir = newLanguage === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = newLanguage;
    
    // Add a class to body for better CSS targeting
    document.body.className = newLanguage === 'ar' ? 'rtl-lang' : 'ltr-lang';
    
    // Force a re-render by updating a style property
    document.body.style.direction = newLanguage === 'ar' ? 'rtl' : 'ltr';
    
    console.log('Language changed. Current translations:', translations[newLanguage]);
  };

  const t = (key) => {
    const translation = translations[language][key] || key;
    console.log(`Translating ${key} to ${language}:`, translation);
    return translation;
  };

  return { language, changeLanguage, t };
};
