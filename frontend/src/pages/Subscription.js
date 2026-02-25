import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, Shield, CheckCircle2, Loader2, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

export default function Subscription() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processingPayment, setProcessingPayment] = useState(false);

  useEffect(() => {
    loadUser();
    
    // Check for payment success
    const searchParams = new URLSearchParams(location.search);
    const sessionId = searchParams.get('session_id');
    
    if (sessionId) {
      checkPaymentStatus(sessionId);
    }
  }, [location]);

  const loadUser = async () => {
    try {
      const response = await axios.get(`${BACKEND_URL}/api/auth/me`, {
        withCredentials: true
      });
      setUser(response.data);
    } catch (error) {
      console.error('Failed to load user:', error);
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  const checkPaymentStatus = async (sessionId) => {
    setProcessingPayment(true);
    let attempts = 0;
    const maxAttempts = 5;
    const pollInterval = 2000;

    const poll = async () => {
      try {
        const response = await axios.get(
          `${BACKEND_URL}/api/subscriptions/status/${sessionId}`,
          { withCredentials: true }
        );

        if (response.data.payment_status === 'paid') {
          toast.success('Subscription activated! Welcome to Premium!');
          setProcessingPayment(false);
          loadUser();
          // Clear URL params
          window.history.replaceState({}, '', '/subscription');
          return;
        }

        if (response.data.status === 'expired') {
          toast.error('Payment session expired');
          setProcessingPayment(false);
          return;
        }

        // Continue polling
        attempts++;
        if (attempts < maxAttempts) {
          setTimeout(poll, pollInterval);
        } else {
          toast.error('Payment verification timed out');
          setProcessingPayment(false);
        }
      } catch (error) {
        console.error('Payment status check failed:', error);
        setProcessingPayment(false);
      }
    };

    poll();
  };

  const handleUpgrade = async () => {
    try {
      const originUrl = window.location.origin;
      
      const response = await axios.post(
        `${BACKEND_URL}/api/subscriptions/create-checkout`,
        { origin_url: originUrl },
        { withCredentials: true }
      );

      // Redirect to Stripe checkout
      window.location.href = response.data.checkout_url;
    } catch (error) {
      console.error('Checkout error:', error);
      toast.error('Failed to start checkout');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      {/* Header */}
      <header className="border-b border-slate-800 glass-card">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              onClick={() => navigate('/dashboard')}
              data-testid="back-button"
              className="hover:bg-slate-800"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="flex items-center space-x-2">
              <Shield className="w-8 h-8 text-primary" />
              <span className="text-xl font-serif font-bold">Subscription</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-6 py-12">
        {/* Current Status */}
        <div data-testid="subscription-status" className="glass-card rounded-lg p-8 mb-12">
          <h2 className="text-2xl font-serif font-bold mb-4">Current Plan</h2>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              {user?.subscription_status === 'premium' ? (
                <div className="w-12 h-12 bg-success/20 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-success" />
                </div>
              ) : (
                <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-slate-400" />
                </div>
              )}
              <div>
                <h3 className="text-xl font-bold capitalize">{user?.subscription_status || 'Free'} Plan</h3>
                <p className="text-sm text-slate-400">
                  {user?.subscription_status === 'premium' 
                    ? 'Unlimited contract analysis and real-time alerts'
                    : '1 contract analysis per month'}
                </p>
              </div>
            </div>
            
            {user?.subscription_status !== 'premium' && (
              <Button
                onClick={handleUpgrade}
                data-testid="upgrade-button"
                className="bg-accent hover:bg-accent-hover text-white font-bold px-6 py-3"
              >
                Upgrade Now
              </Button>
            )}
          </div>
        </div>

        {/* Payment Processing */}
        {processingPayment && (
          <div data-testid="payment-processing" className="glass-card-heavy rounded-lg p-8 mb-12 text-center">
            <Loader2 className="w-12 h-12 text-primary animate-spin mx-auto mb-4" />
            <p className="text-lg font-bold mb-2">Processing your payment...</p>
            <p className="text-sm text-slate-400">Please wait while we verify your subscription</p>
          </div>
        )}

        {/* Pricing Comparison */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Free Plan */}
          <div data-testid="plan-free" className="glass-card rounded-lg p-8">
            <h3 className="text-2xl font-serif font-bold mb-2">Free</h3>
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
            {user?.subscription_status === 'free' && (
              <div className="px-4 py-2 bg-slate-800 rounded-md text-center">
                <span className="text-sm font-medium text-slate-300">Current Plan</span>
              </div>
            )}
          </div>
          
          {/* Premium Plan */}
          <div data-testid="plan-premium" className="glass-card-heavy rounded-lg p-8 border-2 border-accent relative">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <span className="bg-accent text-slate-950 px-4 py-1 rounded-full text-sm font-bold">RECOMMENDED</span>
            </div>
            <h3 className="text-2xl font-serif font-bold mb-2">Premium</h3>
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
            {user?.subscription_status === 'premium' ? (
              <div className="px-4 py-2 bg-success/20 rounded-md text-center">
                <span className="text-sm font-bold text-success">Active</span>
              </div>
            ) : (
              <Button
                onClick={handleUpgrade}
                data-testid="plan-premium-upgrade-button"
                className="w-full bg-accent hover:bg-accent-hover text-white font-serif tracking-wide rounded-sm"
              >
                Upgrade to Premium
              </Button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
