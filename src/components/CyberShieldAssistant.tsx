import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, X, MessageSquare, Volume2, VolumeX, Loader2, ShieldCheck, Sparkles } from 'lucide-react';
import { speechHelper } from '../utils/speech';

interface CyberShieldAssistantProps {
  lang: 'en' | 'kn';
  textSize: 'normal' | 'large';
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export const CyberShieldAssistant: React.FC<CyberShieldAssistantProps> = ({ lang, textSize }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [speakingIdx, setSpeakingIdx] = useState<number | null>(null);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content:
        lang === 'kn'
          ? 'ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ ಸೈಬರ್ ಶೀಲ್ಡ್ ಅಸಿಸ್ಟೆಂಟ್. ಆನ್‌ಲೈನ್ ವಂಚನೆಗಳು, OTP, UPI ಸುರಕ್ಷತೆ ಅಥವಾ 1930 ಸಹಾಯವಾಣಿಯ ಬಗ್ಗೆ ಯಾವುದೇ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಿ.'
          : 'Hello! I am your Cyber Shield Assistant. Ask me any questions about online scams, OTP safety, UPI security, or how to report cyber fraud.'
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    {
      en: 'What should I do if I shared my OTP?',
      kn: 'ನಾನು OTP ಹಂಚಿಕೊಂಡರೆ ಏನು ಮಾಡಬೇಕು?'
    },
    {
      en: 'Is a video call from CBI or police real?',
      kn: 'CBI ಅಥವಾ ಪೊಲೀಸರ ವೀಡಿಯೊ ಕರೆ ನಿಜವೇ?'
    },
    {
      en: 'How does 1930 Cyber Helpline work?',
      kn: '1930 ಸೈಬರ್ ಸಹಾಯವಾಣಿ ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ?'
    }
  ];

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSend = async (textToSend?: string) => {
    const text = textToSend !== undefined ? textToSend : input;
    if (!text.trim() || loading) return;

    if (textToSend === undefined) {
      setInput('');
    }

    const newMessages: Message[] = [...messages, { role: 'user', content: text }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages, lang })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to get response.');
      }

      setMessages([...newMessages, { role: 'assistant', content: data.reply }]);
    } catch (err) {
      setMessages([
        ...newMessages,
        {
          role: 'assistant',
          content:
            lang === 'kn'
              ? 'ಕ್ಷಮಿಸಿ, ಸಂಪರ್ಕ ದೋಷ ಉಂಟಾಗಿದೆ. ಸಹಾಯಕ್ಕಾಗಿ ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ.'
              : 'Sorry, a connection error occurred. Please call 1930 for immediate assistance.'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleSpeech = (text: string, idx: number) => {
    if (speakingIdx === idx) {
      speechHelper.stop();
      setSpeakingIdx(null);
    } else {
      speechHelper.speak(text, lang, () => setSpeakingIdx(null));
      setSpeakingIdx(idx);
    }
  };

  return (
    <>
      {/* Floating Chat Trigger Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="min-h-[56px] min-w-[56px] px-5 py-3.5 rounded-full bg-sky-600 hover:bg-sky-700 text-white shadow-2xl flex items-center gap-3 font-bold text-sm sm:text-base transition-transform hover:scale-105 active:scale-95 group"
          aria-label="Open Cyber Shield Assistant"
        >
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
            <Bot className="w-5 h-5" />
          </div>
          <span className="hidden sm:inline">
            {lang === 'kn' ? 'ಸೈಬರ್ ಅಸಿಸ್ಟೆಂಟ್ AI' : 'Cyber Shield AI'}
          </span>
          <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white animate-pulse"></span>
        </button>
      </div>

      {/* Chat Drawer / Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-50 w-[92vw] sm:w-[420px] h-[550px] max-h-[80vh] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-slideUp">
          {/* Header */}
          <div className="bg-sky-600 text-white p-4 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center">
                <Bot className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-base flex items-center gap-1.5">
                  <span>{lang === 'kn' ? 'ಸೈಬರ್ ಶೀಲ್ಡ್ ಅಸಿಸ್ಟೆಂಟ್' : 'Cyber Shield Assistant'}</span>
                  <Sparkles className="w-4 h-4 text-amber-300" />
                </h3>
                <span className="text-[11px] text-sky-100 block">
                  {lang === 'kn' ? '24/7 AI ವಂಚನೆ ತಡೆಗಾವಣೆ ಸಲಹೆಗಾರ' : '24/7 AI Fraud Prevention Expert'}
                </span>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="min-h-[40px] min-w-[40px] p-2 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
              aria-label="Close chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50 dark:bg-slate-950/50">
            {messages.map((msg, idx) => {
              const isSpeaking = speakingIdx === idx;

              return (
                <div
                  key={idx}
                  className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.role === 'assistant' && (
                    <div className="w-8 h-8 rounded-full bg-sky-600 text-white flex items-center justify-center shrink-0 mt-1">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] p-4 rounded-2xl text-xs sm:text-sm leading-relaxed space-y-2 ${
                      msg.role === 'user'
                        ? 'bg-sky-600 text-white rounded-br-none'
                        : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-800 rounded-bl-none shadow-xs'
                    }`}
                  >
                    <p className="break-words">{msg.content}</p>

                    {msg.role === 'assistant' && (
                      <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                        <button
                          onClick={() => handleToggleSpeech(msg.content, idx)}
                          className={`min-h-[32px] px-2.5 py-1 rounded-lg text-[11px] font-medium flex items-center gap-1.5 transition-colors ${
                            isSpeaking
                              ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300 border border-amber-300'
                              : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300'
                          }`}
                          title={isSpeaking ? 'Mute / Stop' : 'Listen'}
                        >
                          {isSpeaking ? (
                            <>
                              <VolumeX className="w-3.5 h-3.5 animate-pulse text-amber-600" />
                              <span>{lang === 'kn' ? 'ನಿಲ್ಲಿಸಿ (Mute)' : 'Mute'}</span>
                            </>
                          ) : (
                            <>
                              <Volume2 className="w-3.5 h-3.5" />
                              <span>{lang === 'kn' ? 'ಕೇಳಿ (Listen)' : 'Listen'}</span>
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="flex gap-3 justify-start">
                <div className="w-8 h-8 rounded-full bg-sky-600 text-white flex items-center justify-center shrink-0 mt-1">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl rounded-bl-none flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin text-sky-600" />
                  <span className="text-xs text-slate-500">
                    {lang === 'kn' ? 'ಯೋಚಿಸಲಾಗುತ್ತಿದೆ...' : 'Thinking...'}
                  </span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts Bar */}
          <div className="px-4 py-2 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 overflow-x-auto scrollbar-none flex gap-2 shrink-0">
            {quickPrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(p[lang])}
                className="px-3 py-1.5 rounded-full bg-sky-50 dark:bg-slate-800 text-sky-700 dark:text-sky-300 hover:bg-sky-100 text-[11px] font-medium whitespace-nowrap shrink-0 border border-sky-200 dark:border-slate-700 transition-colors"
              >
                {p[lang]}
              </button>
            ))}
          </div>

          {/* Input Footer */}
          <div className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 shrink-0 flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={lang === 'kn' ? 'ಇಲ್ಲಿ ಪ್ರಶ್ನೆ ಕೇಳಿ...' : 'Ask a security question...'}
              className="flex-1 min-h-[44px] px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            <button
              onClick={() => handleSend()}
              disabled={loading || !input.trim()}
              className="min-h-[44px] min-w-[44px] rounded-xl bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white flex items-center justify-center shadow transition-all shrink-0"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};
