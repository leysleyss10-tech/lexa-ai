import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, FileText, Loader2, AlertTriangle, CheckCircle2, TrendingDown, TrendingUp, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

export default function ContractAnalysis() {
  const { contractId } = useParams();
  const navigate = useNavigate();
  const [contract, setContract] = useState(null);
  const [report, setReport] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadContractAndReport();
  }, [contractId]);

  const loadContractAndReport = async () => {
    try {
      // Load contract
      const contractRes = await axios.get(
        `${BACKEND_URL}/api/contracts/${contractId}`,
        { withCredentials: true }
      );
      setContract(contractRes.data);

      // Check if analysis already exists
      if (contractRes.data.status === 'analyzed') {
        // Will be loaded when we start analysis
      }
      
      setLoading(false);
    } catch (error) {
      console.error('Failed to load contract:', error);
      toast.error('Failed to load contract');
      navigate('/dashboard');
    }
  };

  const startAnalysis = async () => {
    setAnalyzing(true);
    try {
      const response = await axios.post(
        `${BACKEND_URL}/api/analysis/check-compliance/${contractId}`,
        {},
        { withCredentials: true }
      );
      
      setReport(response.data);
      toast.success('Analysis complete!');
    } catch (error) {
      console.error('Analysis error:', error);
      toast.error('Analysis failed. Please try again.');
    } finally {
      setAnalyzing(false);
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
          <div className="flex items-center justify-between">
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
                <span className="text-xl font-serif font-bold">Contract Analysis</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Contract Info */}
        <div data-testid="contract-info" className="glass-card rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-primary/20 rounded-md flex items-center justify-center">
                <FileText className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-bold">{contract?.filename}</h2>
                <p className="text-sm text-slate-400">
                  Uploaded on {new Date(contract?.upload_date).toLocaleString()}
                </p>
              </div>
            </div>
            
            {!report && (
              <Button
                onClick={startAnalysis}
                disabled={analyzing}
                data-testid="start-analysis-button"
                className="bg-accent hover:bg-accent-hover text-white font-bold px-6 py-3"
              >
                {analyzing ? (
                  <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Analyzing...</>
                ) : (
                  <>Start AI Analysis</>
                )}
              </Button>
            )}
          </div>
        </div>

        {/* Analysis Results */}
        {report && (
          <div data-testid="analysis-report" className="space-y-8">
            {/* Compliance Score */}
            <div className="glass-card-heavy rounded-lg p-8">
              <h3 className="text-2xl font-serif font-bold mb-6">Compliance Score</h3>
              <div className="flex items-center space-x-6">
                <div className="relative w-32 h-32">
                  <svg className="w-32 h-32 transform -rotate-90">
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="#1E293B"
                      strokeWidth="12"
                      fill="none"
                    />
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke={report.compliance_score >= 80 ? '#10B981' : report.compliance_score >= 60 ? '#F59E0B' : '#EF4444'}
                      strokeWidth="12"
                      fill="none"
                      strokeDasharray={`${(report.compliance_score / 100) * 352} 352`}
                      className="transition-all duration-1000"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-3xl font-bold">{Math.round(report.compliance_score)}%</span>
                  </div>
                </div>
                
                <div>
                  <p className="text-lg font-bold mb-2">
                    {report.compliance_score >= 80 ? 'Good Compliance' : 
                     report.compliance_score >= 60 ? 'Needs Attention' : 'High Risk'}
                  </p>
                  <p className="text-sm text-slate-400">
                    {report.summary || 'Your contract has been analyzed against current regulations.'}
                  </p>
                </div>
              </div>
            </div>

            {/* Risk Summary Dashboard */}
            {report.overall_risk_score !== undefined && (
              <div className="grid md:grid-cols-4 gap-4 mb-8">
                <div className="glass-card-heavy rounded-lg p-6 border-2 border-primary/50">
                  <div className="text-xs text-slate-400 mb-2">Overall Risk Score</div>
                  <div className="text-4xl font-bold text-primary">{report.overall_risk_score}%</div>
                </div>
                <div className="glass-card rounded-lg p-6">
                  <div className="text-xs text-slate-400 mb-2">Total Risks Found</div>
                  <div className="text-4xl font-bold">{report.total_risks || 0}</div>
                </div>
                <div className="glass-card rounded-lg p-6">
                  <div className="text-xs text-slate-400 mb-2">High Risk</div>
                  <div className="text-4xl font-bold text-danger">{report.high_risk_count || 0}</div>
                </div>
                <div className="glass-card rounded-lg p-6">
                  <div className="text-xs text-slate-400 mb-2">Medium Risk</div>
                  <div className="text-4xl font-bold text-accent">{report.medium_risk_count || 0}</div>
                </div>
              </div>
            )}

            {/* Contract Analysis Report */}
            {report.analysis_text && (
              <div className="glass-card rounded-lg p-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-serif font-bold flex items-center">
                    <Shield className="w-6 h-6 mr-3 text-primary" />
                    Contract Risk Analysis
                  </h3>
                  <span className="text-xs text-slate-500">
                    Powered by ContractGuard AI
                  </span>
                </div>
                <div className="bg-slate-950 rounded-lg p-6 border border-slate-800">
                  <div className="text-slate-200 whitespace-pre-wrap leading-relaxed text-sm space-y-4">
                    {report.analysis_text}
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                  <span className="italic">
                    This is an AI-assisted analysis. Consult qualified legal counsel for binding advice.
                  </span>
                  <span>
                    Analyzed: {new Date(report.analysis_date).toLocaleString()}
                  </span>
                </div>
              </div>
            )}

            {/* Issues Found */}
            <div className="glass-card rounded-lg p-8">
              <h3 className="text-2xl font-serif font-bold mb-6 flex items-center">
                <AlertTriangle className="w-6 h-6 mr-3 text-accent" />
                Issues Found ({report.issues_found?.length || 0})
              </h3>
              
              {report.issues_found && report.issues_found.length > 0 ? (
                <div className="space-y-4">
                  {report.issues_found.map((issue, index) => (
                    <div
                      key={index}
                      data-testid={`issue-${index}`}
                      className={`p-4 rounded-lg border ${
                        issue.severity === 'high' 
                          ? 'bg-danger/10 border-danger/30' 
                          : issue.severity === 'medium'
                          ? 'bg-accent/10 border-accent/30'
                          : 'bg-slate-800/50 border-slate-700'
                      }`}
                    >
                      <div className="flex items-start space-x-3">
                        {issue.severity === 'high' ? (
                          <TrendingDown className="w-5 h-5 text-danger mt-0.5 flex-shrink-0" />
                        ) : issue.severity === 'medium' ? (
                          <AlertTriangle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                        ) : (
                          <TrendingUp className="w-5 h-5 text-slate-400 mt-0.5 flex-shrink-0" />
                        )}
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <span className={`px-2 py-0.5 rounded-full text-xs font-bold uppercase ${
                              issue.severity === 'high' ? 'bg-danger/20 text-danger' :
                              issue.severity === 'medium' ? 'bg-accent/20 text-accent' :
                              'bg-slate-700 text-slate-300'
                            }`}>
                              {issue.severity}
                            </span>
                            {issue.regulation_id && (
                              <span className="text-xs text-slate-500 font-mono">
                                {issue.regulation_id}
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-slate-300">{issue.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <CheckCircle2 className="w-12 h-12 text-success mx-auto mb-3" />
                  <p className="text-slate-400">No compliance issues detected!</p>
                </div>
              )}
            </div>

            {/* Recommendations */}
            <div className="glass-card rounded-lg p-8">
              <h3 className="text-2xl font-serif font-bold mb-6 flex items-center">
                <CheckCircle2 className="w-6 h-6 mr-3 text-success" />
                Recommendations
              </h3>
              
              {report.recommendations && report.recommendations.length > 0 ? (
                <ul className="space-y-3">
                  {report.recommendations.map((rec, index) => (
                    <li key={index} data-testid={`recommendation-${index}`} className="flex items-start space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-slate-300">{rec}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-slate-400 text-sm">No specific recommendations at this time.</p>
              )}
            </div>
          </div>
        )}

        {/* Empty State */}
        {!report && !analyzing && (
          <div data-testid="empty-state" className="glass-card rounded-lg p-12 text-center">
            <Shield className="w-16 h-16 text-slate-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Ready to Analyze</h3>
            <p className="text-slate-400 mb-6">
              Click "Start AI Analysis" to check your contract against the latest regulations
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
