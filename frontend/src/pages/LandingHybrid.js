import { useState } from 'react';
import { Home, FileCheck, Shield, Building2, Briefcase, FileText, Scale, ArrowRight, CheckCircle2, Globe, Zap, Lock, AlertTriangle } from 'lucide-react';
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
        <div className="hero-glow absolute inset-0 pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 
            data-testid="hero-heading"
            className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold leading-tight tracking-tight mb-6"
          >
            {language === 'en' ? 'Professional Legal Document Analysis' : 'Profesyonel Hukuki Belge Analizi'}
            <span className="gradient-text block mt-2">{language === 'en' ? 'Powered by AI' : 'Yapay Zeka İle Güçlendirilmiş'}</span>
          </h1>
          
          <p className="text-base sm:text-lg text-slate-400 max-w-3xl mx-auto mb-8">
            {language === 'en' 
              ? 'Comprehensive AI-powered analysis for Real Estate contracts and General Legal documents. Identify risks, ensure compliance, and protect your interests.'
              : 'Gayrimenkul sözleşmeleri ve Genel Hukuki belgeler için kapsamlı yapay zeka destekli analiz. Riskleri tespit edin, uyumluluğu sağlayın ve çıkarlarınızı koruyun.'}
          </p>
        </div>
      </section>

      {/* Two Module Cards */}
      <section className="py-16 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Real Estate Module */}
            <div 
              data-testid="module-real-estate"
              className="glass-card-heavy rounded-lg p-8 border-2 border-primary/30 hover:border-primary transition-all group cursor-pointer"
              onClick={handleLogin}
            >
              <div className="w-16 h-16 bg-primary/20 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Building2 className="w-8 h-8 text-primary" />
              </div>
              
              <h3 className="text-2xl font-serif font-bold mb-3">
                {language === 'en' ? 'Real Estate Analysis' : 'Gayrimenkul Analizi'}
              </h3>
              
              <p className="text-slate-400 text-sm mb-6">
                {language === 'en'
                  ? 'Specialized analysis for property contracts, lease agreements, purchase agreements, and landlord-tenant documents.'
                  : 'Gayrimenkul sözleşmeleri, kira anlaşmaları, satın alma sözleşmeleri ve ev sahibi-kiracı belgeleri için özel analiz.'}
              </p>
              
              <ul className="space-y-3 mb-6">
                <li className="flex items-start text-sm">
                  <CheckCircle2 className="w-5 h-5 text-success mt-0.5 mr-3 flex-shrink-0" />
                  <span className="text-slate-300">{language === 'en' ? 'Landlord & Tenant Risk Assessment' : 'Ev Sahibi & Kiracı Risk Değerlendirmesi'}</span>
                </li>
                <li className="flex items-start text-sm">
                  <CheckCircle2 className="w-5 h-5 text-success mt-0.5 mr-3 flex-shrink-0" />
                  <span className="text-slate-300">{language === 'en' ? 'Property Disclosure Compliance' : 'Mülk Açıklama Uyumluluğu'}</span>
                </li>
                <li className="flex items-start text-sm">
                  <CheckCircle2 className="w-5 h-5 text-success mt-0.5 mr-3 flex-shrink-0" />
                  <span className="text-slate-300">{language === 'en' ? 'Security Deposit & Financial Terms' : 'Güvenlik Depozitosu & Mali Şartlar'}</span>
                </li>
              </ul>
              
              <Button
                onClick={handleLogin}
                data-testid="real-estate-cta"
                className="w-full bg-primary hover:bg-primary-hover text-slate-950 font-bold"
              >
                {language === 'en' ? 'Analyze Real Estate Document' : 'Gayrimenkul Belgesi Analiz Et'}
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>

            {/* General Legal Module */}
            <div 
              data-testid="module-legal"
              className="glass-card-heavy rounded-lg p-8 border-2 border-accent/30 hover:border-accent transition-all group cursor-pointer"
              onClick={handleLogin}
            >
              <div className="w-16 h-16 bg-accent/20 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Scale className="w-8 h-8 text-accent" />
              </div>
              
              <h3 className="text-2xl font-serif font-bold mb-3">
                {language === 'en' ? 'General Legal Analysis' : 'Genel Hukuki Analiz'}
              </h3>
              
              <p className="text-slate-400 text-sm mb-6">
                {language === 'en'
                  ? 'Comprehensive analysis for commercial contracts, employment agreements, NDAs, litigation documents, and more.'
                  : 'Ticari sözleşmeler, istihdam anlaşmaları, gizlilik sözleşmeleri, dava belgeleri ve daha fazlası için kapsamlı analiz.'}
              </p>
              
              <ul className="space-y-3 mb-6">
                <li className="flex items-start text-sm">
                  <CheckCircle2 className="w-5 h-5 text-success mt-0.5 mr-3 flex-shrink-0" />
                  <span className="text-slate-300">{language === 'en' ? 'Commercial & Business Contracts' : 'Ticari & İş Sözleşmeleri'}</span>
                </li>
                <li className="flex items-start text-sm">
                  <CheckCircle2 className="w-5 h-5 text-success mt-0.5 mr-3 flex-shrink-0" />
                  <span className="text-slate-300">{language === 'en' ? 'Employment & Non-Compete Agreements' : 'İstihdam & Rekabet Yasağı Anlaşmaları'}</span>
                </li>
                <li className="flex items-start text-sm">
                  <CheckCircle2 className="w-5 h-5 text-success mt-0.5 mr-3 flex-shrink-0" />
                  <span className="text-slate-300">{language === 'en' ? 'NDAs & Litigation Documents' : 'Gizlilik Sözleşmeleri & Dava Belgeleri'}</span>
                </li>
              </ul>
              
              <Button
                onClick={handleLogin}
                data-testid="legal-cta"
                className="w-full bg-accent hover:bg-accent-hover text-white font-bold"
              >
                {language === 'en' ? 'Analyze Legal Document' : 'Hukuki Belge Analiz Et'}
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-4">
              {language === 'en' ? 'Why Professional Firms Trust Us' : 'Profesyonel Firmalar Neden Bize Güvenir'}
            </h2>
            <p className="text-slate-400 text-base">
              {language === 'en' ? 'Enterprise-grade AI analysis for legal professionals' : 'Hukuk profesyonelleri için kurumsal düzeyde yapay zeka analizi'}
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="glass-card rounded-lg p-6 text-center">
              <div className="w-12 h-12 bg-primary/20 rounded-md flex items-center justify-center mx-auto mb-4">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold mb-2">{language === 'en' ? 'AI-Powered Insights' : 'Yapay Zeka Destekli İçgörüler'}</h3>
              <p className="text-sm text-slate-400">{language === 'en' ? 'GPT-5.2 analyzes documents in seconds' : 'GPT-5.2 belgeleri saniyeler içinde analiz eder'}</p>
            </div>
            
            <div className="glass-card rounded-lg p-6 text-center">
              <div className="w-12 h-12 bg-accent/20 rounded-md flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-bold mb-2">{language === 'en' ? 'Risk Detection' : 'Risk Tespiti'}</h3>
              <p className="text-sm text-slate-400">{language === 'en' ? 'Identify legal risks before they become issues' : 'Hukuki riskleri sorun olmadan önce tespit edin'}</p>
            </div>
            
            <div className="glass-card rounded-lg p-6 text-center">
              <div className="w-12 h-12 bg-success/20 rounded-md flex items-center justify-center mx-auto mb-4">
                <Lock className="w-6 h-6 text-success" />
              </div>
              <h3 className="font-bold mb-2">{language === 'en' ? 'Secure & Confidential' : 'Güvenli & Gizli'}</h3>
              <p className="text-sm text-slate-400">{language === 'en' ? 'Bank-grade encryption for all documents' : 'Tüm belgeler için banka düzeyinde şifreleme'}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-slate-900/50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-6">
            {language === 'en' ? 'Ready to Protect Your Legal Interests?' : 'Hukuki Çıkarlarınızı Korumaya Hazır mısınız?'}
          </h2>
          <p className="text-slate-400 text-base mb-8 max-w-2xl mx-auto">
            {language === 'en' 
              ? 'Join legal professionals and real estate experts using AI-powered document analysis.'
              : 'Yapay zeka destekli belge analizi kullanan hukuk profesyonelleri ve gayrimenkul uzmanlarına katılın.'}
          </p>
          <Button
            onClick={handleLogin}
            data-testid="final-cta-button"
            className="bg-primary hover:bg-primary-hover text-slate-950 font-bold text-lg px-10 py-6 rounded-md shadow-glow"
          >
            {language === 'en' ? 'Start Analyzing Documents' : 'Belge Analizine Başla'}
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
                <Shield className="w-6 h-6 text-primary" />
                <span className="text-lg font-serif font-bold">ContractGuard AI</span>
              </div>
              <p className="text-sm text-slate-400">
                {language === 'en' 
                  ? 'Professional legal document analysis platform for real estate and general legal needs.' 
                  : 'Gayrimenkul ve genel hukuki ihtiyaçlar için profesyonel hukuki belge analiz platformu.'}
              </p>
            </div>
            
            {/* Links */}
            <div>
              <h4 className="font-bold mb-4 text-slate-200">{language === 'en' ? 'Solutions' : 'Çözümler'}</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><button onClick={handleLogin} className="hover:text-primary transition-colors">{language === 'en' ? 'Real Estate Analysis' : 'Gayrimenkul Analizi'}</button></li>
                <li><button onClick={handleLogin} className="hover:text-primary transition-colors">{language === 'en' ? 'Legal Document Analysis' : 'Hukuki Belge Analizi'}</button></li>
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
