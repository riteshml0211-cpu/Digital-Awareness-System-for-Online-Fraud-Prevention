import React, { useState } from 'react';
import { scamTopicsData, ScamTopic } from '../data/content';
import { QrCode, KeyRound, Headphones, FileCode, ShieldAlert, ChevronDown, ChevronUp, AlertTriangle, CheckCircle, MessageSquare, Volume2 } from 'lucide-react';
import { speechHelper } from '../utils/speech';

interface ScamTopicsProps {
  lang: 'en' | 'kn';
  textSize: 'normal' | 'large';
}

export const ScamTopics: React.FC<ScamTopicsProps> = ({ lang, textSize }) => {
  const [expandedId, setExpandedId] = useState<string>('upi-qr');
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'QrCode':
        return <QrCode className="w-6 h-6 text-sky-600 dark:text-sky-400" />;
      case 'KeyRound':
        return <KeyRound className="w-6 h-6 text-amber-600 dark:text-amber-400" />;
      case 'Headphones':
        return <Headphones className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />;
      case 'FileCode':
        return <FileCode className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />;
      case 'ShieldAlert':
        return <ShieldAlert className="w-6 h-6 text-rose-600 dark:text-rose-400" />;
      default:
        return <ShieldAlert className="w-6 h-6 text-sky-600 dark:text-sky-400" />;
    }
  };

  const handleSpeakTopic = (topic: ScamTopic, e: React.MouseEvent) => {
    e.stopPropagation();
    const textToRead = `${topic.title[lang]}. ${topic.howItWorks[lang]}`;
    if (speakingId === topic.id) {
      speechHelper.stop();
      setSpeakingId(null);
    } else {
      speechHelper.speak(textToRead, lang, () => setSpeakingId(null));
      setSpeakingId(topic.id);
    }
  };

  return (
    <section id="scams" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-x-hidden">
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-3">
        <span className="text-xs uppercase tracking-widest font-bold text-sky-600 dark:text-sky-400">
          {lang === 'kn' ? 'ಅಪಾಯಗಳನ್ನು ಗುರುತಿಸಿ' : 'Awareness Guide'}
        </span>
        <h2 className={`font-bold text-slate-900 dark:text-white ${textSize === 'large' ? 'text-2xl sm:text-3xl md:text-4xl' : 'text-xl sm:text-2xl md:text-3xl'}`}>
          {lang === 'kn' ? 'ಸಾಮಾನ್ಯ ಆನ್‌ಲೈನ್ ವಂಚನೆಗಳು ಮತ್ತು ತಡೆಗಟ್ಟುವಿಕೆ' : 'Common Online Frauds & How to Defend Yourself'}
        </h2>
        <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base">
          {lang === 'kn'
            ? 'ಪ್ರತಿ ವಂಚನೆ ಹೇಗಿರುತ್ತದೆ, ಅದರ ಎಚ್ಚರಿಕೆ ಚಿಹ್ನೆಗಳು ಮತ್ತು ಸುರಕ್ಷಿತವಾಗಿ ಏನು ಮಾಡಬೇಕು ಎಂಬುದನ್ನು ಇಲ್ಲಿ ತಿಳಿಯಿರಿ.'
            : 'Explore each fraud category to understand how scammers operate, spot warning signs in mock SMS messages, and know exact safe actions.'}
        </p>
      </div>

      <div className="space-y-4">
        {scamTopicsData.map((topic) => {
          const isExpanded = expandedId === topic.id;
          const isSpeaking = speakingId === topic.id;

          return (
            <div
              key={topic.id}
              className={`bg-white dark:bg-slate-900 rounded-2xl sm:rounded-3xl border transition-all duration-200 overflow-hidden shadow-sm ${
                isExpanded
                  ? 'border-sky-500 dark:border-sky-500 shadow-md ring-1 ring-sky-500/20'
                  : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              {/* Card Header (Always visible) */}
              <div
                onClick={() => setExpandedId(isExpanded ? '' : topic.id)}
                className="p-4 sm:p-6 flex items-center justify-between gap-3 cursor-pointer select-none min-h-[64px]"
              >
                <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0">
                    {getIcon(topic.icon)}
                  </div>
                  <div className="min-w-0">
                    <h3 className={`font-bold text-slate-900 dark:text-white truncate ${textSize === 'large' ? 'text-lg sm:text-xl' : 'text-base sm:text-lg'}`}>
                      {topic.title[lang]}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm mt-0.5 line-clamp-1">
                      {topic.tagline[lang]}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={(e) => handleSpeakTopic(topic, e)}
                    title={lang === 'kn' ? 'ಕೇಳಿ (Read Aloud)' : 'Read Aloud'}
                    className={`min-h-[40px] min-w-[40px] p-2 rounded-lg text-xs font-medium flex items-center justify-center transition-colors ${
                      isSpeaking
                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300'
                        : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>

                  <div className="min-h-[40px] min-w-[40px] rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300">
                    {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </div>
                </div>
              </div>

              {/* Expanded Content */}
              {isExpanded && (
                <div className="px-4 pb-6 sm:px-6 pt-0 border-t border-slate-100 dark:border-slate-800/60 space-y-6 mt-2 animate-fadeIn overflow-x-hidden">
                  {/* How It Works */}
                  <div className="pt-4">
                    <h4 className="text-xs uppercase tracking-wider font-bold text-sky-600 dark:text-sky-400 mb-2">
                      {lang === 'kn' ? 'ವಂಚನೆ ಹೇಗೆ ನಡೆಯುತ್ತದೆ (How It Works)' : 'How It Works'}
                    </h4>
                    <p className={`text-slate-700 dark:text-slate-200 leading-relaxed break-words ${textSize === 'large' ? 'text-base' : 'text-sm'}`}>
                      {topic.howItWorks[lang]}
                    </p>
                  </div>

                  {/* Red Flags & SMS Mockup Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                    {/* Red Flags List */}
                    <div className="space-y-3 bg-rose-50/50 dark:bg-rose-950/20 p-4 rounded-2xl border border-rose-200 dark:border-rose-900/40">
                      <div className="flex items-center gap-2 text-rose-700 dark:text-rose-400 font-semibold text-xs uppercase tracking-wider">
                        <AlertTriangle className="w-4 h-4 shrink-0" />
                        <span>{lang === 'kn' ? 'ಎಚ್ಚರಿಕೆ ಚಿಹ್ನೆಗಳು (Red Flags)' : 'Warning Signs / Red Flags'}</span>
                      </div>
                      <ul className="space-y-2.5">
                        {topic.redFlags.map((flag, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 break-words">
                            <span className="text-rose-500 font-bold mt-0.5 shrink-0">•</span>
                            <span className="flex-1">{flag[lang]}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Realistic Fake SMS / WhatsApp Mockup */}
                    <div className="bg-slate-900 text-slate-100 p-4 rounded-2xl shadow-inner font-mono text-xs space-y-2 border border-slate-800 overflow-x-hidden">
                      <div className="flex items-center justify-between text-[10px] text-slate-400 border-b border-slate-800 pb-2">
                        <span className="flex items-center gap-1.5 text-amber-400 font-semibold truncate">
                          <MessageSquare className="w-3 h-3 shrink-0" />
                          <span className="truncate">{topic.sampleMessage.sender}</span>
                        </span>
                        <span className="shrink-0">{lang === 'kn' ? 'ನಕಲಿ ಸಂದೇಶ' : 'Sample Alert'}</span>
                      </div>
                      <p className="text-slate-200 italic leading-relaxed pt-1 break-words">
                        "{topic.sampleMessage.text[lang]}"
                      </p>
                      <div className="text-[10px] text-rose-400 font-sans pt-1 flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3 shrink-0" />
                        <span className="break-words">{lang === 'kn' ? 'ಗಮನಿಸಿ: ಇದು ಮೋಸದ ಸಂದೇಶ' : 'Notice: This is a suspicious trick cue'}</span>
                      </div>
                    </div>
                  </div>

                  {/* What To Do Safely */}
                  <div className="bg-emerald-50/60 dark:bg-emerald-950/20 p-4 rounded-2xl border border-emerald-200 dark:border-emerald-900/40 space-y-3">
                    <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-semibold text-xs uppercase tracking-wider">
                      <CheckCircle className="w-4 h-4 shrink-0" />
                      <span>{lang === 'kn' ? 'ಸುರಕ್ಷಿತವಾಗಿ ಏನು ಮಾಡಬೇಕು (What To Do Safely)' : 'What To Do Safely'}</span>
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {topic.whatToDo.map((action, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 break-words">
                          <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                          <span className="flex-1">{action[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
