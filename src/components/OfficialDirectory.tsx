import React from 'react';
import { officialResourcesData, emergencyActionStepsData } from '../data/content';
import { ExternalLink, Clock } from 'lucide-react';

interface OfficialDirectoryProps {
  lang: 'en' | 'kn';
  textSize: 'normal' | 'large';
}

export const OfficialDirectory: React.FC<OfficialDirectoryProps> = ({ lang, textSize }) => {
  return (
    <section id="directory" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 sm:space-y-16 overflow-x-hidden">
      {/* 30-Minute Emergency Action Guide */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-800">
        <div className="max-w-3xl mb-8 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 text-xs font-semibold">
            <Clock className="w-4 h-4 text-rose-400 shrink-0" />
            <span className="truncate">{lang === 'kn' ? 'ಗೋಲ್ಡನ್ ಹವರ್ ತುರ್ತು ಮಾರ್ಗದರ್ಶಿ' : 'The Golden Hour Emergency Response'}</span>
          </div>
          <h3 className={`font-bold tracking-tight ${textSize === 'large' ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'}`}>
            {lang === 'kn' ? 'ವಂಚನೆಗೆ ಒಳಗಾದ ಮೊದಲ 30 ನಿಮಿಷಗಳಲ್ಲಿ ಏನು ಮಾಡಬೇಕು?' : 'What To Do in the First 30 Minutes If Scammed'}
          </h3>
          <p className="text-slate-300 text-xs sm:text-sm md:text-base leading-relaxed">
            {lang === 'kn'
              ? 'ತ್ವರಿತವಾಗಿ ಕ್ರಮ ಕೈಗೊಂಡರೆ ಕಳೆದುಹೋದ ಹಣವನ್ನು ಮರಳಿ ಪಡೆಯುವ ಅಥವಾ ಬ್ಯಾಂಕ್ ಖಾತೆಯಲ್ಲಿ ತಡೆಹಿಡಿಯುವ ಸಾಧ್ಯತೆ ಹೆಚ್ಚು.'
              : 'Acting immediately within the first 30 minutes significantly increases the chance of freezing fraudulent transfers and recovering lost funds.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {emergencyActionStepsData.map((step) => (
            <div key={step.step} className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-5 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-sky-600 flex items-center justify-center font-bold text-white text-lg shrink-0">
                {step.step}
              </div>
              <h4 className="font-bold text-base text-white">{step.title[lang]}</h4>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed break-words">
                {step.desc[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Official Directory Grid */}
      <div className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-widest font-bold text-sky-600 dark:text-sky-400">
            {lang === 'kn' ? 'ಅಧಿಕೃತ ಮೂಲಗಳು' : 'Verified Government Resources'}
          </span>
          <h3 className={`font-bold text-slate-900 dark:text-white ${textSize === 'large' ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'}`}>
            {lang === 'kn' ? 'ಅಧಿಕೃತ ಸಹಾಯವಾಣಿ ಮತ್ತು ಪೋರ್ಟಲ್ ನಿರ್ದೇಶಿಕೆ' : 'Official Sources & Reporting Directory (India)'}
          </h3>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base">
            {lang === 'kn'
              ? 'ಭಾರತ ಸರ್ಕಾರ ಮತ್ತು ರಿಸರ್ವ್ ಬ್ಯಾಂಕಿನ ಅಧಿಕೃತ ಲಿಂಕ್‌ಗಳು ಮತ್ತು ಸಂಪರ್ಕ ಸಂಖ್ಯೆಗಳು.'
              : 'Direct verified links to official Indian reporting portals and consumer safeguard resources.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {officialResourcesData.map((res, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-4 hover:border-sky-500 dark:hover:border-sky-500 transition-all overflow-x-hidden"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 shrink-0">
                    {res.type.toUpperCase()}
                  </span>
                  <span className="font-mono font-bold text-sky-600 dark:text-sky-400 text-xs sm:text-sm truncate">
                    {res.contact}
                  </span>
                </div>

                <h4 className={`font-bold text-slate-900 dark:text-white break-words ${textSize === 'large' ? 'text-lg sm:text-xl' : 'text-base sm:text-lg'}`}>
                  {res.name[lang]}
                </h4>

                <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed break-words">
                  {res.description[lang]}
                </p>
              </div>

              {res.url && (
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                  <a
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline"
                  >
                    <span>{lang === 'kn' ? 'ವೆಬ್‌ಸೈಟ್‌ಗೆ ಭೇಟಿ ನೀಡಿ' : 'Visit Official Portal'}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
