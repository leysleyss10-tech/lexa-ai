import { useState } from 'react';
import { Shield, FileCheck, Bell, TrendingUp, Lock, Zap, ArrowRight, CheckCircle2, Home, AlertTriangle, DollarSign, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

export default function Landing() {
  const { t, language, toggleLanguage } = useLanguage();

  const handleLogin = () => {
    // REMINDER: DO NOT HARDCODE THE URL, OR ADD ANY FALLBACKS OR REDIRECT URLS, THIS BREAKS THE AUTH
    const redirectUrl = window.location.origin + '/dashboard';
    window.location.href = `https://auth.emergentagent.com/?redirect=${encodeURIComponent(redirectUrl)}`;
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass-card border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Home className="w-8 h-8 text-primary" />
            <span className="text-xl font-serif font-bold">{t('appName')}</span>
          </div>
          <div className="flex items-center space-x-4">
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
      <section className="relative pt-32 pb-24 overflow-hidden">
        <div className="hero-glow absolute inset-0 pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text */}
            <div className="space-y-8">
              <h1 
                data-testid="hero-heading"
                className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold leading-tight tracking-tight"
              >
                {t('heroTitle')}
                <span className="gradient-text block mt-2">{t('heroSubtitle')}</span>
              </h1>
              
              <p className="text-base sm:text-lg text-slate-400 max-w-xl">
                {t('heroDescription')}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={handleLogin}
                  data-testid="hero-cta-button"
                  className="bg-accent hover:bg-accent-hover text-white font-serif text-lg px-8 py-6 rounded-sm"
                >
                  {t('getStarted')}
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button
                  variant="outline"
                  className="border-slate-700 hover:bg-slate-800 text-slate-200 font-medium px-8 py-6 rounded-md"
                >
                  {t('viewDemo')}
                </Button>
              </div>
              
              {/* Trust Indicators */}
              <div className="flex items-center space-x-6 pt-8 border-t border-slate-800">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-success" />
                  <span className="text-sm text-slate-400">GDPR</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-success" />
                  <span className="text-sm text-slate-400">SOC 2</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-success" />
                  <span className="text-sm text-slate-400">{t('bankSecurity')}</span>
                </div>
              </div>
            </div>
            
            {/* Right: Image */}
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full"></div>
              <img 
                src="https://images.unsplash.com/photo-1645570990200-2701a49d45ca?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzB8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGxlZ2FsJTIwZG9jdW1lbnQlMjBzZWN1cml0eSUyMHRlY2hub2xvZ3l8ZW58MHx8fHwxNzcyMDA1OTI2fDA&ixlib=rb-4.1.0&q=85"
                alt="Legal Authority"
                className="relative rounded-lg shadow-card w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-4">{t('whyChoose')}</h2>
            <p className="text-slate-400 text-base">{language === 'en' ? 'Specialized for Real Estate Contracts' : 'Gayrimenkul Sözleşmelerine Özel'}</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 - AI Analysis */}
            <div data-testid="feature-ai-analysis" className="glass-card rounded-lg p-8 hover:border-slate-600 transition-colors">
              <div className="w-12 h-12 bg-primary/20 rounded-md flex items-center justify-center mb-6">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3 font-serif">{t('aiAnalysis')}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {t('aiAnalysisDesc')}
              </p>
            </div>
            
            {/* Feature 2 - Risk Detection */}
            <div data-testid="feature-risk-detection" className="glass-card rounded-lg p-8 hover:border-slate-600 transition-colors">
              <div className="w-12 h-12 bg-danger/20 rounded-md flex items-center justify-center mb-6">
                <AlertTriangle className="w-6 h-6 text-danger" />
              </div>
              <h3 className="text-xl font-bold mb-3 font-serif">{t('riskDetection')}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {t('riskDetectionDesc')}
              </p>
            </div>
            
            {/* Feature 3 - Financial Analysis */}
            <div data-testid="feature-financial" className="glass-card rounded-lg p-8 hover:border-slate-600 transition-colors">
              <div className="w-12 h-12 bg-accent/20 rounded-md flex items-center justify-center mb-6">
                <DollarSign className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-3 font-serif">{t('financialObligations')}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {language === 'en' ? 'Extract and summarize all financial terms, deposits, and payment schedules.' : 'Tüm mali şartları, depozitoları ve ödeme takvimlerini çıkarın ve özetleyin.'}
              </p>
            </div>
            
            {/* Feature 4 - Real-time Alerts */}
            <div className="glass-card rounded-lg p-8 hover:border-slate-600 transition-colors">
              <div className="w-12 h-12 bg-accent/20 rounded-md flex items-center justify-center mb-6">
                <Bell className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-3 font-serif">{t('realtimeAlerts')}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {t('realtimeAlertsDesc')}
              </p>
            </div>
            
            {/* Feature 5 - Detailed Reports */}
            <div className="glass-card rounded-lg p-8 hover:border-slate-600 transition-colors">
              <div className="w-12 h-12 bg-primary/20 rounded-md flex items-center justify-center mb-6">
                <FileCheck className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3 font-serif">{t('detailedReports')}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {t('detailedReportsDesc')}
              </p>
            </div>
            
            {/* Feature 6 - Security */}
            <div className="glass-card rounded-lg p-8 hover:border-slate-600 transition-colors">
              <div className="w-12 h-12 bg-success/20 rounded-md flex items-center justify-center mb-6">
                <Lock className="w-6 h-6 text-success" />
              </div>
              <h3 className="text-xl font-bold mb-3 font-serif">{t('bankSecurity')}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {t('bankSecurityDesc')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-4">{t('simplePricing')}</h2>
            <p className="text-slate-400 text-base">{language === 'en' ? 'Start free, upgrade when you\'re ready' : 'Ücretsiz başlayın, hazır olduğunuzda yükseltin'}</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Free Plan */}
            <div data-testid="pricing-free" className="glass-card rounded-lg p-8">
              <h3 className="text-2xl font-bold mb-2 font-serif">{t('freePlan')}</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold">$0</span>
                <span className="text-slate-400">{t('perMonth')}</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-success mt-0.5 mr-3 flex-shrink-0" />
                  <span className="text-sm text-slate-300">{language === 'en' ? '1 contract analysis per month' : 'Ayda 1 sözleşme analizi'}</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-success mt-0.5 mr-3 flex-shrink-0" />
                  <span className="text-sm text-slate-300">{language === 'en' ? 'Basic risk detection' : 'Temel risk tespiti'}</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-success mt-0.5 mr-3 flex-shrink-0" />
                  <span className="text-sm text-slate-300">{language === 'en' ? 'Email support' : 'E-posta desteği'}</span>
                </li>
              </ul>
              <Button
                onClick={handleLogin}
                variant="outline"
                data-testid="pricing-free-cta"
                className="w-full border-slate-700 hover:bg-slate-800 text-slate-200"
              >
                {language === 'en' ? 'Get Started Free' : 'Ücretsiz Başlayın'}
              </Button>
            </div>
            
            {/* Premium Plan */}
            <div data-testid="pricing-premium" className="glass-card-heavy rounded-lg p-8 border-2 border-accent relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-accent text-slate-950 px-4 py-1 rounded-full text-sm font-bold">POPULAR</span>
              </div>
              <h3 className="text-2xl font-bold mb-2 font-serif">{t('premiumPlan')}</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold">$49</span>
                <span className="text-slate-400">{t('perMonth')}</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-success mt-0.5 mr-3 flex-shrink-0" />
                  <span className="text-sm text-slate-300">{t('unlimitedAnalysis')}</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-success mt-0.5 mr-3 flex-shrink-0" />
                  <span className="text-sm text-slate-300">{t('advancedReports')}</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-success mt-0.5 mr-3 flex-shrink-0" />
                  <span className="text-sm text-slate-300">{language === 'en' ? 'Real-time alerts (email + push)' : 'Anlık uyarılar (e-posta + push)'}</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-success mt-0.5 mr-3 flex-shrink-0" />
                  <span className="text-sm text-slate-300">{t('prioritySupport')}</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-success mt-0.5 mr-3 flex-shrink-0" />
                  <span className="text-sm text-slate-300">{t('apiAccess')}</span>
                </li>
              </ul>
              <Button
                onClick={handleLogin}
                data-testid="pricing-premium-cta"
                className="w-full bg-accent hover:bg-accent-hover text-white font-serif tracking-wide rounded-sm"
              >
                {t('upgradeToPremium')}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-slate-900/50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-6">
            {t('readyToProtect')}
          </h2>
          <p className="text-slate-400 text-base mb-8 max-w-2xl mx-auto">
            {language === 'en' ? 'Join property owners and tenants protecting their interests with AI-powered contract analysis.' : 'Yapay zeka destekli sözleşme analizi ile çıkarlarını koruyan mülk sahipleri ve kiracılara katılın.'}
          </p>
          <Button
            onClick={handleLogin}
            data-testid="final-cta-button"
            className="bg-primary hover:bg-primary-hover text-slate-950 font-bold text-lg px-10 py-6 rounded-md shadow-glow"
          >
            {language === 'en' ? 'Start Free Trial' : 'Ücretsiz Denemeye Başla'}
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Home className="w-6 h-6 text-primary" />
                <span className="text-lg font-serif font-bold">ContractGuard AI</span>
              </div>
              <p className="text-sm text-slate-400">
                {language === 'en' 
                  ? 'AI-powered legal protection for real estate contracts.' 
                  : 'Gayrimenkul sözleşmeleri için yapay zeka destekli yasal koruma.'}
              </p>
            </div>
            
            {/* Links */}
            <div>
              <h4 className="font-bold mb-4 text-slate-200">{language === 'en' ? 'Product' : 'Ürün'}</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><button onClick={handleLogin} className="hover:text-primary transition-colors">{language === 'en' ? 'Dashboard' : 'Panel'}</button></li>
                <li><button onClick={handleLogin} className="hover:text-primary transition-colors">{language === 'en' ? 'Pricing' : 'Fiyatlandırma'}</button></li>
              </ul>
            </div>
            
            {/* Founder */}
            <div>
              <h4 className="font-bold mb-4 text-slate-200">{language === 'en' ? 'Team' : 'Ekip'}</h4>
              <div className="text-sm">
                <p className="text-slate-200 font-medium">Leys Karabaş</p>
                <p className="text-slate-400">{language === 'en' ? 'Founder' : 'Kurucu'}</p>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-slate-400">
              © 2026 ContractGuard AI. {language === 'en' ? 'All rights reserved.' : 'Tüm hakları saklıdır.'}
            </p>
            <p className="text-sm text-slate-500">
              {language === 'en' ? 'Built with' : 'İle oluşturuldu'} ❤️ {language === 'en' ? 'by Leys Karabaş' : 'Leys Karabaş tarafından'}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
