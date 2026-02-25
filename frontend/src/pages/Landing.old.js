import { useState } from 'react';
import { Shield, FileCheck, Bell, TrendingUp, Lock, Zap, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

export default function Landing() {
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
            <Shield className="w-8 h-8 text-primary" />
            <span className="text-xl font-serif font-bold">LegalComply</span>
          </div>
          <Button 
            onClick={handleLogin}
            data-testid="nav-login-button"
            className="bg-primary hover:bg-primary-hover text-slate-950 font-bold rounded-md shadow-glow"
          >
            Sign In
          </Button>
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
                Ensure Legal Compliance
                <span className="gradient-text block mt-2">with AI Precision</span>
              </h1>
              
              <p className="text-base sm:text-lg text-slate-400 max-w-xl">
                Upload your contracts and instantly compare them against the latest regulations. 
                Stay compliant, avoid penalties, and protect your business.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={handleLogin}
                  data-testid="hero-cta-button"
                  className="bg-accent hover:bg-accent-hover text-white font-serif text-lg px-8 py-6 rounded-sm"
                >
                  Get Started
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button
                  variant="outline"
                  className="border-slate-700 hover:bg-slate-800 text-slate-200 font-medium px-8 py-6 rounded-md"
                >
                  View Demo
                </Button>
              </div>
              
              {/* Trust Indicators */}
              <div className="flex items-center space-x-6 pt-8 border-t border-slate-800">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-success" />
                  <span className="text-sm text-slate-400">GDPR Compliant</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-success" />
                  <span className="text-sm text-slate-400">SOC 2 Certified</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-success" />
                  <span className="text-sm text-slate-400">Bank-Grade Security</span>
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
            <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-4">Why Choose LegalComply?</h2>
            <p className="text-slate-400 text-base">Comprehensive compliance checking powered by cutting-edge AI</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div data-testid="feature-ai-analysis" className="glass-card rounded-lg p-8 hover:border-slate-600 transition-colors">
              <div className="w-12 h-12 bg-primary/20 rounded-md flex items-center justify-center mb-6">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3 font-serif">AI-Powered Analysis</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Advanced GPT-5.2 model analyzes your contracts against thousands of regulations in seconds.
              </p>
            </div>
            
            {/* Feature 2 */}
            <div data-testid="feature-realtime-alerts" className="glass-card rounded-lg p-8 hover:border-slate-600 transition-colors">
              <div className="w-12 h-12 bg-accent/20 rounded-md flex items-center justify-center mb-6">
                <Bell className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-3 font-serif">Real-Time Alerts</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Get instant notifications when new regulations affect your contracts via email and push.
              </p>
            </div>
            
            {/* Feature 3 */}
            <div data-testid="feature-security" className="glass-card rounded-lg p-8 hover:border-slate-600 transition-colors">
              <div className="w-12 h-12 bg-success/20 rounded-md flex items-center justify-center mb-6">
                <Lock className="w-6 h-6 text-success" />
              </div>
              <h3 className="text-xl font-bold mb-3 font-serif">Bank-Grade Security</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Your contracts are encrypted end-to-end. We never share your data with third parties.
              </p>
            </div>
            
            {/* Feature 4 */}
            <div className="glass-card rounded-lg p-8 hover:border-slate-600 transition-colors">
              <div className="w-12 h-12 bg-primary/20 rounded-md flex items-center justify-center mb-6">
                <FileCheck className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3 font-serif">Detailed Reports</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Receive comprehensive compliance reports with actionable recommendations.
              </p>
            </div>
            
            {/* Feature 5 */}
            <div className="glass-card rounded-lg p-8 hover:border-slate-600 transition-colors">
              <div className="w-12 h-12 bg-accent/20 rounded-md flex items-center justify-center mb-6">
                <TrendingUp className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-3 font-serif">Continuous Monitoring</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Stay updated as regulations evolve. We track changes automatically.
              </p>
            </div>
            
            {/* Feature 6 */}
            <div className="glass-card rounded-lg p-8 hover:border-slate-600 transition-colors">
              <div className="w-12 h-12 bg-success/20 rounded-md flex items-center justify-center mb-6">
                <Shield className="w-6 h-6 text-success" />
              </div>
              <h3 className="text-xl font-bold mb-3 font-serif">Multi-Jurisdiction</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Coverage for GDPR, CCPA, labor laws, and more across multiple regions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-4">Simple, Transparent Pricing</h2>
            <p className="text-slate-400 text-base">Start free, upgrade when you're ready</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Free Plan */}
            <div data-testid="pricing-free" className="glass-card rounded-lg p-8">
              <h3 className="text-2xl font-bold mb-2 font-serif">Free</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold">$0</span>
                <span className="text-slate-400">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-success mt-0.5 mr-3 flex-shrink-0" />
                  <span className="text-sm text-slate-300">1 contract analysis per month</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-success mt-0.5 mr-3 flex-shrink-0" />
                  <span className="text-sm text-slate-300">Basic compliance checking</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-success mt-0.5 mr-3 flex-shrink-0" />
                  <span className="text-sm text-slate-300">Email support</span>
                </li>
              </ul>
              <Button
                onClick={handleLogin}
                variant="outline"
                data-testid="pricing-free-cta"
                className="w-full border-slate-700 hover:bg-slate-800 text-slate-200"
              >
                Get Started Free
              </Button>
            </div>
            
            {/* Premium Plan */}
            <div data-testid="pricing-premium" className="glass-card-heavy rounded-lg p-8 border-2 border-accent relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-accent text-slate-950 px-4 py-1 rounded-full text-sm font-bold">POPULAR</span>
              </div>
              <h3 className="text-2xl font-bold mb-2 font-serif">Premium</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold">$49</span>
                <span className="text-slate-400">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-success mt-0.5 mr-3 flex-shrink-0" />
                  <span className="text-sm text-slate-300">Unlimited contract analysis</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-success mt-0.5 mr-3 flex-shrink-0" />
                  <span className="text-sm text-slate-300">Advanced AI compliance reports</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-success mt-0.5 mr-3 flex-shrink-0" />
                  <span className="text-sm text-slate-300">Real-time alerts (email + push)</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-success mt-0.5 mr-3 flex-shrink-0" />
                  <span className="text-sm text-slate-300">Priority support</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-success mt-0.5 mr-3 flex-shrink-0" />
                  <span className="text-sm text-slate-300">API access</span>
                </li>
              </ul>
              <Button
                onClick={handleLogin}
                data-testid="pricing-premium-cta"
                className="w-full bg-accent hover:bg-accent-hover text-white font-serif tracking-wide rounded-sm"
              >
                Upgrade to Premium
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-slate-900/50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-6">
            Ready to Ensure Compliance?
          </h2>
          <p className="text-slate-400 text-base mb-8 max-w-2xl mx-auto">
            Join hundreds of businesses protecting themselves from legal risks with AI-powered compliance checking.
          </p>
          <Button
            onClick={handleLogin}
            data-testid="final-cta-button"
            className="bg-primary hover:bg-primary-hover text-slate-950 font-bold text-lg px-10 py-6 rounded-md shadow-glow"
          >
            Start Free Trial
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2">
              <Shield className="w-6 h-6 text-primary" />
              <span className="text-lg font-serif font-bold">LegalComply</span>
            </div>
            <p className="text-sm text-slate-400">
              © 2026 LegalComply. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
