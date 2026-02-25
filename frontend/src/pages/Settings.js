import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, Shield, Bell, Mail, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

export default function Settings() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [settings, setSettings] = useState({
    email_enabled: true,
    push_enabled: false
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadUserAndSettings();
  }, []);

  const loadUserAndSettings = async () => {
    try {
      const [userRes, settingsRes] = await Promise.all([
        axios.get(`${BACKEND_URL}/api/auth/me`, { withCredentials: true }),
        axios.get(`${BACKEND_URL}/api/notifications/settings`, { withCredentials: true })
      ]);
      
      setUser(userRes.data);
      setSettings(settingsRes.data);
    } catch (error) {
      console.error('Failed to load settings:', error);
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveSettings = async () => {
    setSaving(true);
    try {
      await axios.post(
        `${BACKEND_URL}/api/notifications/settings`,
        settings,
        { withCredentials: true }
      );
      toast.success('Settings saved successfully');
    } catch (error) {
      console.error('Failed to save settings:', error);
      toast.error('Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  const requestPushPermission = async () => {
    if (!('Notification' in window)) {
      toast.error('Push notifications not supported in this browser');
      return;
    }

    try {
      const permission = await Notification.requestPermission();
      
      if (permission === 'granted') {
        setSettings(prev => ({ ...prev, push_enabled: true }));
        toast.success('Push notifications enabled');
        
        // In a real app, you would register a service worker and get push subscription here
        // For now, we'll just update the settings
        await axios.post(
          `${BACKEND_URL}/api/notifications/subscribe-push`,
          {
            endpoint: 'mock_endpoint',
            keys: { p256dh: 'mock_key', auth: 'mock_auth' }
          },
          { withCredentials: true }
        );
      } else {
        toast.error('Push notification permission denied');
      }
    } catch (error) {
      console.error('Push permission error:', error);
      toast.error('Failed to enable push notifications');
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
              <span className="text-xl font-serif font-bold">Settings</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        {/* User Profile */}
        <div data-testid="user-profile" className="glass-card rounded-lg p-8 mb-8">
          <h2 className="text-2xl font-serif font-bold mb-6">Profile</h2>
          <div className="flex items-center space-x-4">
            {user?.picture && (
              <img
                src={user.picture}
                alt={user.name}
                className="w-16 h-16 rounded-full"
              />
            )}
            <div>
              <h3 className="text-xl font-bold">{user?.name}</h3>
              <p className="text-sm text-slate-400">{user?.email}</p>
              <p className="text-xs text-slate-500 mt-1">
                Subscription: <span className="capitalize font-medium">{user?.subscription_status}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div data-testid="notification-settings" className="glass-card rounded-lg p-8">
          <h2 className="text-2xl font-serif font-bold mb-6">Notification Preferences</h2>
          
          <div className="space-y-6">
            {/* Email Notifications */}
            <div className="flex items-center justify-between py-4 border-b border-slate-800">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-primary/20 rounded-md flex items-center justify-center mt-1">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold mb-1">Email Notifications</h3>
                  <p className="text-sm text-slate-400">
                    Receive compliance alerts and updates via email
                  </p>
                </div>
              </div>
              <Switch
                checked={settings.email_enabled}
                onCheckedChange={(checked) => setSettings(prev => ({ ...prev, email_enabled: checked }))}
                data-testid="email-toggle"
              />
            </div>

            {/* Push Notifications */}
            <div className="flex items-center justify-between py-4">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-accent/20 rounded-md flex items-center justify-center mt-1">
                  <Bell className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-bold mb-1">Push Notifications</h3>
                  <p className="text-sm text-slate-400">
                    Get instant browser notifications for new regulations
                  </p>
                  {!settings.push_enabled && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={requestPushPermission}
                      data-testid="enable-push-button"
                      className="mt-2 border-slate-700 hover:bg-slate-800 text-slate-200 text-xs"
                    >
                      Enable Push Notifications
                    </Button>
                  )}
                </div>
              </div>
              <Switch
                checked={settings.push_enabled}
                onCheckedChange={(checked) => {
                  if (checked) {
                    requestPushPermission();
                  } else {
                    setSettings(prev => ({ ...prev, push_enabled: false }));
                  }
                }}
                data-testid="push-toggle"
              />
            </div>
          </div>

          {/* Save Button */}
          <div className="mt-8 pt-6 border-t border-slate-800">
            <Button
              onClick={handleSaveSettings}
              disabled={saving}
              data-testid="save-settings-button"
              className="bg-primary hover:bg-primary-hover text-slate-950 font-bold px-8"
            >
              {saving ? (
                <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Saving...</>
              ) : (
                'Save Settings'
              )}
            </Button>
          </div>
        </div>

        {/* Mock Email Info */}
        <div className="mt-8 p-4 bg-accent/10 border border-accent/30 rounded-md">
          <p className="text-sm text-accent">
            <strong>Note:</strong> Email notifications are currently in mock mode. Real emails will be sent once you configure a Resend API key in the backend environment.
          </p>
        </div>
      </main>
    </div>
  );
}
