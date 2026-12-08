import React, { useState } from 'react';
import { quizQuestionsData } from '../data/content';
import { HelpCircle, CheckCircle2, XCircle, RotateCcw, Award, ArrowRight } from 'lucide-react';

interface ScenarioQuizProps {
  lang: 'en' | 'kn';
  textSize: 'normal' | 'large';
}

export const ScenarioQuiz: React.FC<ScenarioQuizProps> = ({ lang, textSize }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const currentQ = quizQuestionsData[currentIndex];

  const handleSelectOption = (optionId: string, isCorrect: boolean) => {
    if (isAnswered) return;
    setSelectedOption(optionId);
    setIsAnswered(true);
    if (isCorrect) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < quizQuestionsData.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setQuizCompleted(false);
  };

  return (
    <section id="quiz" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto overflow-x-hidden">
      <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 space-y-3">
        <span className="text-xs uppercase tracking-widest font-bold text-sky-600 dark:text-sky-400">
          {lang === 'kn' ? 'ನಿಮ್ಮ ಜಾಗೃತಿ ಪರೀಕ್ಷೆ' : 'Interactive Challenge'}
        </span>
        <h2 className={`font-bold text-slate-900 dark:text-white ${textSize === 'large' ? 'text-2xl sm:text-3xl md:text-4xl' : 'text-xl sm:text-2xl md:text-3xl'}`}>
          {lang === 'kn' ? 'ಸ್ಕಾನ್ ಗುರುತಿಸಿ: ಸನ್ನಿವೇಶ ಆಧಾರಿತ ರಸಪ್ರಶ್ನೆ' : 'Spot the Scam: Scenario Quiz'}
        </h2>
        <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base">
          {lang === 'kn'
            ? 'ನಿಜ ಜೀವನದ ವಂಚನೆ ಸಂದೇಶಗಳನ್ನು ಓದಿ ಸರಿಯಾದ ಸುರಕ್ಷಿತ ಕ್ರಮವನ್ನು ಆಯ್ಕೆ ಮಾಡಿ.'
            : 'Read 5 realistic scenarios encountered by mobile users across India and choose the safest response.'}
        </p>
      </div>

      {!quizCompleted ? (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-5 sm:p-8 lg:p-10 shadow-sm space-y-6 sm:space-y-8">
          {/* Progress Header */}
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4 gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 shrink-0">
              {lang === 'kn' ? `ಪ್ರಶ್ನೆ ${currentIndex + 1} ರ 5` : `Question ${currentIndex + 1} of ${quizQuestionsData.length}`}
            </span>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 truncate max-w-[200px] sm:max-w-none">
              {currentQ.senderInfo[lang]}
            </span>
          </div>

          {/* Scenario Text */}
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-100 dark:bg-sky-950 flex items-center justify-center text-sky-600 dark:text-sky-400 shrink-0 mt-1">
                <HelpCircle className="w-5 h-5" />
              </div>
              <p className={`font-semibold text-slate-900 dark:text-white leading-relaxed break-words ${textSize === 'large' ? 'text-lg sm:text-xl' : 'text-base sm:text-lg'}`}>
                {currentQ.scenario[lang]}
              </p>
            </div>
          </div>

          {/* Options */}
          <div className="space-y-3">
            {currentQ.options.map((option) => {
              const isSelected = selectedOption === option.id;
              let optionStyle = 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-sky-400';

              if (isAnswered) {
                if (option.isCorrect) {
                  optionStyle = 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-900 dark:text-emerald-200';
                } else if (isSelected && !option.isCorrect) {
                  optionStyle = 'bg-rose-50 dark:bg-rose-950/40 border-rose-500 text-rose-900 dark:text-rose-200';
                } else {
                  optionStyle = 'opacity-50 bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400';
                }
              }

              return (
                <button
                  key={option.id}
                  disabled={isAnswered}
                  onClick={() => handleSelectOption(option.id, option.isCorrect)}
                  className={`w-full text-left p-4 sm:p-5 rounded-2xl border-2 transition-all flex items-start gap-3 sm:gap-4 font-medium text-sm sm:text-base min-h-[56px] ${optionStyle}`}
                >
                  <div className="w-6 h-6 rounded-full border-2 border-current flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                    {option.id.toUpperCase()}
                  </div>
                  <div className="flex-1 space-y-2 min-w-0">
                    <p className="break-words">{option.text[lang]}</p>
                    {isAnswered && (isSelected || option.isCorrect) && (
                      <p className="text-xs pt-2 border-t border-current/10 leading-relaxed font-normal break-words">
                        {option.explanation[lang]}
                      </p>
                    )}
                  </div>
                  {isAnswered && option.isCorrect && (
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  )}
                  {isAnswered && isSelected && !option.isCorrect && (
                    <XCircle className="w-6 h-6 text-rose-600 dark:text-rose-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Next Button */}
          {isAnswered && (
            <div className="pt-4 flex justify-end">
              <button
                onClick={handleNext}
                className="w-full sm:w-auto min-h-[48px] px-6 py-3.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-semibold text-sm shadow-lg shadow-sky-600/25 flex items-center justify-center gap-2 transition-all"
              >
                <span>{currentIndex === quizQuestionsData.length - 1 ? (lang === 'kn' ? 'ಫಲಿತಾಂಶ ವೀಕ್ಷಿಸಿ' : 'View Results') : (lang === 'kn' ? 'ಮುಂದಿನ ಪ್ರಶ್ನೆ' : 'Next Question')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Quiz Completed Card */
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-12 text-center space-y-6 shadow-sm">
          <div className="w-20 h-20 rounded-3xl bg-amber-100 dark:bg-amber-950 flex items-center justify-center text-amber-600 dark:text-amber-400 mx-auto">
            <Award className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
              {lang === 'kn' ? 'ರಸಪ್ರಶ್ನೆ ಮುಕ್ತಾಯಗೊಂಡಿದೆ!' : 'Quiz Completed Successfully!'}
            </h3>
            <p className="text-slate-600 dark:text-slate-300 text-base">
              {lang === 'kn'
                ? `ನೀವು 5 ರಲ್ಲಿ ${score} ಪ್ರಶ್ನೆಗಳಿಗೆ ಸರಿಯಾದ ಉತ್ತರ ನೀಡಿದ್ದೀರಿ.`
                : `You scored ${score} out of ${quizQuestionsData.length} correct answers.`}
            </p>
          </div>

          <div className="bg-sky-50 dark:bg-sky-950/40 p-4 rounded-2xl max-w-md mx-auto text-sky-800 dark:text-sky-300 text-sm">
            {score >= 4
              ? (lang === 'kn' ? 'ಅದ್ಭುತ! ನೀವು ಆನ್‌ಲೈನ್ ವಂಚನೆಗಳನ್ನು ತಡೆಯಲು ಸಂಪೂರ್ಣ ಸಿದ್ಧರಿದ್ದೀರಿ.' : 'Outstanding! You have a high awareness of online scam tactics.')
              : (lang === 'kn' ? 'ಪರವಾಗಿಲ್ಲ! ಸಾಮಾನ್ಯ ವಂಚನೆಗಳ ಮಾರ್ಗದರ್ಶಿಯನ್ನು ಒಮ್ಮೆ ಮತ್ತೆ ಓದಿ ಸುರಕ್ಷಿತವಾಗಿರಿ.' : 'Good effort! Review the common scam topics above to further sharpen your fraud defense.')}
          </div>

          <button
            onClick={handleRestart}
            className="w-full sm:w-auto min-h-[48px] px-6 py-3.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-lg shadow-sky-600/25 transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{lang === 'kn' ? 'ಮತ್ತೆ ರಸಪ್ರಶ್ನೆ ಆಡಿ' : 'Retake Quiz'}</span>
          </button>
        </div>
      )}
    </section>
  );
};
