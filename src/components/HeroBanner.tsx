import React from 'react';
import { PhoneCall, ShieldAlert, ArrowRight, CheckCircle2, GlobeLock } from 'lucide-react';

interface HeroBannerProps {
  lang: 'en' | 'kn';
  textSize: 'normal' | 'large';
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ lang, textSize }) => {
  return (
    <section className="relative overflow-x-hidden bg-gradient-to-b from-sky-50 via-white to-slate-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950 py-10 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Headline & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-100 dark:bg-sky-950 text-sky-800 dark:text-sky-300 text-xs font-semibold mx-auto lg:mx-0">
              <ShieldAlert className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />
              <span className="truncate">{lang === 'kn' ? 'ಸಮುದಾಯ ಸಬಲೀಕರಣ ಮತ್ತು ಆನ್‌ಲೈನ್ ಭದ್ರತೆ' : 'Community Cyber Safety & Fraud Prevention'}</span>
            </div>

            <h1 className={`font-bold tracking-tight text-slate-900 dark:text-white leading-tight ${textSize === 'large' ? 'text-3xl sm:text-4xl md:text-5xl' : 'text-2xl sm:text-3xl md:text-4xl'}`}>
              {lang === 'kn'
                ? 'ಆನ್‌ಲೈನ್ ವಂಚನೆಗಳನ್ನು ಗುರುತಿಸಿ, ಹಣ ಕಳೆದುಕೊಳ್ಳುವುದನ್ನು ತಡೆಯಿರಿ.'
                : 'Spot and Stop Online Scams Before Losing Your Hard-Earned Money.'}
            </h1>

            <p className={`text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0 ${textSize === 'large' ? 'text-base sm:text-lg' : 'text-sm sm:text-base'}`}>
              {lang === 'kn'
                ? 'ಬಾಗಲಕೋಟೆ ಜಿಲ್ಲೆಯ ನಿವಾಸಿಗಳು, ಹಿರಿಯ ನಾಗರಿಕರು ಮತ್ತು ಮೊದಲ ಬಾರಿಗೆ ಡಿಜಿಟಲ್ ಪಾವತಿ ಬಳಸುವವರಿಗಾಗಿ ಸರಳ ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್ ಭಾಷೆಯಲ್ಲಿ ಸಿದ್ಧಪಡಿಸಿದ ವಿಶ್ವಾಸಾರ್ಹ ಜಾಗೃತಿ ಮಾರ್ಗದರ್ಶಿ.'
                : 'Designed for everyday smartphone users, senior citizens, and first-time digital payment users in Bagalkot and across India. Plain-language awareness without confusing jargon.'}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
              <a
                href="#scams"
                className="w-full sm:w-auto min-h-[48px] px-6 py-3.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-semibold text-sm shadow-lg shadow-sky-600/25 flex items-center justify-center gap-2 transition-all"
              >
                <span>{lang === 'kn' ? 'ಸಾಮಾನ್ಯ ವಂಚನೆಗಳನ್ನು ತಿಳಿಯಿರಿ' : 'Explore Common Scams'}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#quiz"
                className="w-full sm:w-auto min-h-[48px] px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 font-semibold text-sm border border-slate-300 dark:border-slate-700 flex items-center justify-center gap-2 transition-all"
              >
                <span>{lang === 'kn' ? 'ನಿಮ್ಮ ಜಾಗೃತಿ ಪರೀಕ್ಷಿಸಿ' : 'Test Your Scam Awareness'}</span>
              </a>
            </div>

            {/* Quick trust metrics */}
            <div className="grid grid-cols-3 gap-3 pt-6 border-t border-slate-200 dark:border-slate-800 max-w-lg mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <span className="block font-bold text-lg sm:text-xl text-slate-900 dark:text-white tabular-nums">1930</span>
                <span className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">
                  {lang === 'kn' ? 'ರಾಷ್ಟ್ರೀಯ ಸಹಾಯವಾಣಿ' : 'Cyber Helpline'}
                </span>
              </div>
              <div className="text-center lg:text-left">
                <span className="block font-bold text-lg sm:text-xl text-emerald-600 dark:text-emerald-400 tabular-nums">24x7</span>
                <span className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">
                  {lang === 'kn' ? 'ತುರ್ತು ಸಹಾಯ' : 'Instant Help'}
                </span>
              </div>
              <div className="text-center lg:text-left">
                <span className="block font-bold text-lg sm:text-xl text-sky-600 dark:text-sky-400 tabular-nums">100%</span>
                <span className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">
                  {lang === 'kn' ? 'ಉಚಿತ ಮತ್ತು ಸುರಕ್ಷಿತ' : 'Free & Safe'}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Emergency Prominent Card */}
          <div className="lg:col-span-5 w-full">
            <div className="bg-gradient-to-br from-rose-500 to-red-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl shadow-red-600/20 relative overflow-hidden">
              <div className="absolute top-0 right-0 transform translate-x-4 -translate-y-4 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>

              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-white/20 rounded-2xl backdrop-blur shrink-0">
                  <PhoneCall className="w-6 h-6 text-white animate-bounce" />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider text-rose-200 font-semibold block">
                    {lang === 'kn' ? 'ತುರ್ತು ಸೈಬರ್ ಸಹಾಯವಾಣಿ' : 'Immediate Emergency'}
                  </span>
                  <a href="tel:1930" className="text-2xl sm:text-3xl font-black tracking-tight hover:underline">
                    1930
                  </a>
                </div>
              </div>

              <p className="text-rose-100 text-xs sm:text-sm leading-relaxed mb-6">
                {lang === 'kn'
                  ? 'ನೀವು ವಂಚನೆಗೆ ಒಳಗಾಗಿದ್ದರೆ, ಮೊದಲ 30 ನಿಮಿಷಗಳಲ್ಲಿ (Golden Hour) ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ ಹಣವನ್ನು ರಕ್ಷಿಸಿ.'
                  : 'If you or someone you know has fallen victim to cyber fraud, dial 1930 immediately within the first 30 minutes (Golden Hour) to freeze fraudulent transactions.'}
              </p>

              <div className="space-y-3 pt-2 border-t border-white/20">
                <a
                  href="tel:1930"
                  className="w-full min-h-[48px] py-3.5 px-4 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold rounded-xl text-sm flex items-center justify-center gap-2 shadow transition-all"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>{lang === 'kn' ? 'ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ' : 'Tap to Call 1930 Now'}</span>
                </a>

                <a
                  href="https://cybercrime.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[48px] py-3.5 px-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl text-sm flex items-center justify-center gap-2 backdrop-blur transition-all"
                >
                  <GlobeLock className="w-4 h-4" />
                  <span>{lang === 'kn' ? 'cybercrime.gov.in ಭೇಟಿ ನೀಡಿ' : 'Visit cybercrime.gov.in'}</span>
                </a>

                <div className="flex items-center justify-center gap-2 text-[11px] text-rose-200 pt-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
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
