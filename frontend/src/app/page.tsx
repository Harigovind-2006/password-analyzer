'use client';

import { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  ShieldAlert, 
  AlertTriangle,
  Lightbulb,
  CheckCircle2,
  XCircle,
  Eye,
  EyeOff
} from 'lucide-react';

interface AnalysisResult {
  score: number;
  strengthLabel: string;
  entropy: number;
  vulnerabilities: string[];
  suggestions: string[];
  details: {
    length: number;
    hasUpper: boolean;
    hasLower: boolean;
    hasNumber: boolean;
    hasSymbol: boolean;
  }
}

export default function PasswordStrength() {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    const analyzePassword = async () => {
      if (!password) {
        setResult(null);
        return;
      }

      setLoading(true);
      try {
        const response = await fetch('http://localhost:3001/api/analyze', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ password }),
        });
        const data = await response.json();
        setResult(data);
      } catch (error) {
        console.error('Failed to analyze password:', error);
      } finally {
        setLoading(false);
      }
    };

    const debounceTimer = setTimeout(() => {
      analyzePassword();
      setIsTyping(false);
    }, 400);

    return () => clearTimeout(debounceTimer);
  }, [password]);

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
    setIsTyping(true);
  };

  const getScoreColor = (score: number) => {
    if (score < 40) return 'rgb(239, 68, 68)'; // red-500
    if (score < 80) return 'rgb(234, 179, 8)'; // yellow-500
    return 'rgb(34, 197, 94)'; // green-500
  };

  const getScoreWidth = (score: number) => {
    return `${Math.max(5, score)}%`;
  };

  return (
    <main className="min-h-screen relative flex items-center justify-center p-4 sm:p-8">
      {/* Background glow animation */}
      <div className="bg-glow"></div>

      <div className="w-full max-w-3xl z-10 grid grid-cols-1 md:grid-cols-[1fr,300px] gap-6">
        
        {/* Main Column */}
        <div className="flex flex-col gap-6">
          <div className="glass-card rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <ShieldCheck className="w-8 h-8 text-[#6366f1]" />
              <h1 className="text-2xl font-bold tracking-tight">
                Password <span className="text-gradient">Analyzer</span>
              </h1>
            </div>

            <div className="relative mb-8">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={handlePasswordChange}
                placeholder="Type a password..."
                className="w-full bg-[rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.1)] rounded-xl py-4 px-5 text-lg outline-none transition-all focus:border-[#6366f1] focus:ring-2 focus:ring-[#6366f1]/20 font-mono placeholder:font-sans placeholder:text-gray-500"
              />
              <button 
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {/* Score Bar */}
            <div className="mb-4">
              <div className="flex justify-between items-end mb-2">
                <span className="text-sm font-medium text-gray-300">Strength Score</span>
                <span className="text-2xl font-bold" style={{ color: result ? getScoreColor(result.score) : '#6b7280' }}>
                  {result ? result.score : 0} <span className="text-sm text-gray-500 font-normal">/ 100</span>
                </span>
              </div>
              <div className="h-3 w-full bg-[rgba(255,255,255,0.05)] rounded-full overflow-hidden">
                <div 
                  className="h-full transition-all-bounce rounded-full relative overflow-hidden"
                  style={{ 
                    width: result ? getScoreWidth(result.score) : '0%',
                    backgroundColor: result ? getScoreColor(result.score) : 'transparent'
                  }}
                >
                  <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                </div>
              </div>
              <div className="mt-2 text-right">
                <span className={`text-sm font-semibold transition-colors`} style={{ color: result ? getScoreColor(result.score) : '#6b7280' }}>
                  {result ? result.strengthLabel : 'Waiting...'}
                </span>
              </div>
            </div>

            {/* Entropy */}
            <div className="p-4 rounded-xl bg-[rgba(0,0,0,0.2)] border border-[rgba(255,255,255,0.05)] flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-gray-300">Entropy</h3>
                <p className="text-xs text-gray-500">Log₂(Charset) × Length</p>
              </div>
              <div className="text-xl font-bold font-mono">
                {result ? result.entropy : 0} <span className="text-xs text-gray-500 font-sans">bits</span>
              </div>
            </div>
          </div>

          {/* Details Checkboxes */}
          <div className="glass-card rounded-2xl p-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-200">Character Diversity</h3>
            <div className="grid grid-cols-2 gap-3">
              <RequirementItem fulfilled={result?.details.length !== undefined && result.details.length >= 8} label="8+ chars" />
              <RequirementItem fulfilled={result?.details.hasUpper} label="Uppercase" />
              <RequirementItem fulfilled={result?.details.hasLower} label="Lowercase" />
              <RequirementItem fulfilled={result?.details.hasNumber} label="Number" />
              <RequirementItem fulfilled={result?.details.hasSymbol} label="Symbol" />
            </div>
          </div>
        </div>

        {/* Sidebar Column */}
        <div className="flex flex-col gap-6">
          {/* Vulnerabilities */}
          <div className="glass-card rounded-2xl p-6 flex-1 flex flex-col">
            <div className="flex items-center gap-2 mb-4">
              <ShieldAlert className="w-5 h-5 text-red-400" />
              <h3 className="text-lg font-semibold text-gray-200">Vulnerabilities</h3>
            </div>
            <div className="flex-1">
              {!result || result.vulnerabilities.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-gray-500 py-8">
                  <ShieldCheck className="w-12 h-12 mb-2 opacity-20" />
                  <p className="text-sm text-center">No vulnerabilities detected matching criteria.</p>
                </div>
              ) : (
                <ul className="space-y-3">
                  {result.vulnerabilities.map((vuln, i) => (
                    <li key={i} className="flex gap-3 text-sm text-gray-300 bg-red-500/10 border border-red-500/20 p-3 rounded-lg">
                      <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                      <span>{vuln}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Suggestions */}
          <div className="glass-card rounded-2xl p-6 flex-1 flex flex-col">
            <div className="flex items-center gap-2 mb-4">
              <Lightbulb className="w-5 h-5 text-yellow-400" />
              <h3 className="text-lg font-semibold text-gray-200">Suggestions</h3>
            </div>
            <div className="flex-1">
              {!result || result.suggestions.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-gray-500 py-8">
                  <Lightbulb className="w-12 h-12 mb-2 opacity-20" />
                  <p className="text-sm text-center">Ideas for improvement will appear here.</p>
                </div>
              ) : (
                <ul className="space-y-3">
                  {result.suggestions.map((sug, i) => (
                    <li key={i} className="flex gap-3 text-sm text-gray-300 bg-yellow-500/5 border border-yellow-500/10 p-3 rounded-lg">
                      <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full shrink-0 mt-1.5"></div>
                      <span>{sug}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}

function RequirementItem({ fulfilled, label }: { fulfilled?: boolean, label: string }) {
  return (
    <div className={`flex items-center gap-2 text-sm transition-colors ${fulfilled ? 'text-green-400' : 'text-gray-500'}`}>
      {fulfilled ? (
        <CheckCircle2 className="w-4 h-4" />
      ) : (
        <XCircle className="w-4 h-4" />
      )}
      <span>{label}</span>
    </div>
  );
}
