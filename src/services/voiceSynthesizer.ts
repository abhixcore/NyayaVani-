/**
 * Voice Synthesizer & Acoustic Chime System
 * Provides browser-native text-to-speech in Hindi/English + Web Audio synthesized mediation chimes.
 * Requires ZERO external API keys or cloud credentials.
 */

export class VoiceSynthesizer {
  private static audioCtx: AudioContext | null = null;

  private static getAudioContext(): AudioContext {
    if (!this.audioCtx) {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.audioCtx = new AudioContextClass();
    }
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
    return this.audioCtx;
  }

  /**
   * Synthesize a melodic mediation chime using pure Web Audio oscillator
   */
  static playMediationChime(): Promise<void> {
    return new Promise((resolve) => {
      try {
        const ctx = this.getAudioContext();
        const now = ctx.currentTime;

        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();

        // Pleasant dual-tone bell (E5 & B5)
        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(659.25, now); // E5
        osc1.frequency.exponentialRampToValueAtTime(880, now + 0.4); // A5

        osc2.type = 'triangle';
        osc2.frequency.setValueAtTime(987.77, now); // B5

        gain.gain.setValueAtTime(0.01, now);
        gain.gain.linearRampToValueAtTime(0.25, now + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);

        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(ctx.destination);

        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + 0.85);
        osc2.stop(now + 0.85);

        setTimeout(resolve, 850);
      } catch {
        resolve();
      }
    });
  }

  /**
   * Speak mediation prompt via Web Speech Synthesis
   */
  static async speakMediationPrompt(textHindi: string, textEnglish: string): Promise<void> {
    await this.playMediationChime();

    if (!('speechSynthesis' in window)) {
      console.warn('Speech synthesis not supported in this browser.');
      return;
    }

    window.speechSynthesis.cancel(); // Cancel any lingering speech

    // Try finding a Hindi or Indian English voice
    const voices = window.speechSynthesis.getVoices();
    const hindiVoice = voices.find(v => v.lang.includes('hi') || v.lang.includes('IN'));

    const utterance = new SpeechSynthesisUtterance(hindiVoice ? textHindi : textEnglish);
    if (hindiVoice) {
      utterance.voice = hindiVoice;
      utterance.lang = 'hi-IN';
    } else {
      utterance.lang = 'en-IN';
    }

    utterance.rate = 0.95;
    utterance.pitch = 1.05;

    window.speechSynthesis.speak(utterance);
  }

  /**
   * Simulate WhatsApp / IVR 30-Second Voice Recap
   */
  static speakDeedRecap(deedId: string, partyA: string, partyB: string, amount: number, work: string): void {
    const recapText = `नमस्ते। न्यायवाणी स्पोकन डीड संख्या ${deedId.slice(-4)} सत्यापित हो चुकी है। ` +
      `${partyA} और ${partyB} के बीच ₹${amount.toLocaleString('en-IN')} के भुगतान पर ${work} का समझौता दोनों पक्षों की मौखिक सहमति से सुरक्षित कर लिया गया है।`;

    this.speakMediationPrompt(recapText, `NyayaVani Spoken Deed certified between ${partyA} and ${partyB} for Rupees ${amount}. Terms verified by mutual verbal assent.`);
  }
}
