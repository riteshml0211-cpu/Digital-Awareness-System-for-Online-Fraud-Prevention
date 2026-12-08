import React from 'react';
import { ShieldCheck, GraduationCap } from 'lucide-react';

interface FooterProps {
  lang: 'en' | 'kn';
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 px-4 sm:px-6 lg:px-8 border-t border-slate-800 overflow-x-hidden">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-600 flex items-center justify-center text-white shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <span className="font-bold text-white text-base block">
                {lang === 'kn' ? 'ಡಿಜಿಟಲ್ ಜಾಗೃತಿ ವ್ಯವಸ್ಥೆ' : 'Digital Awareness System'}
              </span>
              <span className="text-xs text-slate-400 block">
                {lang === 'kn' ? 'ಆನ್‌ಲೈನ್ ವಂಚನೆ ತಡೆಗಟ್ಟುವಿಕೆ' : 'Online Fraud Prevention Initiative'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-400 bg-slate-800/80 px-4 py-3 rounded-xl border border-slate-700 text-center md:text-right">
            <GraduationCap className="w-4 h-4 text-sky-400 shrink-0" />
            <span className="break-words">
              {lang === 'kn'
                ? 'ಕಂಪ್ಯೂಟರ್ ಸೈನ್ಸ್ ಮತ್ತು ಇಂಜಿನಿಯರಿಂಗ್ ವಿಭಾಗ, ಬಸವೇಶ್ವರ ಇಂಜಿನಿಯರಿಂಗ್ ಕಾಲೇಜು, ಬಾಗಲಕೋಟೆ'
                : 'Dept. of Computer Science & Engineering, Basaveshwar Engineering College, Bagalkot'}
            </span>
          </div>
        </div>

        {/* Mandatory Disclaimer */}
        <div className="bg-slate-950/60 p-5 rounded-2xl border border-slate-800/80 text-xs text-slate-400 leading-relaxed text-center md:text-left break-words">
          <strong className="text-slate-300 block mb-1">
            {lang === 'kn' ? 'ಹಕ್ಕುತ್ಯಾಗ (Disclaimer):' : 'Official Disclaimer:'}
          </strong>
          {lang === 'kn'
            ? 'ಈ ವೇದಿಕೆಯು ಶೈಕ್ಷಣಿಕ ಸಮುದಾಯ ಜಾಗೃತಿ ಮಾದರಿಯಾಗಿದೆ (Educational Prototype). ಇದು ಯಾವುದೇ ದೂರುಗಳನ್ನು ತನಿಖೆ ಮಾಡುವುದಿಲ್ಲ ಅಥವಾ ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗಳಿಗೆ ಬದಲಿಯಾಗಿಲ್ಲ. ಅಧಿಕೃತ ಸರ್ಕಾರದ ವೆಬ್‌ಸೈಟ್‌ಗಳಲ್ಲಿ ಯಾವಾಗಲೂ ಪ್ರಸ್ತುತ ಸೂಚನೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.'
            : 'This platform is an educational community awareness prototype. It does not investigate complaints or replace official portals. Always verify current instructions on official government websites.'}
        </div>

        <div className="pt-6 border-t border-slate-800 text-center text-xs text-slate-400">
          <p>© 2026 Digital Awareness System. Bagalkot Community Project Prototype.</p>
        </div>
      </div>
    </footer>
  );
};
