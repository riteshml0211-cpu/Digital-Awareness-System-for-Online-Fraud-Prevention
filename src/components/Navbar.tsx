import React from 'react';
import { ShieldCheck, Volume2, VolumeX, Globe, Type } from 'lucide-react';
import { speechHelper } from '../utils/speech';

interface NavbarProps {
  lang: 'en' | 'kn';
  setLang: (l: 'en' | 'kn') => void;
  textSize: 'normal' | 'large';
  setTextSize: (s: 'normal' | 'large') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, setLang, textSize, setTextSize }) => {
  const [speaking, setSpeaking] = React.useState(false);

  const handleReadPage = () => {
    if (speaking) {
      speechHelper.stop();
      setSpeaking(false);
    } else {
      const summaryText =
        lang === 'kn'
          ? 'ಡಿಜಿಟಲ್ ಜಾಗೃತಿ ವ್ಯವಸ್ಥೆಗೆ ಸ್ವಾಗತ. ಆನ್‌ಲೈನ್ ವಂಚನೆಗಳನ್ನು ತಡೆಯಲು ಮತ್ತು ಸುರಕ್ಷಿತವಾಗಿರಲು ನಮ್ಮ ಸಹಾಯವಾಣಿ 1930 ಗೆ ಕರೆ ಮಾಡಿ.'
          : 'Welcome to Digital Awareness System for Online Fraud Prevention. Spot scams, test your awareness, and stay safe with National Helpline 1930.';
      speechHelper.speak(summaryText, lang, () => setSpeaking(false));
      setSpeaking(true);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-slate-200 dark:border-slate-800 px-4 lg:px-8 py-3 transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Zone 1: Brand */}
        <a href="#" className="flex items-center gap-2 text-slate-900 dark:text-white shrink-0 group">
          <div className="w-9 h-9 rounded-xl bg-sky-600 dark:bg-sky-500 flex items-center justify-center text-white shadow-md shadow-sky-600/20 group-hover:scale-105 transition-transform">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <span className="font-bold text-base md:text-lg tracking-tight block">
              {lang === 'kn' ? 'ಡಿಜಿಟಲ್ ಜಾಗೃತಿ ವ್ಯವಸ್ಥೆ' : 'Digital Awareness System'}
            </span>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 block -mt-1">
              {lang === 'kn' ? 'ಬಾಗಲಕೋಟೆ ಸಮುದಾಯ ಜಾಲ' : 'Bagalkot Community Portal'}
            </span>
          </div>
        </a>

        {/* Zone 2: Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
          <a href="#scams" className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors whitespace-nowrap">
            {lang === 'kn' ? 'ಸಾಮಾನ್ಯ ವಂಚನೆಗಳು' : 'Common Scams'}
          </a>
          <a href="#checklist" className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors whitespace-nowrap">
            {lang === 'kn' ? 'ಸುರಕ್ಷತಾ ಪಟ್ಟಿ' : 'Safety Checklist'}
          </a>
          <a href="#quiz" className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors whitespace-nowrap">
            {lang === 'kn' ? 'ರಸಪ್ರಶ್ನೆ' : 'Spot the Scam Quiz'}
          </a>
          <a href="#directory" className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors whitespace-nowrap">
            {lang === 'kn' ? 'ಅಧಿಕೃತ ಸಹಾಯವಾಣಿ' : 'Official Directory'}
          </a>
        </nav>

        {/* Zone 3: Controls (Language, Text Size, Audio) */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Read Aloud Button */}
          <button
            onClick={handleReadPage}
            title={lang === 'kn' ? 'ಪುಟ ಓದಿ (Read Aloud)' : 'Read Aloud Audio'}
            className={`p-2 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors ${
              speaking
                ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300 border border-amber-300'
                : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200'
            }`}
          >
            {speaking ? <VolumeX className="w-4 h-4 animate-pulse" /> : <Volume2 className="w-4 h-4" />}
            <span className="hidden sm:inline">{speaking ? (lang === 'kn' ? 'ನಿಲ್ಲಿಸಿ' : 'Stop') : (lang === 'kn' ? 'ಧ್ವನಿ' : 'Audio')}</span>
          </button>

          {/* Text Size Toggle */}
          <button
            onClick={() => setTextSize(textSize === 'normal' ? 'large' : 'normal')}
            title={lang === 'kn' ? 'ಪಠ್ಯ ಗಾತ್ರ ಬದಲಿಸಿ' : 'Toggle Text Size'}
            className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold flex items-center gap-1 transition-colors"
          >
            <Type className="w-4 h-4" />
            <span>{textSize === 'normal' ? 'A+' : 'A'}</span>
          </button>

          {/* Language Toggle */}
          <button
            onClick={() => setLang(lang === 'en' ? 'kn' : 'en')}
            className="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors whitespace-nowrap"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{lang === 'en' ? 'ಕನ್ನಡ' : 'English'}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
