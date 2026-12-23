import React, { useState } from 'react';
import { ShieldAlert, ShieldCheck, Search, Sparkles, AlertTriangle, CheckCircle2, ArrowRight, Loader2 } from 'lucide-react';

interface AiScamCheckerProps {
  lang: 'en' | 'kn';
  textSize: 'normal' | 'large';
}

interface ScamAnalysisResult {
  isScam: boolean;
  riskScore: number;
  scamType: string;
  redFlags: string[];
  summary: string;
  recommendedAction: string;
}

export const AiScamChecker: React.FC<AiScamCheckerProps> = ({ lang, textSize }) => {
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<ScamAnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const sampleScams = [
    {
      label: { en: 'KBC Lottery SMS', kn: 'KBC ಲಾಟರಿ SMS' },
      text: 'Dear Customer, your mobile number has won Rs. 25,00,000 in Kaun Banega Crorepati lucky draw. Claim now by contacting manager Sharma on WhatsApp at +919876543210.'
    },
    {
      label: { en: 'Electricity Bill SMS', kn: 'ವಿದ್ಯುತ್ ಬಿಲ್ SMS' },
      text: 'BESCOM Alert: Your power connection will be disconnected tonight at 10 PM due to pending bill update. Pay immediately via http://bescom-bill-pay.apk or call officer Ramesh.'
    },
    {
      label: { en: 'QR Code Cashback Scam', kn: 'QR ಕೋಡ್ ಕ್ಯಾಶ್‌ಬ್ಯಾಕ್ ವಂಚನೆ' },
      text: 'You have received a pending cashback reward of Rs. 4,500. Scan the attached QR code in your UPI app and enter your 4-digit UPI PIN to receive money.'
    },
    {
      label: { en: 'Safe Bank SMS (Control)', kn: 'ಸುರಕ್ಷಿತ ಬ್ಯಾಂಕ್ SMS' },
      text: 'Your HDFC Bank account ending 4021 was debited by INR 450.00 at Supermarket. Available balance: INR 12,450.00. Never share OTP with anyone.'
    }
  ];

  const handleAnalyze = async (textToAnalyze?: string) => {
    const text = textToAnalyze !== undefined ? textToAnalyze : inputMessage;
    if (!text.trim()) return;

    if (textToAnalyze !== undefined) {
      setInputMessage(textToAnalyze);
    }

    setLoading(true);
    setError(null);
    setAnalysis(null);

    try {
      const res = await fetch('/api/check-scam', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to analyze message.');
      }

      setAnalysis(data);
    } catch (err: any) {
      setError(err.message || 'An error occurred during analysis.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ai-checker" className="py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto overflow-x-hidden">
      <div className="bg-gradient-to-br from-sky-900 via-slate-900 to-slate-950 text-white rounded-3xl p-6 sm:p-10 shadow-2xl border border-sky-800/60 relative overflow-hidden">
        {/* Background ambient light */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/10 rounded-full blur-3xl pointer-events-none"></div>

        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 text-xs font-semibold">
            <Sparkles className="w-4 h-4 text-sky-400" />
            <span>{lang === 'kn' ? 'AI ಸ್ಕಾನ್ ಪರೀಕ್ಷಕ (AI Scam Inspector)' : 'AI Scam Inspector & Message Analyzer'}</span>
          </div>
          <h2 className={`font-bold tracking-tight ${textSize === 'large' ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl'}`}>
            {lang === 'kn' ? 'ಸಂದೇಶ ಅಥವಾ ಲಿಂಕ್ ನೈಜವೇ ಅಥವಾ ವಂಚನೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಿ' : 'Paste Any Message, SMS, Link or Mail to Check If It Is a Scam'}
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            {lang === 'kn'
              ? 'ನಿಮಗೆ ಬಂದಿರುವ ಯಾವುದೇ ಸಂದೇಶ ಅಥವಾ ಲಿಂಕ್ ಅನ್ನು ಇಲ್ಲಿ ಪೇಸ್ಟ್ ಮಾಡಿ. ನಮ್ಮ AI ವಿಶ್ಲೇಷಕವು ತಕ್ಷಣವೇ ಅದು ಸುರಕ್ಷಿತವೇ ಅಥವಾ ವಂಚನೆಯೇ ಎಂದು ಪತ್ತೆ ಮಾಡುತ್ತದೆ.'
              : 'Our AI-powered fraud analyzer scans pasted text, URLs, or SMS content for known cyber fraud patterns, risk scores, and hidden red flags.'}
          </p>
        </div>

        {/* Input & Sample Buttons Box */}
        <div className="space-y-6 max-w-3xl mx-auto">
          {/* Quick Sample Test Chips */}
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold block">
              {lang === 'kn' ? 'ತ್ವರಿತ ಮಾದರಿಗಳನ್ನು ಪರೀಕ್ಷಿಸಿ:' : 'Try Sample Test Messages:'}
            </span>
            <div className="flex flex-wrap gap-2">
              {sampleScams.map((sample, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAnalyze(sample.text)}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 border border-slate-700 transition-colors text-left"
                >
                  {sample.label[lang]}
                </button>
              ))}
            </div>
          </div>

          {/* Text Area Input */}
          <div className="space-y-3">
            <textarea
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder={
                lang === 'kn'
                  ? 'ಇಲ್ಲಿ ಸಂದೇಶ, SMS ಅಥವಾ ಲಿಂಕ್ ಅನ್ನು ಪೇಸ್ಟ್ ಮಾಡಿ...'
                  : 'Paste suspicious SMS, WhatsApp message, email, or link here...'
              }
              rows={4}
              className="w-full p-4 rounded-2xl bg-slate-800/90 border border-slate-700 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm sm:text-base resize-none"
            ></textarea>

            <button
              onClick={() => handleAnalyze()}
              disabled={loading || !inputMessage.trim()}
              className="w-full min-h-[50px] py-3.5 px-6 rounded-xl bg-sky-500 hover:bg-sky-400 disabled:opacity-50 text-slate-950 font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg shadow-sky-500/25 transition-all cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>{lang === 'kn' ? 'ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...' : 'Analyzing with AI...'}</span>
                </>
              ) : (
                <>
                  <Search className="w-5 h-5" />
                  <span>{lang === 'kn' ? 'ವಂಚನೆ ಪರೀಕ್ಷಿಸಿ (Analyze Message)' : 'Analyze Message for Scams'}</span>
                </>
              )}
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-4 rounded-2xl bg-rose-950/60 border border-rose-800 text-rose-200 text-sm">
              {error}
            </div>
          )}

          {/* Analysis Results Display */}
          {analysis && (
            <div className="mt-8 bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 animate-fadeIn shadow-2xl">
              {/* Verdict Header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
                <div className="flex items-center gap-4">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white shrink-0 ${
                      analysis.isScam ? 'bg-rose-600' : 'bg-emerald-600'
                    }`}
                  >
                    {analysis.isScam ? <ShieldAlert className="w-8 h-8" /> : <ShieldCheck className="w-8 h-8" />}
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider font-bold text-slate-400 block">
                      {lang === 'kn' ? 'AI ವಿಶ್ಲೇಷಣಾ ತೀರ್ಪು' : 'AI Analysis Verdict'}
                    </span>
                    <h3 className={`font-black text-xl sm:text-2xl ${analysis.isScam ? 'text-rose-400' : 'text-emerald-400'}`}>
                      {analysis.isScam
                        ? (lang === 'kn' ? '⚠️ ಹೆಚ್ಚಿನ ಅಪಾಯ / ವಂಚನೆ ಸಂದೇಶ!' : '⚠️ HIGH RISK / LIKELY SCAM')
                        : (lang === 'kn' ? '✅ ಸುರಕ್ಷಿತ / ನೈಜ ಸಂದೇಶ' : '✅ LIKELY SAFE / LEGITIMATE')}
                    </h3>
                  </div>
                </div>

                {/* Risk Score Meter */}
                <div className="bg-slate-800 px-4 py-3 rounded-2xl border border-slate-700 text-center shrink-0 w-full sm:w-auto">
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-semibold">
                    {lang === 'kn' ? 'ಅಪಾಯದ ಅಂಕ (Risk Score)' : 'Risk Score'}
                  </span>
                  <span className={`text-2xl font-black ${analysis.riskScore >= 70 ? 'text-rose-400' : analysis.riskScore >= 40 ? 'text-amber-400' : 'text-emerald-400'}`}>
                    {analysis.riskScore}/100
                  </span>
                </div>
              </div>

              {/* Scam Type & Summary */}
              <div className="space-y-4">
                <div>
                  <span className="text-xs uppercase tracking-wider font-bold text-sky-400 block mb-1">
                    {lang === 'kn' ? 'ವಂಚನೆಯ ವಿಧ / ವರ್ಗ' : 'Identified Scam Category'}
                  </span>
                  <span className="inline-block px-3 py-1 rounded-lg bg-sky-950 text-sky-300 font-bold text-sm border border-sky-800">
                    {analysis.scamType}
                  </span>
                </div>

                <div>
                  <span className="text-xs uppercase tracking-wider font-bold text-slate-400 block mb-1">
                    {lang === 'kn' ? 'ವಿವರಣೆ (Summary)' : 'Detailed Summary'}
                  </span>
                  <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                    {analysis.summary}
                  </p>
                </div>
              </div>

              {/* Red Flags Identified */}
              {analysis.redFlags && analysis.redFlags.length > 0 && (
                <div className="bg-rose-950/30 border border-rose-900/50 p-4 rounded-2xl space-y-2">
                  <div className="flex items-center gap-2 text-rose-400 font-semibold text-xs uppercase tracking-wider">
                    <AlertTriangle className="w-4 h-4" />
                    <span>{lang === 'kn' ? 'ಪತ್ತೆಯಾದ ಎಚ್ಚರಿಕೆ ಚಿಹ್ನೆಗಳು (Red Flags)' : 'Detected Suspicious Red Flags'}</span>
                  </div>
                  <ul className="space-y-1.5">
                    {analysis.redFlags.map((flag, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                        <span className="text-rose-500 font-bold">•</span>
                        <span>{flag}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Recommended Action */}
              <div className="bg-emerald-950/30 border border-emerald-900/50 p-4 rounded-2xl space-y-2">
                <div className="flex items-center gap-2 text-emerald-400 font-semibold text-xs uppercase tracking-wider">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{lang === 'kn' ? 'ತೆಗೆದುಕೊಳ್ಳಬೇಕಾದ ಸುರಕ್ಷಿತ ಕ್ರಮ (Recommended Action)' : 'Recommended Action'}</span>
                </div>
                <p className="text-slate-200 text-xs sm:text-sm leading-relaxed">
                  {analysis.recommendedAction}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
