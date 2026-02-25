import React, { createContext, useContext, useState, useEffect } from 'react';

const translations = {
  en: {
    // Navigation
    signIn: 'Sign In',
    signOut: 'Sign Out',
    dashboard: 'Dashboard',
    subscription: 'Subscription',
    settings: 'Settings',
    
    // Landing Page
    appName: 'ContractGuard AI',
    heroTitle: 'Protect Your Real Estate Interests',
    heroSubtitle: 'with AI-Powered Legal Analysis',
    heroDescription: 'Upload property contracts and instantly identify risks, missing clauses, and financial obligations. Stay protected in every lease agreement.',
    getStarted: 'Get Started',
    viewDemo: 'View Demo',
    whyChoose: 'Why Choose ContractGuard AI?',
    simplePricing: 'Simple, Transparent Pricing',
    readyToProtect: 'Ready to Protect Your Investments?',
    
    // Features
    aiAnalysis: 'AI-Powered Analysis',
    aiAnalysisDesc: 'Advanced GPT-5.2 model analyzes rental agreements, identifying risks for landlords and tenants.',
    realtimeAlerts: 'Real-Time Alerts',
    realtimeAlertsDesc: 'Get instant notifications when new property regulations affect your contracts.',
    bankSecurity: 'Bank-Grade Security',
    bankSecurityDesc: 'Your documents are encrypted end-to-end. We never share your data.',
    detailedReports: 'Detailed Reports',
    detailedReportsDesc: 'Comprehensive analysis of risks, missing clauses, and financial obligations.',
    riskDetection: 'Risk Detection',
    riskDetectionDesc: 'Identify risks for both landlords and tenants before signing.',
    multiJurisdiction: 'Multi-Jurisdiction',
    multiJurisdictionDesc: 'Coverage for property laws across multiple regions and countries.',
    
    // Dashboard
    uploadContract: 'Upload Property Contract',
    uploadDescription: 'Upload a PDF lease agreement or property contract for AI analysis',
    selectFile: 'Select PDF File',
    dragDrop: 'Drag & drop your PDF here, or click to select',
    uploading: 'Uploading...',
    recentContracts: 'Recent Contracts',
    noContracts: 'No contracts uploaded yet',
    
    // Analysis
    contractAnalysis: 'Contract Analysis',
    startAnalysis: 'Start AI Analysis',
    analyzing: 'Analyzing...',
    complianceScore: 'Safety Score',
    goodCompliance: 'Low Risk',
    needsAttention: 'Medium Risk',
    highRisk: 'High Risk',
    riskFactors: 'Risk Factors',
    missingClauses: 'Missing Mandatory Clauses',
    financialObligations: 'Financial Obligations',
    recommendations: 'Recommendations',
    landlord: 'Landlord',
    tenant: 'Tenant',
    rentAmount: 'Rent Amount',
    securityDeposit: 'Security Deposit',
    otherFees: 'Other Fees',
    paymentSchedule: 'Payment Schedule',
    
    // Subscription
    currentPlan: 'Current Plan',
    freePlan: 'Free Plan',
    realtorPlan: 'Individual Realtor',
    lawyerPlan: 'Professional Lawyer',
    enterprisePlan: 'Enterprise / Law Firm',
    premiumPlan: 'Premium',
    upgradeNow: 'Upgrade Now',
    upgradeToPremium: 'Upgrade to Premium',
    perMonth: '/month',
    choosePlan: 'Choose Plan',
    contactSales: 'Contact Sales',
    limitedAnalysis: '1 limited contract analysis',
    propertyAnalyses: '10 property contract analyses',
    unlimitedAnalysis: 'Unlimited legal document analysis',
    petitionReview: 'Petition review & risk reports',
    multiUser: 'Multi-user access for teams',
    prioritySupport: 'Priority support',
    apiAccess: 'API access',
    installApp: 'Install App',
    addToHomeScreen: 'Add to Home Screen',
    installInstructions: 'Install ContractGuard AI on your device for quick access',
    
    // Settings
    profile: 'Profile',
    notificationPreferences: 'Notification Preferences',
    emailNotifications: 'Email Notifications',
    emailDesc: 'Receive compliance alerts and updates via email',
    pushNotifications: 'Push Notifications',
    pushDesc: 'Get instant browser notifications for new regulations',
    enablePush: 'Enable Push Notifications',
    saveSettings: 'Save Settings',
    saving: 'Saving...',
    
    // Common
    back: 'Back',
    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
    cancel: 'Cancel',
    confirm: 'Confirm',
  },
  tr: {
    // Navigation
    signIn: 'Giriş Yap',
    signOut: 'Çıkış Yap',
    dashboard: 'Panel',
    subscription: 'Abonelik',
    settings: 'Ayarlar',
    
    // Landing Page
    appName: 'ContractGuard AI',
    heroTitle: 'Gayrimenkul Çıkarlarınızı Koruyun',
    heroSubtitle: 'Yapay Zeka Destekli Hukuki Analiz ile',
    heroDescription: 'Emlak sözleşmelerini yükleyin ve riskleri, eksik maddeleri ve mali yükümlülükleri anında tespit edin. Her kira sözleşmesinde korunun.',
    getStarted: 'Başlayın',
    viewDemo: 'Demo İzle',
    whyChoose: 'Neden ContractGuard AI?',
    simplePricing: 'Basit, Şeffaf Fiyatlandırma',
    readyToProtect: 'Yatırımlarınızı Korumaya Hazır mısınız?',
    
    // Features
    aiAnalysis: 'Yapay Zeka Analizi',
    aiAnalysisDesc: 'Gelişmiş GPT-5.2 modeli kira sözleşmelerini analiz eder, ev sahibi ve kiracı risklerini belirler.',
    realtimeAlerts: 'Anlık Bildirimler',
    realtimeAlertsDesc: 'Yeni emlak düzenlemeleri sözleşmelerinizi etkilediğinde anında bildirim alın.',
    bankSecurity: 'Banka Düzeyinde Güvenlik',
    bankSecurityDesc: 'Belgeleriniz uçtan uca şifrelenir. Verilerinizi asla paylaşmayız.',
    detailedReports: 'Detaylı Raporlar',
    detailedReportsDesc: 'Riskler, eksik maddeler ve mali yükümlülüklerin kapsamlı analizi.',
    riskDetection: 'Risk Tespiti',
    riskDetectionDesc: 'İmzalamadan önce ev sahibi ve kiracı için riskleri belirleyin.',
    multiJurisdiction: 'Çoklu Yetki Alanı',
    multiJurisdictionDesc: 'Birden fazla bölge ve ülkedeki emlak yasaları kapsamı.',
    
    // Dashboard
    uploadContract: 'Emlak Sözleşmesi Yükle',
    uploadDescription: 'Yapay zeka analizi için PDF kira sözleşmesi veya emlak sözleşmesi yükleyin',
    selectFile: 'PDF Dosyası Seç',
    dragDrop: 'PDF\'nizi buraya sürükleyip bırakın veya seçmek için tıklayın',
    uploading: 'Yükleniyor...',
    recentContracts: 'Son Sözleşmeler',
    noContracts: 'Henüz sözleşme yüklenmedi',
    
    // Analysis
    contractAnalysis: 'Sözleşme Analizi',
    startAnalysis: 'Yapay Zeka Analizini Başlat',
    analyzing: 'Analiz ediliyor...',
    complianceScore: 'Güvenlik Skoru',
    goodCompliance: 'Düşük Risk',
    needsAttention: 'Orta Risk',
    highRisk: 'Yüksek Risk',
    riskFactors: 'Risk Faktörleri',
    missingClauses: 'Eksik Zorunlu Maddeler',
    financialObligations: 'Mali Yükümlülükler',
    recommendations: 'Öneriler',
    landlord: 'Ev Sahibi',
    tenant: 'Kiracı',
    rentAmount: 'Kira Tutarı',
    securityDeposit: 'Güvenlik Depozitosu',
    otherFees: 'Diğer Ücretler',
    paymentSchedule: 'Ödeme Takvimi',
    
    // Subscription
    currentPlan: 'Mevcut Plan',
    freePlan: 'Ücretsiz Plan',
    realtorPlan: 'Bireysel Emlakçı',
    lawyerPlan: 'Profesyonel Avukat',
    enterprisePlan: 'Kurumsal / Hukuk Bürosu',
    premiumPlan: 'Premium',
    upgradeNow: 'Şimdi Yükselt',
    upgradeToPremium: 'Premium\'a Yükselt',
    perMonth: '/ay',
    choosePlan: 'Planı Seç',
    contactSales: 'Satış Ekibi İle İletişime Geç',
    limitedAnalysis: '1 sınırlı sözleşme analizi',
    propertyAnalyses: '10 gayrimenkul sözleşme analizi',
    unlimitedAnalysis: 'Sınırsız hukuki belge analizi',
    petitionReview: 'Dilekçe incelemesi & risk raporları',
    multiUser: 'Ekipler için çoklu kullanıcı erişimi',
    prioritySupport: 'Öncelikli destek',
    apiAccess: 'API erişimi',
    installApp: 'Uygulamayı Yükle',
    addToHomeScreen: 'Ana Ekrana Ekle',
    installInstructions: 'Hızlı erişim için ContractGuard AI\'ı cihazınıza yükleyin',
    
    // Settings
    profile: 'Profil',
    notificationPreferences: 'Bildirim Tercihleri',
    emailNotifications: 'E-posta Bildirimleri',
    emailDesc: 'Uyumluluk uyarılarını ve güncellemeleri e-posta ile alın',
    pushNotifications: 'Anlık Bildirimler',
    pushDesc: 'Yeni düzenlemeler için anında tarayıcı bildirimleri alın',
    enablePush: 'Anlık Bildirimleri Etkinleştir',
    saveSettings: 'Ayarları Kaydet',
    saving: 'Kaydediliyor...',
    
    // Common
    back: 'Geri',
    loading: 'Yükleniyor...',
    error: 'Hata',
    success: 'Başarılı',
    cancel: 'İptal',
    confirm: 'Onayla',
  }
};

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('language');
    return saved || 'en';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const t = (key) => {
    return translations[language][key] || key;
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'tr' : 'en');
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
