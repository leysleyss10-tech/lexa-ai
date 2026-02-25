import { useState, useEffect, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { Upload, FileText, Home, Settings, LogOut, Loader2, AlertCircle, CheckCircle2, TrendingUp, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { useLanguage } from '@/contexts/LanguageContext';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

export default function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const { t, language, toggleLanguage } = useLanguage();
  const [user, setUser] = useState(location.state?.user || null);
  const [isAuthenticated, setIsAuthenticated] = useState(location.state?.user ? true : null);
  const [contracts, setContracts] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [dragActive, setDragActive] = useState(false);
  const [documentType, setDocumentType] = useState('general');

  useEffect(() => {
    // Skip auth check if user data was passed from AuthCallback
    if (location.state?.user) {
      setLoading(false);
      loadContracts();
      return;
    }

    const checkAuth = async () => {
      try {
        const response = await axios.get(`${BACKEND_URL}/api/auth/me`, {
          withCredentials: true
        });
        setUser(response.data);
        setIsAuthenticated(true);
        loadContracts();
      } catch (error) {
        setIsAuthenticated(false);
        navigate('/');
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [location.state, navigate]);

  const loadContracts = async () => {
    try {
      const response = await axios.get(`${BACKEND_URL}/api/contracts/list`, {
        withCredentials: true
      });
      setContracts(response.data);
    } catch (error) {
      console.error('Failed to load contracts:', error);
    }
  };

  const handleFileUpload = async (file) => {
    if (!file) return;

    if (!file.name.endsWith('.pdf')) {
      toast.error(language === 'en' ? 'Please upload a PDF file' : 'Lütfen bir PDF dosyası yükleyin');
      return;
    }

    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);
    formData.append('document_type', documentType);

    try {
      const response = await axios.post(
        `${BACKEND_URL}/api/contracts/upload?document_type=${documentType}`,
        formData,
        {
          withCredentials: true,
          headers: { 'Content-Type': 'multipart/form-data' }
        }
      );

      toast.success(language === 'en' ? 'Document uploaded successfully!' : 'Belge başarıyla yüklendi!');
      loadContracts();
      
      // Navigate to analysis page
      navigate(`/analysis/${response.data.contract_id}`);
    } catch (error) {
      console.error('Upload error:', error);
      toast.error(language === 'en' ? 'Failed to upload document' : 'Belge yüklenemedi');
    } finally {
      setUploading(false);
    }
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    handleFileUpload(file);
  };

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  }, []);

  const handleLogout = async () => {
    try {
      await axios.post(`${BACKEND_URL}/api/auth/logout`, {}, {
        withCredentials: true
      });
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  if (loading || isAuthenticated === null) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-primary animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      {/* Header */}
      <header className="border-b border-slate-800 glass-card">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Home className="w-8 h-8 text-primary" />
              <span className="text-xl font-serif font-bold">{t('appName')}</span>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                onClick={toggleLanguage}
                data-testid="nav-language-toggle"
                className="hover:bg-slate-800 text-slate-300"
              >
                <Globe className="w-4 h-4 mr-2" />
                {language === 'en' ? 'TR' : 'EN'}
              </Button>
              
              <Button
                variant="outline"
                onClick={() => navigate('/subscription')}
                data-testid="nav-subscription-button"
                className="border-slate-700 hover:bg-slate-800 text-slate-200"
              >
                {user?.subscription_status === 'premium' ? (
                  <><CheckCircle2 className="w-4 h-4 mr-2 text-success" /> Premium</>
                ) : (
                  <><TrendingUp className="w-4 h-4 mr-2" /> Upgrade</>
                )}
              </Button>
              
              <Button
                variant="ghost"
                onClick={() => navigate('/settings')}
                data-testid="nav-settings-button"
                className="hover:bg-slate-800"
              >
                <Settings className="w-5 h-5" />
              </Button>
              
              <div className="flex items-center space-x-3 pl-4 border-l border-slate-700">
                {user?.picture && (
                  <img
                    src={user.picture}
                    alt={user.name}
                    className="w-8 h-8 rounded-full"
                  />
                )}
                <div className="text-sm">
                  <p className="font-medium">{user?.name}</p>
                </div>
              </div>
              
              <Button
                variant="ghost"
                onClick={handleLogout}
                data-testid="logout-button"
                className="hover:bg-slate-800 text-slate-400"
              >
                <LogOut className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Upload Section with Drag & Drop */}
        <div data-testid="upload-section" className="mb-12">
          <div 
            className={`glass-card-heavy rounded-lg p-12 text-center border-2 border-dashed transition-all ${
              dragActive ? 'border-primary bg-primary/5' : 'border-slate-700 hover:border-primary'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <div className="max-w-xl mx-auto">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Upload className="w-8 h-8 text-primary" />
              </div>
              
              <h2 className="text-2xl font-serif font-bold mb-3">{t('uploadContract')}</h2>
              <p className="text-slate-400 text-sm mb-6">
                {t('uploadDescription')}
              </p>
              
              {/* Document Type Selector */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-300 mb-3">
                  {language === 'en' ? 'Document Type' : 'Belge Türü'}
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-w-2xl mx-auto">
                  {[
                    { value: 'real_estate', label: language === 'en' ? 'Real Estate' : 'Gayrimenkul', icon: '🏠' },
                    { value: 'commercial', label: language === 'en' ? 'Commercial' : 'Ticari', icon: '💼' },
                    { value: 'employment', label: language === 'en' ? 'Employment' : 'İstihdam', icon: '👔' },
                    { value: 'nda', label: 'NDA', icon: '🤐' },
                    { value: 'litigation', label: language === 'en' ? 'Litigation' : 'Dava', icon: '⚖️' },
                    { value: 'general', label: language === 'en' ? 'General' : 'Genel', icon: '📄' }
                  ].map((type) => (
                    <button
                      key={type.value}
                      onClick={() => setDocumentType(type.value)}
                      className={`px-4 py-3 rounded-md text-sm font-medium transition-all ${
                        documentType === type.value
                          ? 'bg-primary text-slate-950 shadow-glow'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      <span className="mr-2">{type.icon}</span>
                      {type.label}
                    </button>
                  ))}
                </div>
              </div>
              
              <p className="text-slate-500 text-sm mb-6">
                {t('dragDrop')}
              </p>
              
              <input
                type="file"
                id="file-upload"
                accept=".pdf"
                onChange={handleFileChange}
                disabled={uploading}
                className="hidden"
                data-testid="file-upload-input"
              />
              
              <label htmlFor="file-upload">
                <Button
                  disabled={uploading}
                  data-testid="upload-button"
                  className="bg-primary hover:bg-primary-hover text-slate-950 font-bold px-8 py-6 rounded-md shadow-glow cursor-pointer"
                  asChild
                >
                  <span>
                    {uploading ? (
                      <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> {t('uploading')}</>
                    ) : (
                      <><Upload className="w-5 h-5 mr-2" /> {t('selectFile')}</>
                    )}
                  </span>
                </Button>
              </label>
              
              {user?.subscription_status === 'free' && contracts.length >= 1 && (
                <div className="mt-4 p-4 bg-accent/10 border border-accent/30 rounded-md">
                  <AlertCircle className="w-5 h-5 text-accent inline mr-2" />
                  <span className="text-sm text-accent">
                    {language === 'en' ? (
                      <>Free plan: 1 contract per month. <button onClick={() => navigate('/subscription')} className="underline font-bold">Upgrade for unlimited</button></>
                    ) : (
                      <>Ücretsiz plan: Ayda 1 sözleşme. <button onClick={() => navigate('/subscription')} className="underline font-bold">Sınırsız için yükselt</button></>
                    )}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Recent Contracts */}
        <div data-testid="contracts-list">
          <h3 className="text-2xl font-serif font-bold mb-6">{t('recentContracts')}</h3>
          
          {contracts.length === 0 ? (
            <div className="glass-card rounded-lg p-12 text-center">
              <FileText className="w-12 h-12 text-slate-600 mx-auto mb-4" />
              <p className="text-slate-400">{t('noContracts')}</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {contracts.map((contract) => (
                <div
                  key={contract.contract_id}
                  data-testid={`contract-card-${contract.contract_id}`}
                  className="glass-card rounded-lg p-6 hover:border-slate-600 transition-colors cursor-pointer"
                  onClick={() => navigate(`/analysis/${contract.contract_id}`)}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 bg-primary/20 rounded-md flex items-center justify-center">
                      <FileText className="w-5 h-5 text-primary" />
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      contract.status === 'analyzed' 
                        ? 'bg-success/20 text-success' 
                        : 'bg-slate-700 text-slate-300'
                    }`}>
                      {contract.status}
                    </span>
                  </div>
                  
                  <h4 className="font-bold mb-2 truncate" title={contract.filename}>
                    {contract.filename}
                  </h4>
                  
                  <p className="text-sm text-slate-400 mb-1">
                    {new Date(contract.upload_date).toLocaleDateString()}
                  </p>
                  
                  <p className="text-xs text-slate-500">
                    {(contract.file_size / 1024).toFixed(1)} KB
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
