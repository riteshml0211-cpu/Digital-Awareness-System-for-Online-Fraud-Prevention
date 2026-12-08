// Speech synthesis helper for text-to-speech accessibility (senior citizens / read-aloud support)

class SpeechHelper {
  private synth: SpeechSynthesis | null = null;
  private isSpeaking = false;

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.synth = window.speechSynthesis;
    }
  }

  speak(text: string, lang: 'en' | 'kn' = 'en', onEnd?: () => void) {
    if (!this.synth) {
      alert('Text-to-speech is not supported on this browser.');
      return;
    }

    this.stop();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang === 'kn' ? 'kn-IN' : 'en-IN';
    utterance.rate = 0.9; // Slightly slower for readability / senior citizens

    utterance.onend = () => {
      this.isSpeaking = false;
      if (onEnd) onEnd();
    };

    utterance.onerror = () => {
      this.isSpeaking = false;
    };

    this.isSpeaking = true;
    this.synth.speak(utterance);
  }

  stop() {
    if (this.synth && this.synth.speaking) {
      this.synth.cancel();
      this.isSpeaking = false;
    }
  }

  getIsSpeaking() {
    return this.isSpeaking;
  }
}

export const speechHelper = new SpeechHelper();
