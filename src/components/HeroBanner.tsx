import React from 'react';
import { PhoneCall, ShieldAlert, ArrowRight, CheckCircle2, GlobeLock } from 'lucide-react';

interface HeroBannerProps {
  lang: 'en' | 'kn';
  textSize: 'normal' | 'large';
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ lang, textSize }) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-sky-50 via-white to-slate-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950 py-12 lg:py-20 px-4 lg:px-8 border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Headline & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-950 text-sky-800 dark:text-sky-300 text-xs font-semibold">
              <ShieldAlert className="w-4 h-4 text-sky-600 dark:text-sky-400" />
              <span>{lang === 'kn' ? 'ಸಮುದಾಯ ಸಬಲೀಕರಣ ಮತ್ತು ಆನ್‌ಲೈನ್ ಭದ್ರತೆ' : 'Community Cyber Safety & Fraud Prevention'}</span>
            </div>

            <h1 className={`font-bold tracking-tight text-slate-900 dark:text-white leading-tight ${textSize === 'large' ? 'text-4xl md:text-5xl' : 'text-3xl md:text-4xl'}`}>
              {lang === 'kn'
                ? 'ಆನ್‌ಲೈನ್ ವಂಚನೆಗಳನ್ನು ಗುರುತಿಸಿ, ಹಣ ಕಳೆದುಕೊಳ್ಳುವುದನ್ನು ತಡೆಯಿರಿ.'
                : 'Spot and Stop Online Scams Before Losing Your Hard-Earned Money.'}
            </h1>

            <p className={`text-slate-600 dark:text-slate-300 leading-relaxed ${textSize === 'large' ? 'text-lg' : 'text-base'}`}>
              {lang === 'kn'
                ? 'ಬಾಗಲಕೋಟೆ ಜಿಲ್ಲೆಯ ನಿವಾಸಿಗಳು, ಹಿರಿಯ ನಾಗರಿಕರು ಮತ್ತು ಮೊದಲ ಬಾರಿಗೆ ಡಿಜಿಟಲ್ ಪಾವತಿ ಬಳಸುವವರಿಗಾಗಿ ಸರಳ ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್ ಭಾಷೆಯಲ್ಲಿ ಸಿದ್ಧಪಡಿಸಿದ ವಿಶ್ವಾಸಾರ್ಹ ಜಾಗೃತಿ ಮಾರ್ಗದರ್ಶಿ.'
                : 'Designed for everyday smartphone users, senior citizens, and first-time digital payment users in Bagalkot and across India. Plain-language awareness without confusing technical jargon.'}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#scams"
                className="px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-semibold text-sm shadow-lg shadow-sky-600/25 flex items-center gap-2 transition-all"
              >
                <span>{lang === 'kn' ? 'ಸಾಮಾನ್ಯ ವಂಚನೆಗಳನ್ನು ತಿಳಿಯಿರಿ' : 'Explore Common Scams'}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#quiz"
                className="px-6 py-3 rounded-xl bg-white hover:bg-slate-50 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 font-semibold text-sm border border-slate-300 dark:border-slate-700 flex items-center gap-2 transition-all"
              >
                <span>{lang === 'kn' ? 'ನಿಮ್ಮ ಜಾಗೃತಿ ಪರೀಕ್ಷಿಸಿ' : 'Test Your Scam Awareness'}</span>
              </a>
            </div>

            {/* Quick trust metrics */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200 dark:border-slate-800">
              <div>
                <span className="block font-bold text-xl text-slate-900 dark:text-white tabular-nums">1930</span>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {lang === 'kn' ? 'ರಾಷ್ಟ್ರೀಯ ಸಹಾಯವಾಣಿ' : 'Cyber Crime Helpline'}
                </span>
              </div>
              <div>
                <span className="block font-bold text-xl text-emerald-600 dark:text-emerald-400 tabular-nums">24x7</span>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {lang === 'kn' ? 'ತಕ್ಷಣದ ತುರ್ತು ಸಹಾಯ' : 'Instant Reporting'}
                </span>
              </div>
              <div>
                <span className="block font-bold text-xl text-sky-600 dark:text-sky-400 tabular-nums">100%</span>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {lang === 'kn' ? 'ಉಚಿತ ಮತ್ತು ಸುರಕ್ಷಿತ' : 'Free & Educational'}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Emergency Prominent Card */}
          <div className="lg:col-span-5">
            <div className="bg-gradient-to-br from-rose-500 to-red-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl shadow-red-600/20 relative overflow-hidden">
              <div className="absolute top-0 right-0 transform translate-x-4 -translate-y-4 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>

              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-white/20 rounded-2xl backdrop-blur">
                  <PhoneCall className="w-7 h-7 text-white animate-bounce" />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider text-rose-200 font-semibold block">
                    {lang === 'kn' ? 'ತುರ್ತು ಸೈಬರ್ ಸಹಾಯವಾಣಿ' : 'Immediate Emergency Helpline'}
                  </span>
                  <h3 className="text-2xl font-black tracking-tight">1930</h3>
                </div>
              </div>

              <p className="text-rose-100 text-sm leading-relaxed mb-6">
                {lang === 'kn'
                  ? 'ನೀವು ಅಥವಾ ನಿಮ್ಮ ಪರಿಚಯದವರು ಆನ್‌ಲೈನ್ ವಂಚನೆಗೆ ಒಳಗಾಗಿದ್ದರೆ, ಮೊದಲ 30 ನಿಮಿಷಗಳಲ್ಲಿ (Golden Hour) ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ ಹಣವನ್ನು ರಕ್ಷಿಸಿ.'
                  : 'If you or someone you know has fallen victim to cyber fraud, dial 1930 immediately within the first 30 minutes (Golden Hour) to freeze fraudulent transactions.'}
              </p>

              <div className="space-y-3 pt-2 border-t border-white/20">
                <a
                  href="https://cybercrime.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 bg-white text-red-700 hover:bg-rose-50 font-bold rounded-xl text-sm flex items-center justify-center gap-2 shadow transition-all"
                >
                  <GlobeLock className="w-4 h-4" />
                  <span>{lang === 'kn' ? 'cybercrime.gov.in ಗೆ ಭೇಟಿ ನೀಡಿ' : 'Visit cybercrime.gov.in'}</span>
                </a>

                <div className="flex items-center justify-center gap-2 text-xs text-rose-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                  <span>{lang === 'kn' ? 'ಭಾರತ ಸರ್ಕಾರದ ಅಧಿಕೃತ ಪೋರ್ಟಲ್' : 'Official Govt of India Portal'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
