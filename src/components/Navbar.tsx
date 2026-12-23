import React, { useState } from 'react';
import { ShieldCheck, Volume2, VolumeX, Globe, Type, Menu, X, ArrowRight } from 'lucide-react';
import { speechHelper } from '../utils/speech';

interface NavbarProps {
  lang: 'en' | 'kn';
  setLang: (l: 'en' | 'kn') => void;
  textSize: 'normal' | 'large';
  setTextSize: (s: 'normal' | 'large') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, setLang, textSize, setTextSize }) => {
  const [speaking, setSpeaking] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-slate-200 dark:border-slate-800 transition-colors w-full overflow-x-hidden">
        {/* Top Main Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          {/* Zone 1: Brand */}
          <a href="#" className="flex items-center gap-2 text-slate-900 dark:text-white shrink-0 group min-w-0">
            <div className="w-9 h-9 rounded-xl bg-sky-600 dark:bg-sky-500 flex items-center justify-center text-white shadow-md shadow-sky-600/20 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="font-bold text-sm sm:text-base md:text-lg tracking-tight block truncate">
                {lang === 'kn' ? 'ಡಿಜಿಟಲ್ ಜಾಗೃತಿ' : 'Digital Awareness'}
              </span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 block -mt-1 truncate">
                {lang === 'kn' ? 'ಬಾಗಲಕೋಟೆ ಸಮುದಾಯ' : 'Bagalkot Portal'}
              </span>
            </div>
          </a>

          {/* Zone 2: Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-5 text-sm font-medium text-slate-600 dark:text-slate-300">
            <a href="#scams" className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors whitespace-nowrap">
              {lang === 'kn' ? 'ಸಾಮಾನ್ಯ ವಂಚನೆಗಳು' : 'Common Scams'}
            </a>
            <a href="#ai-checker" className="text-sky-600 dark:text-sky-400 font-bold hover:underline transition-colors whitespace-nowrap flex items-center gap-1">
              <span>{lang === 'kn' ? 'AI ಸ್ಕಾನ್ ಪರೀಕ್ಷಕ' : 'AI Scam Checker'}</span>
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

          {/* Zone 3: Controls (Language, Text Size, Audio, Hamburger) */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Read Aloud Button */}
            <button
              onClick={handleReadPage}
              title={lang === 'kn' ? 'ಪುಟ ಓದಿ (Read Aloud)' : 'Read Aloud Audio'}
              className={`min-h-[40px] min-w-[40px] p-2 rounded-lg text-xs font-medium flex items-center justify-center gap-1 transition-colors ${
                speaking
                  ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300 border border-amber-300'
                  : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200'
              }`}
            >
              {speaking ? <VolumeX className="w-4 h-4 animate-pulse" /> : <Volume2 className="w-4 h-4" />}
            </button>

            {/* Text Size Toggle */}
            <button
              onClick={() => setTextSize(textSize === 'normal' ? 'large' : 'normal')}
              title={lang === 'kn' ? 'ಪಠ್ಯ ಗಾತ್ರ ಬದಲಿಸಿ' : 'Toggle Text Size'}
              className="min-h-[40px] min-w-[40px] p-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold flex items-center justify-center gap-1 transition-colors"
            >
              <Type className="w-4 h-4" />
              <span>{textSize === 'normal' ? 'A+' : 'A'}</span>
            </button>

            {/* Language Toggle */}
            <button
              onClick={() => setLang(lang === 'en' ? 'kn' : 'en')}
              className="min-h-[40px] px-3 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold flex items-center justify-center gap-1 shadow-sm transition-colors whitespace-nowrap"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{lang === 'en' ? 'ಕನ್ನಡ' : 'English'}</span>
            </button>

            {/* Mobile Hamburger Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden min-h-[44px] min-w-[44px] p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 flex items-center justify-center"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Quick Navigation Bar (Horizontal Scrollable Pills) */}
        <div className="md:hidden bg-slate-50 dark:bg-slate-900/90 border-t border-slate-200 dark:border-slate-800 px-4 py-2 overflow-x-auto scrollbar-none flex items-center gap-2">
          <a
            href="#scams"
            className="px-3.5 py-1.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap shrink-0 shadow-xs"
          >
            {lang === 'kn' ? 'ಸಾಮಾನ್ಯ ವಂಚನೆಗಳು' : 'Common Scams'}
          </a>
          <a
            href="#ai-checker"
            className="px-3.5 py-1.5 rounded-full bg-sky-600 text-white border border-sky-500 text-xs font-bold whitespace-nowrap shrink-0 shadow-xs"
          >
            {lang === 'kn' ? '✨ AI ಸ್ಕಾನ್ ಪರೀಕ್ಷಕ' : '✨ AI Scam Checker'}
          </a>
          <a
            href="#checklist"
            className="px-3.5 py-1.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap shrink-0 shadow-xs"
          >
            {lang === 'kn' ? 'ಸುರಕ್ಷತಾ ಪಟ್ಟಿ' : 'Safety Checklist'}
          </a>
          <a
            href="#quiz"
            className="px-3.5 py-1.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap shrink-0 shadow-xs"
          >
            {lang === 'kn' ? 'ರಸಪ್ರಶ್ನೆ' : 'Spot the Scam Quiz'}
          </a>
          <a
            href="#directory"
            className="px-3.5 py-1.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap shrink-0 shadow-xs"
          >
            {lang === 'kn' ? 'ಅಧಿಕೃತ ಸಹಾಯವಾಣಿ' : 'Official Directory'}
          </a>
        </div>
      </header>

      {/* Mobile Slide-over Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[110px] bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-2xl z-40 p-4 space-y-3 animate-fadeIn">
          <nav className="flex flex-col space-y-2">
            <a
              href="#scams"
              onClick={closeMenu}
              className="min-h-[44px] px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 font-semibold text-slate-800 dark:text-slate-200 flex items-center justify-between"
            >
              <span>{lang === 'kn' ? 'ಸಾಮಾನ್ಯ ವಂಚನೆಗಳು' : 'Common Scams'}</span>
              <ArrowRight className="w-4 h-4 text-slate-400" />
            </a>
            <a
              href="#checklist"
              onClick={closeMenu}
              className="min-h-[44px] px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 font-semibold text-slate-800 dark:text-slate-200 flex items-center justify-between"
            >
              <span>{lang === 'kn' ? 'ಸುರಕ್ಷತಾ ಪಟ್ಟಿ' : 'Safety Checklist'}</span>
              <ArrowRight className="w-4 h-4 text-slate-400" />
            </a>
            <a
              href="#quiz"
              onClick={closeMenu}
              className="min-h-[44px] px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 font-semibold text-slate-800 dark:text-slate-200 flex items-center justify-between"
            >
              <span>{lang === 'kn' ? 'ರಸಪ್ರಶ್ನೆ' : 'Spot the Scam Quiz'}</span>
              <ArrowRight className="w-4 h-4 text-slate-400" />
            </a>
            <a
              href="#directory"
              onClick={closeMenu}
              className="min-h-[44px] px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 font-semibold text-slate-800 dark:text-slate-200 flex items-center justify-between"
            >
              <span>{lang === 'kn' ? 'ಅಧಿಕೃತ ಸಹಾಯವಾಣಿ' : 'Official Directory'}</span>
              <ArrowRight className="w-4 h-4 text-slate-400" />
            </a>
          </nav>
        </div>
      )}
    </>
  );
};
