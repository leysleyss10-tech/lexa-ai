import { Shield, Building2, Scale, ArrowRight, CheckCircle2, Globe, Zap, Lock, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import PWAInstallPrompt from '@/components/PWAInstallPrompt';

export default function Landing() {
  const { t, language, toggleLanguage } = useLanguage();

  const handleLogin = () => {
    const redirectUrl = window.location.origin + '/dashboard';
    window.location.href = `https://auth.emergentagent.com/?redirect=${encodeURIComponent(redirectUrl)}`;
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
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

      {/* Hero Section - Simplified for Real Estate Agents */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5"></div>
          <div className="hero-glow absolute inset-0"></div>
        </div>
        
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <h1 
            data-testid="hero-heading"
            className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold leading-tight tracking-tight mb-6"
          >
            {language === 'en' ? 'Find Risky Clauses in Your Contract' : 'Sözleşmenizdeki Riskli Maddeleri Bulun'}
            <span className="gradient-text block mt-2">{language === 'en' ? 'in 30 Seconds' : '30 Saniyede'}</span>
          </h1>
          
          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto mb-8">
            {language === 'en' 
              ? 'Upload your contract and instantly detect hidden risks and problems.'
              : 'Sözleşmenizi yükleyin ve gizli riskleri ve sorunları anında tespit edin.'}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button
              onClick={handleLogin}
              size="lg"
              className="bg-primary hover:bg-primary-hover text-slate-950 font-bold text-xl px-10 py-7 rounded-lg shadow-glow"
            >
              {language === 'en' ? 'Analyze Contract' : 'Sözleşme Analiz Et'}
              <ArrowRight className="ml-2 w-6 h-6" />
            </Button>
            <Button
              onClick={handleLogin}
              size="lg"
              variant="outline"
              className="border-2 border-slate-600 hover:bg-slate-800 text-slate-200 font-bold text-xl px-10 py-7 rounded-lg"
            >
              {language === 'en' ? 'Try Demo Contract' : 'Demo Sözleşme Dene'}
            </Button>
          </div>
          
          {/* Trust Indicator */}
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-slate-900/50 border border-slate-700 rounded-full text-sm text-slate-400">
            <AlertTriangle className="w-4 h-4 text-accent" />
            <span>{language === 'en' ? 'AI-assisted analysis. Not legal advice.' : 'Yapay zeka destekli analiz. Hukuki tavsiye değildir.'}</span>
          </div>
          
          {/* Speed Indicators */}
          <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto mt-12">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-1">30s</div>
              <div className="text-xs text-slate-400">{language === 'en' ? 'Analysis Time' : 'Analiz Süresi'}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-1">AI</div>
              <div className="text-xs text-slate-400">{language === 'en' ? 'Powered' : 'Destekli'}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-1">24/7</div>
              <div className="text-xs text-slate-400">{language === 'en' ? 'Available' : 'Erişilebilir'}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Simple Feature Cards - Real Estate Focus */}
      <section className="py-20 bg-gradient-to-b from-slate-900/30 to-slate-950">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold mb-3">{language === 'en' ? 'What We Check For You' : 'Sizin İçin Neyi Kontrol Ediyoruz'}</h2>
            <p className="text-slate-400">{language === 'en' ? 'Automated risk detection in seconds' : 'Saniyeler içinde otomatik risk tespiti'}</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="glass-card rounded-xl p-6 hover:border-primary/50 transition-all">
              <div className="w-12 h-12 bg-danger/20 rounded-lg flex items-center justify-center mb-4">
                <AlertTriangle className="w-6 h-6 text-danger" />
              </div>
              <h3 className="text-lg font-bold mb-2">{language === 'en' ? 'Hidden Risks' : 'Gizli Riskler'}</h3>
              <p className="text-sm text-slate-400">
                {language === 'en' ? 'Find dangerous clauses that could cost you money' : 'Size paraya mal olabilecek tehlikeli maddeleri bulun'}
              </p>
            </div>

            {/* Feature 2 */}
            <div className="glass-card rounded-xl p-6 hover:border-primary/50 transition-all">
              <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4">
                <CheckCircle2 className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-lg font-bold mb-2">{language === 'en' ? 'Clear Fixes' : 'Net Çözümler'}</h3>
              <p className="text-sm text-slate-400">
                {language === 'en' ? 'Get simple suggestions to make clauses safer' : 'Maddeleri daha güvenli hale getirmek için basit öneriler alın'}
              </p>
            </div>

            {/* Feature 3 */}
            <div className="glass-card rounded-xl p-6 hover:border-primary/50 transition-all">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-bold mb-2">{language === 'en' ? 'Fast Results' : 'Hızlı Sonuçlar'}</h3>
              <p className="text-sm text-slate-400">
                {language === 'en' ? 'Complete analysis in 30 seconds or less' : '30 saniye veya daha kısa sürede tam analiz'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Tier Pricing */}
      <section className="py-20 bg-slate-950" id="pricing">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold mb-3">
              {language === 'en' ? 'Simple Pricing' : 'Basit Fiyatlandırma'}
            </h2>
            <p className="text-slate-400">
              {language === 'en' ? 'Start free, upgrade when you need more' : 'Ücretsiz başlayın, ihtiyacınız olduğunda yükseltin'}
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {/* Free Plan */}
            <div className="glass-card rounded-xl p-8 border border-slate-800">
              <h3 className="text-2xl font-bold mb-2">{language === 'en' ? 'Free' : 'Ücretsiz'}</h3>
              <div className="mb-6">
                <span className="text-5xl font-bold">₺0</span>
                <span className="text-slate-400">{language === 'en' ? '/month' : '/ay'}</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-sm">
                  <CheckCircle2 className="w-5 h-5 text-success mr-3 flex-shrink-0" />
                  <span className="font-medium">{language === 'en' ? '3 contract analyses' : '3 sözleşme analizi'}</span>
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle2 className="w-5 h-5 text-success mr-3 flex-shrink-0" />
                  <span>{language === 'en' ? 'Risk detection' : 'Risk tespiti'}</span>
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle2 className="w-5 h-5 text-success mr-3 flex-shrink-0" />
                  <span>{language === 'en' ? '30-second results' : '30 saniyelik sonuçlar'}</span>
                </li>
              </ul>
              <Button
                onClick={handleLogin}
                variant="outline"
                className="w-full border-slate-700 hover:bg-slate-800"
                data-testid="free-plan-button"
              >
                {language === 'en' ? 'Start Free' : 'Ücretsiz Başla'}
              </Button>
            </div>

            {/* Basic Plan */}
            <div className="glass-card-heavy rounded-xl p-8 border-2 border-primary/50 relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-primary text-slate-950 px-4 py-1 rounded-full text-xs font-bold">
                  {language === 'en' ? 'MOST POPULAR' : 'EN POPÜLER'}
                </span>
              </div>
              <h3 className="text-2xl font-bold mb-2 mt-2">Basic</h3>
              <div className="mb-6">
                <span className="text-5xl font-bold">₺149</span>
                <span className="text-slate-400">{language === 'en' ? '/month' : '/ay'}</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-sm">
                  <CheckCircle2 className="w-5 h-5 text-success mr-3 flex-shrink-0" />
                  <span className="font-medium">{language === 'en' ? '20 analyses per month' : 'Ayda 20 analiz'}</span>
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle2 className="w-5 h-5 text-success mr-3 flex-shrink-0" />
                  <span>{language === 'en' ? 'Full risk reports' : 'Tam risk raporları'}</span>
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle2 className="w-5 h-5 text-success mr-3 flex-shrink-0" />
                  <span>{language === 'en' ? 'Email support' : 'E-posta desteği'}</span>
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle2 className="w-5 h-5 text-success mr-3 flex-shrink-0" />
                  <span>{language === 'en' ? 'Mobile access' : 'Mobil erişim'}</span>
                </li>
              </ul>
              <Button
                onClick={handleLogin}
                className="w-full bg-primary hover:bg-primary-hover text-slate-950 font-bold"
                data-testid="basic-plan-button"
              >
                {language === 'en' ? 'Get Basic' : 'Basic Al'}
              </Button>
            </div>

            {/* Pro Plan */}
            <div className="glass-card rounded-xl p-8 border border-accent/50">
              <h3 className="text-2xl font-bold mb-2">{language === 'en' ? 'Pro' : 'Pro'}</h3>
              <div className="mb-6">
                <span className="text-5xl font-bold">₺299</span>
                <span className="text-slate-400">{language === 'en' ? '/month' : '/ay'}</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-sm">
                  <CheckCircle2 className="w-5 h-5 text-success mr-3 flex-shrink-0" />
                  <span className="font-medium">{language === 'en' ? 'Unlimited analyses' : 'Sınırsız analiz'}</span>
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle2 className="w-5 h-5 text-success mr-3 flex-shrink-0" />
                  <span>{language === 'en' ? 'Full risk reports' : 'Tam risk raporları'}</span>
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle2 className="w-5 h-5 text-success mr-3 flex-shrink-0" />
                  <span>{language === 'en' ? 'Priority support' : 'Öncelikli destek'}</span>
                </li>
                <li className="flex items-center text-sm">
                  <CheckCircle2 className="w-5 h-5 text-success mr-3 flex-shrink-0" />
                  <span>{language === 'en' ? 'API access' : 'API erişimi'}</span>
                </li>
              </ul>
              <Button
                onClick={handleLogin}
                variant="outline"
                className="w-full border-accent/50 hover:bg-accent/10 text-accent"
                data-testid="pro-plan-button"
              >
                {language === 'en' ? 'Get Pro' : 'Pro Al'}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Simple CTA */}
      <section className="py-20 bg-gradient-to-b from-slate-900/30 to-slate-950">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-serif font-bold mb-4">
            {language === 'en' ? 'Try It Risk-Free' : 'Risksiz Deneyin'}
          </h2>
          <p className="text-slate-400 text-lg mb-8">
            {language === 'en' 
              ? 'Start with one free contract analysis. No credit card required.'
              : 'Bir ücretsiz sözleşme analizi ile başlayın. Kredi kartı gerekmez.'}
          </p>
          <Button
            onClick={handleLogin}
            size="lg"
            className="bg-primary hover:bg-primary-hover text-slate-950 font-bold text-xl px-12 py-7 rounded-lg shadow-glow"
          >
            {language === 'en' ? 'Start Free Analysis' : 'Ücretsiz Analiz Başlat'}
            <ArrowRight className="ml-2 w-6 h-6" />
          </Button>
          <p className="text-xs text-slate-500 mt-4">
            {language === 'en' ? 'AI-assisted analysis • Not legal advice • Results in 30 seconds' : 'Yapay zeka destekli analiz • Hukuki tavsiye değildir • 30 saniyede sonuç'}
          </p>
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
              <h4 className="font-bold mb-4 text-slate-200">{language === 'en' ? 'Founder' : 'Kurucu'}</h4>
              <div className="text-sm">
                <p className="text-slate-200 font-medium text-lg mb-1">Leys Karabaş</p>
                <p className="text-slate-400">{language === 'en' ? 'Founder & CEO' : 'Kurucu & CEO'}</p>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-800/50 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-slate-500">
              © 2026 ContractGuard AI. {language === 'en' ? 'All rights reserved.' : 'Tüm hakları saklıdır.'}
            </p>
            <p className="text-sm text-slate-400 font-medium">
              Product by Leys Karabaş
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
