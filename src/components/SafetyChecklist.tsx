import React, { useState, useEffect } from 'react';
import { safetyChecklistData } from '../data/content';
import { CheckSquare, Square, ShieldCheck, Award } from 'lucide-react';

interface SafetyChecklistProps {
  lang: 'en' | 'kn';
  textSize: 'normal' | 'large';
}

export const SafetyChecklist: React.FC<SafetyChecklistProps> = ({ lang, textSize }) => {
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('bagalkot_fraud_checklist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('bagalkot_fraud_checklist', JSON.stringify(checkedIds));
    } catch (e) {
      console.error(e);
    }
  }, [checkedIds]);

  const toggleCheck = (id: string) => {
    if (checkedIds.includes(id)) {
      setCheckedIds(checkedIds.filter((item) => item !== id));
    } else {
      setCheckedIds([...checkedIds, id]);
    }
  };

  const progressPercentage = Math.round((checkedIds.length / safetyChecklistData.length) * 100);

  return (
    <section id="checklist" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-slate-50 dark:bg-slate-900/50 rounded-3xl my-8 sm:my-12 border border-slate-200 dark:border-slate-800 overflow-x-hidden">
      <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="text-xs uppercase tracking-widest font-bold text-emerald-600 dark:text-emerald-400">
            {lang === 'kn' ? 'ದೈನಂದಿನ ಸುರಕ್ಷತಾ ಅಭ್ಯಾಸಗಳು' : 'Daily Digital Hygiene'}
          </span>
          <h2 className={`font-bold text-slate-900 dark:text-white ${textSize === 'large' ? 'text-2xl sm:text-3xl md:text-4xl' : 'text-xl sm:text-2xl md:text-3xl'}`}>
            {lang === 'kn' ? 'ಪ್ರಾಯೋಗಿಕ ಡಿಜಿಟಲ್ ಭದ್ರತಾ ಪಟ್ಟಿ' : 'Practical Safety Checklists'}
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base">
            {lang === 'kn'
              ? 'ಆನ್‌ಲೈನ್ ವಂಚನೆಗಳಿಂದ ಸುರಕ್ಷಿತವಾಗಿರಲು ಪ್ರತಿದಿನ ಪಾಲಿಸಬೇಕಾದ ಪ್ರಮುಖ ಅಭ್ಯಾಸಗಳು. ಪರಿಶೀಲಿಸಿ ಟಿಕ್ ಮಾಡಿ!'
              : 'Check off these essential digital hygiene rules to protect yourself and your family from online fraud.'}
          </p>
        </div>

        {/* Progress Bar Card */}
        <div className="bg-white dark:bg-slate-900 p-5 sm:p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white text-base">
                {lang === 'kn' ? 'ನಿಮ್ಮ ಭದ್ರತಾ ಪ್ರಗತಿ' : 'Your Safety Compliance'}
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {checkedIds.length} of {safetyChecklistData.length}{' '}
                {lang === 'kn' ? 'ನಿಯಮಗಳು ಪೂರ್ಣಗೊಂಡಿವೆ' : 'rules completed'}
              </p>
            </div>
          </div>

          <div className="w-full sm:w-48 bg-slate-100 dark:bg-slate-800 h-3 rounded-full overflow-hidden shrink-0">
            <div
              className="bg-emerald-500 h-full transition-all duration-500"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>

        {/* Checklist Items */}
        <div className="space-y-3">
          {safetyChecklistData.map((item) => {
            const isChecked = checkedIds.includes(item.id);

            return (
              <div
                key={item.id}
                onClick={() => toggleCheck(item.id)}
                className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 sm:gap-4 min-h-[64px] ${
                  isChecked
                    ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800/60'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="mt-0.5 text-emerald-600 dark:text-emerald-400 shrink-0">
                  {isChecked ? (
                    <CheckSquare className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Square className="w-6 h-6 text-slate-400" />
                  )}
                </div>

                <div className="space-y-1 flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 truncate">
                      {item.category[lang]}
                    </span>
                  </div>
                  <h3 className={`font-bold text-slate-900 dark:text-white break-words ${textSize === 'large' ? 'text-base sm:text-lg' : 'text-sm sm:text-base'} ${isChecked ? 'line-through text-slate-500 dark:text-slate-400' : ''}`}>
                    {item.title[lang]}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm break-words">
                    {item.description[lang]}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {progressPercentage === 100 && (
          <div className="bg-emerald-600 text-white p-6 rounded-2xl text-center space-y-2 shadow-lg shadow-emerald-600/20 animate-bounce">
            <Award className="w-8 h-8 mx-auto text-emerald-200" />
            <h3 className="font-bold text-lg">
              {lang === 'kn' ? 'ಅಭಿನಂದನೆಗಳು! ನೀವು ಎಲ್ಲಾ ಭದ್ರತಾ ನಿಯಮಗಳನ್ನು ಪೂರೈಸಿದ್ದೀರಿ.' : 'Outstanding! You have mastered all digital safety practices.'}
            </h3>
            <p className="text-xs text-emerald-100">
              {lang === 'kn' ? 'ನಿಮ್ಮ ಡಿಜಿಟಲ್ ಪಾವತಿಗಳು ಈಗ ಸಂಪೂರ್ಣ ಸುರಕ್ಷಿತವಾಗಿವೆ.' : 'Your smartphone and online payments are well-protected against fraud.'}
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
