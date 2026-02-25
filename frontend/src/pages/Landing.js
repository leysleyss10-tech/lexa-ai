import { useState, useEffect } from 'react';
import { Home, FileCheck, Shield, Building2, Briefcase, FileText, Scale, ArrowRight, CheckCircle2, Globe, Zap, Lock, AlertTriangle, Download, X, Smartphone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

export default function Landing() {
  const { t, language, toggleLanguage } = useLanguage();
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showInstallBanner, setShowInstallBanner] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [showIOSInstructions, setShowIOSInstructions] = useState(false);

  useEffect(() => {
    // Check if iOS
    const iOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
    setIsIOS(iOS);

    // Check if already installed
    const isInstalled = window.matchMedia('(display-mode: standalone)').matches;
    
    if (!isInstalled && !iOS) {
      // Show banner after 2 seconds on non-iOS
      setTimeout(() => setShowInstallBanner(true), 2000);
    }

    // Listen for PWA install prompt
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowInstallBanner(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (isIOS) {
      setShowIOSInstructions(true);
      return;
    }

    if (!deferredPrompt) {
      return;
    }

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      setShowInstallBanner(false);
    }
    
    setDeferredPrompt(null);
  };

  const handleLogin = () => {
    const redirectUrl = window.location.origin + '/dashboard';
    window.location.href = `https://auth.emergentagent.com/?redirect=${encodeURIComponent(redirectUrl)}`;
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      {/* PWA Install Banner */}
      {showInstallBanner && !showIOSInstructions && (
        <div className="fixed top-20 right-6 z-50 glass-card-heavy border-2 border-primary/50 rounded-lg p-4 max-w-sm shadow-glow animate-in slide-in-from-right">
          <button
            onClick={() => setShowInstallBanner(false)}
            className="absolute top-2 right-2 text-slate-400 hover:text-slate-200"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="flex items-start space-x-3">
            <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
              <Smartphone className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-sm mb-1">{t('installApp')}</h4>
              <p className="text-xs text-slate-400 mb-3">{t('installInstructions')}</p>
              <Button
                onClick={handleInstallClick}
                size="sm"
                className="w-full bg-primary hover:bg-primary-hover text-slate-950 font-bold"
              >
                <Download className="w-4 h-4 mr-2" />
                {isIOS ? t('addToHomeScreen') : t('installApp')}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* iOS Install Instructions Modal */}
      {showIOSInstructions && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80">
          <div className="glass-card-heavy rounded-lg p-6 max-w-md border-2 border-primary/50">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-bold">{language === 'en' ? 'Install on iOS' : 'iOS\'ta Yükle'}</h3>
              <button onClick={() => setShowIOSInstructions(false)} className="text-slate-400 hover:text-slate-200">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-4 text-sm text-slate-300">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 text-primary font-bold text-xs">1</div>
                <p>{language === 'en' ? 'Tap the Share button in Safari' : 'Safari\'de Paylaş düğmesine dokunun'} (⬆️)</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 text-primary font-bold text-xs">2</div>
                <p>{language === 'en' ? 'Scroll and tap "Add to Home Screen"' : '"Ana Ekrana Ekle" seçeneğine dokunun'}</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 text-primary font-bold text-xs">3</div>
                <p>{language === 'en' ? 'Tap "Add" to install' : 'Yüklemek için "Ekle" düğmesine dokunun'}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 glass-card border-b border-slate-800/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Shield className="w-8 h-8 text-primary" />
            <div>
              <span className="text-xl font-serif font-bold block">ContractGuard AI</span>
              <span className="text-xs text-slate-400">{language === 'en' ? 'Professional Legal Analysis Platform' : 'Profesyonel Hukuki Analiz Platformu'}</span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              onClick={handleInstallClick}
              className="hidden md:flex hover:bg-slate-800 text-slate-300 border border-slate-700"
            >
              <Download className="w-4 h-4 mr-2" />
              {t('installApp')}
            </Button>
            <Button
              variant="ghost"
              onClick={toggleLanguage}
              data-testid="language-toggle"
              className="hover:bg-slate-800 text-slate-300"
            >
              <Globe className="w-4 h-4 mr-2" />
              {language === 'en' ? 'TR' : 'EN'}
            </Button>
            <Button 
              onClick={handleLogin}
              data-testid="nav-login-button"
              className="bg-primary hover:bg-primary-hover text-slate-950 font-bold rounded-md shadow-glow"
            >
              {t('signIn')}
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5"></div>
          <div className="hero-glow absolute inset-0"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <div className="inline-block mb-6">
            <span className="px-4 py-2 bg-primary/10 border border-primary/30 rounded-full text-sm font-medium text-primary">
              {language === 'en' ? '🚀 AI-Powered Legal Intelligence' : '🚀 Yapay Zeka Destekli Hukuki Zeka'}
            </span>
          </div>
          
          <h1 
            data-testid="hero-heading"
            className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold leading-tight tracking-tight mb-6"
          >
            {language === 'en' ? 'Professional Legal Document Analysis' : 'Profesyonel Hukuki Belge Analizi'}
            <span className="gradient-text block mt-2">{language === 'en' ? 'For Real Estate & Law Firms' : 'Gayrimenkul ve Hukuk Büroları İçin'}</span>
          </h1>
          
          <p className="text-base sm:text-lg text-slate-400 max-w-3xl mx-auto mb-8">
            {language === 'en' 
              ? 'Enterprise-grade AI analysis for property contracts, commercial agreements, and all legal documents. Trusted by professionals.'
              : 'Gayrimenkul sözleşmeleri, ticari anlaşmalar ve tüm hukuki belgeler için kurumsal düzeyde yapay zeka analizi. Profesyonellerin güvendiği platform.'}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={handleLogin}
              size="lg"
              className="bg-primary hover:bg-primary-hover text-slate-950 font-bold text-lg px-8 py-6 rounded-md shadow-glow"
            >
              {language === 'en' ? 'Start Free Trial' : 'Ücretsiz Denemeye Başla'}
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              onClick={handleInstallClick}
              size="lg"
              variant="outline"
              className="border-slate-700 hover:bg-slate-800 text-slate-200 font-medium px-8 py-6 rounded-md"
            >
              <Download className="mr-2 w-5 h-5" />
              {t('installApp')}
            </Button>
          </div>
        </div>
      </section>

      {/* Two Module Cards - Premium Design */}
      <section className="py-20 bg-gradient-to-b from-slate-900/30 to-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold mb-3">{language === 'en' ? 'Specialized Analysis Modules' : 'Özel Analiz Modülleri'}</h2>
            <p className="text-slate-400">{language === 'en' ? 'Choose your domain of expertise' : 'Uzmanlık alanınızı seçin'}</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Real Estate Module */}
            <div 
              data-testid="module-real-estate"
              className="group relative glass-card-heavy rounded-xl p-8 border-2 border-primary/30 hover:border-primary transition-all cursor-pointer overflow-hidden"
              onClick={handleLogin}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-all"></div>
              
              <div className="relative z-10">
                <div className="w-16 h-16 bg-primary/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg">
                  <Building2 className="w-8 h-8 text-primary" />
                </div>
                
                <h3 className="text-2xl font-serif font-bold mb-3">
                  {language === 'en' ? 'Real Estate Analysis' : 'Gayrimenkul Analizi'}
                </h3>
                
                <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                  {language === 'en'
                    ? 'Specialized AI analysis for property contracts, lease agreements, and landlord-tenant documents with financial risk assessment.'
                    : 'Gayrimenkul sözleşmeleri, kira anlaşmaları ve ev sahibi-kiracı belgeleri için mali risk değerlendirmeli özel yapay zeka analizi.'}
                </p>
                
                <ul className="space-y-3 mb-6">
                  {[
                    language === 'en' ? 'Landlord & Tenant Risk Assessment' : 'Ev Sahibi & Kiracı Risk Değerlendirmesi',
                    language === 'en' ? 'Property Disclosure Compliance' : 'Mülk Açıklama Uyumluluğu',
                    language === 'en' ? 'Financial Terms Analysis' : 'Mali Şartlar Analizi'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start text-sm">
                      <CheckCircle2 className="w-5 h-5 text-success mt-0.5 mr-3 flex-shrink-0" />
                      <span className="text-slate-300">{item}</span>
                    </li>
                  ))}
                </ul>
                
                <Button
                  className="w-full bg-primary hover:bg-primary-hover text-slate-950 font-bold group-hover:shadow-glow transition-all"
                >
                  {language === 'en' ? 'Analyze Property Document' : 'Gayrimenkul Belgesi Analiz Et'}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* General Legal Module */}
            <div 
              data-testid="module-legal"
              className="group relative glass-card-heavy rounded-xl p-8 border-2 border-accent/30 hover:border-accent transition-all cursor-pointer overflow-hidden"
              onClick={handleLogin}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl group-hover:bg-accent/10 transition-all"></div>
              
              <div className="relative z-10">
                <div className="w-16 h-16 bg-accent/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg">
                  <Scale className="w-8 h-8 text-accent" />
                </div>
                
                <h3 className="text-2xl font-serif font-bold mb-3">
                  {language === 'en' ? 'General Legal Analysis' : 'Genel Hukuki Analiz'}
                </h3>
                
                <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                  {language === 'en'
                    ? 'Comprehensive analysis for all legal documents including commercial contracts, employment agreements, NDAs, and litigation files.'
                    : 'Ticari sözleşmeler, istihdam anlaşmaları, gizlilik sözleşmeleri ve dava dosyaları dahil tüm hukuki belgeler için kapsamlı analiz.'}
                </p>
                
                <ul className="space-y-3 mb-6">
                  {[
                    language === 'en' ? 'Commercial & Business Contracts' : 'Ticari & İş Sözleşmeleri',
                    language === 'en' ? 'Employment Agreements' : 'İstihdam Anlaşmaları',
                    language === 'en' ? 'NDAs & Litigation Documents' : 'Gizlilik & Dava Belgeleri'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start text-sm">
                      <CheckCircle2 className="w-5 h-5 text-success mt-0.5 mr-3 flex-shrink-0" />
                      <span className="text-slate-300">{item}</span>
                    </li>
                  ))}
                </ul>
                
                <Button
                  className="w-full bg-accent hover:bg-accent-hover text-white font-bold group-hover:shadow-lg transition-all"
                >
                  {language === 'en' ? 'Analyze Legal Document' : 'Hukuki Belge Analiz Et'}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comprehensive Pricing Section */}
      <section className="py-24 bg-slate-950" id="pricing">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4">
              {language === 'en' ? 'Professional Pricing Plans' : 'Profesyonel Fiyatlandırma Planları'}
            </h2>
            <p className="text-slate-400 text-lg">
              {language === 'en' ? 'Choose the plan that fits your professional needs' : 'İhtiyaçlarınıza uygun planı seçin'}
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {/* Free Plan */}
            <div data-testid="pricing-free" className="glass-card rounded-xl p-6 border border-slate-800 hover:border-slate-700 transition-all">
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold mb-2">{t('freePlan')}</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold">₺0</span>
                  <span className="text-slate-400 text-sm">{t('perMonth')}</span>
                </div>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start text-sm">
                  <CheckCircle2 className="w-5 h-5 text-success mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-slate-300">{t('limitedAnalysis')}</span>
                </li>
                <li className="flex items-start text-sm">
                  <CheckCircle2 className="w-5 h-5 text-slate-600 mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-slate-500">{language === 'en' ? 'Basic features only' : 'Sadece temel özellikler'}</span>
                </li>
              </ul>
              <Button
                onClick={handleLogin}
                variant="outline"
                className="w-full border-slate-700 hover:bg-slate-800 text-slate-200"
              >
                {language === 'en' ? 'Start Free' : 'Ücretsiz Başla'}
              </Button>
            </div>

            {/* Individual Realtor */}
            <div data-testid="pricing-realtor" className="glass-card-heavy rounded-xl p-6 border-2 border-primary/50 hover:border-primary transition-all relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-primary text-slate-950 px-3 py-1 rounded-full text-xs font-bold">{language === 'en' ? 'REALTORS' : 'EMLAKÇILAR'}</span>
              </div>
              <div className="text-center mb-6 mt-2">
                <h3 className="text-xl font-bold mb-2">{t('realtorPlan')}</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold">₺1.500</span>
                  <span className="text-slate-400 text-sm">{t('perMonth')}</span>
                </div>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start text-sm">
                  <CheckCircle2 className="w-5 h-5 text-success mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-slate-300">{t('propertyAnalyses')}</span>
                </li>
                <li className="flex items-start text-sm">
                  <CheckCircle2 className="w-5 h-5 text-success mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-slate-300">{language === 'en' ? 'Real estate focus' : 'Gayrimenkul odaklı'}</span>
                </li>
                <li className="flex items-start text-sm">
                  <CheckCircle2 className="w-5 h-5 text-success mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-slate-300">{language === 'en' ? 'Risk reports' : 'Risk raporları'}</span>
                </li>
              </ul>
              <Button
                onClick={handleLogin}
                className="w-full bg-primary hover:bg-primary-hover text-slate-950 font-bold"
              >
                {t('choosePlan')}
              </Button>
            </div>

            {/* Professional Lawyer */}
            <div data-testid="pricing-lawyer" className="glass-card-heavy rounded-xl p-6 border-2 border-accent/50 hover:border-accent transition-all relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-accent text-slate-950 px-3 py-1 rounded-full text-xs font-bold">{language === 'en' ? 'POPULAR' : 'POPÜLER'}</span>
              </div>
              <div className="text-center mb-6 mt-2">
                <h3 className="text-xl font-bold mb-2">{t('lawyerPlan')}</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold">₺5.000</span>
                  <span className="text-slate-400 text-sm">{t('perMonth')}</span>
                </div>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start text-sm">
                  <CheckCircle2 className="w-5 h-5 text-success mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-slate-300">{t('unlimitedAnalysis')}</span>
                </li>
                <li className="flex items-start text-sm">
                  <CheckCircle2 className="w-5 h-5 text-success mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-slate-300">{t('petitionReview')}</span>
                </li>
                <li className="flex items-start text-sm">
                  <CheckCircle2 className="w-5 h-5 text-success mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-slate-300">{t('prioritySupport')}</span>
                </li>
                <li className="flex items-start text-sm">
                  <CheckCircle2 className="w-5 h-5 text-success mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-slate-300">{t('apiAccess')}</span>
                </li>
              </ul>
              <Button
                onClick={handleLogin}
                className="w-full bg-accent hover:bg-accent-hover text-white font-bold"
              >
                {t('choosePlan')}
              </Button>
            </div>

            {/* Enterprise */}
            <div data-testid="pricing-enterprise" className="glass-card rounded-xl p-6 border border-slate-700 hover:border-slate-600 transition-all">
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold mb-2">{t('enterprisePlan')}</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold">₺15.000</span>
                  <span className="text-slate-400 text-sm">{t('perMonth')}</span>
                </div>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start text-sm">
                  <CheckCircle2 className="w-5 h-5 text-success mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-slate-300">{language === 'en' ? 'Everything in Lawyer' : 'Avukat Planındaki Her Şey'}</span>
                </li>
                <li className="flex items-start text-sm">
                  <CheckCircle2 className="w-5 h-5 text-success mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-slate-300">{t('multiUser')}</span>
                </li>
                <li className="flex items-start text-sm">
                  <CheckCircle2 className="w-5 h-5 text-success mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-slate-300">{language === 'en' ? 'Dedicated support' : 'Özel destek'}</span>
                </li>
                <li className="flex items-start text-sm">
                  <CheckCircle2 className="w-5 h-5 text-success mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-slate-300">{language === 'en' ? 'Custom integrations' : 'Özel entegrasyonlar'}</span>
                </li>
              </ul>
              <Button
                onClick={handleLogin}
                variant="outline"
                className="w-full border-slate-600 hover:bg-slate-800 text-slate-200"
              >
                {t('contactSales')}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features - Premium */}
      <section className="py-24 bg-gradient-to-b from-slate-900/30 to-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-4">
              {language === 'en' ? 'Why Legal Professionals Trust Us' : 'Hukuk Profesyonelleri Neden Bize Güvenir'}
            </h2>
            <p className="text-slate-400 text-base">
              {language === 'en' ? 'Enterprise-grade security and accuracy' : 'Kurumsal düzeyde güvenlik ve doğruluk'}
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: language === 'en' ? 'Lightning Fast Analysis' : 'Yıldırım Hızında Analiz', desc: language === 'en' ? 'GPT-5.2 processes documents in seconds' : 'GPT-5.2 belgeleri saniyeler içinde işler' },
              { icon: AlertTriangle, title: language === 'en' ? 'Advanced Risk Detection' : 'Gelişmiş Risk Tespiti', desc: language === 'en' ? 'Identify hidden legal risks automatically' : 'Gizli hukuki riskleri otomatik tespit edin' },
              { icon: Lock, title: language === 'en' ? 'Bank-Level Security' : 'Banka Düzeyinde Güvenlik', desc: language === 'en' ? 'End-to-end encryption for all documents' : 'Tüm belgeler için uçtan uca şifreleme' }
            ].map((feature, idx) => (
              <div key={idx} className="glass-card rounded-xl p-8 text-center hover:border-slate-700 transition-all">
                <div className="w-14 h-14 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-bold mb-2 text-lg">{feature.title}</h3>
                <p className="text-sm text-slate-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-slate-950">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-6">
            {language === 'en' ? 'Ready to Transform Your Legal Workflow?' : 'Hukuki İş Akışınızı Dönüştürmeye Hazır Mısınız?'}
          </h2>
          <p className="text-slate-400 text-base mb-8 max-w-2xl mx-auto">
            {language === 'en' 
              ? 'Join thousands of legal professionals and real estate experts using AI-powered analysis.'
              : 'Yapay zeka destekli analiz kullanan binlerce hukuk profesyoneline ve gayrimenkul uzmanına katılın.'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={handleLogin}
              size="lg"
              className="bg-primary hover:bg-primary-hover text-slate-950 font-bold text-lg px-10 py-6 rounded-md shadow-glow"
            >
              {language === 'en' ? 'Start Free Trial' : 'Ücretsiz Deneme Başlat'}
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Premium Footer */}
      <footer className="border-t border-slate-800/50 py-16 bg-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <Shield className="w-7 h-7 text-primary" />
                <span className="text-xl font-serif font-bold">ContractGuard AI</span>
              </div>
              <p className="text-sm text-slate-400 mb-4 max-w-md">
                {language === 'en' 
                  ? 'Professional legal document analysis platform trusted by real estate professionals and law firms across Turkey.' 
                  : 'Türkiye genelindeki gayrimenkul profesyonelleri ve hukuk bürolarının güvendiği profesyonel hukuki belge analiz platformu.'}
              </p>
              <div className="flex items-center space-x-4">
                <span className="text-xs text-slate-500">© 2026 ContractGuard AI</span>
              </div>
            </div>
            
            {/* Links */}
            <div>
              <h4 className="font-bold mb-4 text-slate-200">{language === 'en' ? 'Solutions' : 'Çözümler'}</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><button onClick={handleLogin} className="hover:text-primary transition-colors">{language === 'en' ? 'Real Estate Analysis' : 'Gayrimenkul Analizi'}</button></li>
                <li><button onClick={handleLogin} className="hover:text-primary transition-colors">{language === 'en' ? 'Legal Document Analysis' : 'Hukuki Belge Analizi'}</button></li>
                <li><button onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-primary transition-colors">{language === 'en' ? 'Pricing' : 'Fiyatlandırma'}</button></li>
              </ul>
            </div>
            
            {/* Founder */}
            <div>
              <h4 className="font-bold mb-4 text-slate-200">{language === 'en' ? 'Founder' : 'Kurucu'}</h4>
              <div className="text-sm">
                <p className="text-slate-200 font-medium text-lg mb-1">Leys Karabaş</p>
                <p className="text-slate-400">{language === 'en' ? 'Founder & CEO' : 'Kurucu & CEO'}</p>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-800/50 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-slate-500">
              {language === 'en' ? 'All rights reserved.' : 'Tüm hakları saklıdır.'}
            </p>
            <p className="text-sm text-slate-500 flex items-center">
              {language === 'en' ? 'Built with' : 'İle oluşturuldu'} <span className="text-red-500 mx-1">❤</span> {language === 'en' ? 'by Leys Karabaş' : 'Leys Karabaş tarafından'}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
