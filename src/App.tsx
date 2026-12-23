/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { ScamTopics } from './components/ScamTopics';
import { AiScamChecker } from './components/AiScamChecker';
import { SafetyChecklist } from './components/SafetyChecklist';
import { ScenarioQuiz } from './components/ScenarioQuiz';
import { OfficialDirectory } from './components/OfficialDirectory';
import { CyberShieldAssistant } from './components/CyberShieldAssistant';
import { Footer } from './components/Footer';

export default function App() {
  const [lang, setLang] = useState<'en' | 'kn'>('en');
  const [textSize, setTextSize] = useState<'normal' | 'large'>('normal');

  return (
    <div className={`min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans selection:bg-sky-500 selection:text-white ${textSize === 'large' ? 'text-lg' : 'text-base'}`}>
      {/* Navbar with top bar contract */}
      <Navbar lang={lang} setLang={setLang} textSize={textSize} setTextSize={setTextSize} />

      {/* Main Content Sections */}
      <main className="space-y-12">
        <HeroBanner lang={lang} textSize={textSize} />
        <ScamTopics lang={lang} textSize={textSize} />
        <AiScamChecker lang={lang} textSize={textSize} />
        <SafetyChecklist lang={lang} textSize={textSize} />
        <ScenarioQuiz lang={lang} textSize={textSize} />
        <OfficialDirectory lang={lang} textSize={textSize} />
      </main>

      {/* Floating Cyber Shield Assistant Chatbot */}
      <CyberShieldAssistant lang={lang} textSize={textSize} />

      {/* Footer with disclaimer & credits */}
      <Footer lang={lang} />
    </div>
  );
}
