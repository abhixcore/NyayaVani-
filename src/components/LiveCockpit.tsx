import React, { useState, useEffect, useRef } from 'react';
import { TranscriptUtterance, ContractTerms, AssentState, AmbiguityAlert } from '../types/contract';
import { VernacularNlpEngine } from '../services/nlpEngine';
import { VoiceSynthesizer } from '../services/voiceSynthesizer';
import { AudioVisualizer } from './AudioVisualizer';
import { Mic, MicOff, Play, Pause, RotateCcw, Volume2, Sparkles, AlertCircle, Bot, User } from 'lucide-react';

interface LiveCockpitProps {
  terms: ContractTerms;
  onUpdateTerms: (updater: (prev: ContractTerms) => ContractTerms) => void;
  utterances: TranscriptUtterance[];
  onAddUtterance: (u: TranscriptUtterance) => void;
  onClearUtterances: () => void;
  assentState: AssentState;
  onSetAssentState: (state: AssentState) => void;
  onTriggerAssent: (quote: string) => void;
  demoUtterancesPool?: TranscriptUtterance[];
}

export const LiveCockpit: React.FC<LiveCockpitProps> = ({
  terms,
  onUpdateTerms,
  utterances,
  onAddUtterance,
  onClearUtterances,
  assentState,
  onSetAssentState,
  onTriggerAssent,
  demoUtterancesPool = []
}) => {
  const [isMicListening, setIsMicListening] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);
  const [activeSpeaker, setActiveSpeaker] = useState<'A' | 'B' | 'NONE'>('NONE');
  const [ambiguityAlert, setAmbiguityAlert] = useState<AmbiguityAlert | null>(null);
  const [simIndex, setSimIndex] = useState(0);
  const transcriptEndRef = useRef<HTMLDivElement | null>(null);

  // Auto-scroll transcript
  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [utterances, ambiguityAlert]);

  // Simulation runner
  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (isSimulating && demoUtterancesPool.length > 0 && simIndex < demoUtterancesPool.length) {
      const currentUtt = demoUtterancesPool[simIndex];
      const speakerRole = currentUtt.role === 'LANDLORD' || currentUtt.role === 'EMPLOYER' || currentUtt.role === 'MERCHANT' ? 'A' : 'B';

      setActiveSpeaker(speakerRole);

      timer = setTimeout(() => {
        onAddUtterance(currentUtt);

        // Process NLP extraction
        processUtteranceNLP(currentUtt.textHindi + ' ' + currentUtt.textEnglish, speakerRole);

        // If it was the AI clarification
        if (currentUtt.role === 'MEDIATOR') {
          VoiceSynthesizer.speakMediationPrompt(currentUtt.textHindi, currentUtt.textEnglish);
        }

        // If it was final assent
        if (currentUtt.intent === 'ACCEPTANCE') {
          onSetAssentState('AWAITING_ASSENT');
          onTriggerAssent(currentUtt.textHindi);
          setIsSimulating(false);
          setActiveSpeaker('NONE');
          return;
        }

        setSimIndex(prev => prev + 1);
      }, 2400);
    } else if (simIndex >= demoUtterancesPool.length && isSimulating) {
      setIsSimulating(false);
      setActiveSpeaker('NONE');
    }

    return () => clearTimeout(timer);
  }, [isSimulating, simIndex, demoUtterancesPool]);

  // NLP processing helper
  const processUtteranceNLP = (text: string, speaker: 'A' | 'B') => {
    onSetAssentState('EXTRACTING_TERMS');

    onUpdateTerms(prev => {
      const updated = { ...prev };

      const rupees = VernacularNlpEngine.parseRupees(text);
      if (rupees) updated.totalConsiderationRupees = rupees;

      const { parcel, scope } = VernacularNlpEngine.parseScopeOrParcel(text);
      if (parcel) updated.landParcelOrUnit = parcel;
      if (scope) updated.scopeOfWork = scope;

      const mode = VernacularNlpEngine.parsePaymentMode(text);
      if (mode !== 'UNSPECIFIED') updated.paymentMode = mode;

      const { duration, season } = VernacularNlpEngine.parseDurationOrTimeline(text);
      if (duration) updated.duration = duration;
      if (season) updated.cropSeasonOrDeadline = season;

      // Check ambiguities
      const ambiguities = VernacularNlpEngine.evaluateAmbiguities(updated);
      if (ambiguities.length > 0) {
        setAmbiguityAlert(ambiguities[0]);
        onSetAssentState('AMBIGUITY_DETECTED');
      } else {
        setAmbiguityAlert(null);
      }

      // Check assent
      if (VernacularNlpEngine.detectAssent(text)) {
        onSetAssentState('AWAITING_ASSENT');
        onTriggerAssent(text);
      }

      return updated;
    });
  };

  // Browser Web Speech API handler for real microphone testing
  const toggleRealMic = () => {
    if (isMicListening) {
      setIsMicListening(false);
      setActiveSpeaker('NONE');
      return;
    }

    const SpeechRecognitionClass = (window as unknown as { SpeechRecognition: unknown }).SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition: unknown }).webkitSpeechRecognition;

    if (!SpeechRecognitionClass) {
      alert('Live Speech Recognition is not supported on this browser. Use the instant "Simulate Dialogue" button below to test with preloaded audio!');
      return;
    }

    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const recognition = new (SpeechRecognitionClass as any)();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'hi-IN'; // Default to Indian Hindi / Hinglish

      recognition.onstart = () => {
        setIsMicListening(true);
        setActiveSpeaker('A');
      };

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      recognition.onresult = (event: any) => {
        const lastResult = event.results[event.results.length - 1];
        if (lastResult.isFinal) {
          const transcript = lastResult[0].transcript;
          const newUtterance: TranscriptUtterance = {
            id: `mic-${Date.now()}`,
            speakerId: 'mic-user',
            speakerName: terms.partyA.name || 'Live Speaker',
            role: 'LANDLORD',
            textHindi: transcript,
            textEnglish: `[Live Spoken Input]: "${transcript}"`,
            timestamp: new Date().toLocaleTimeString().slice(3, 8),
            intent: 'TERM_SPECIFICATION'
          };
          onAddUtterance(newUtterance);
          processUtteranceNLP(transcript, 'A');
        }
      };

      recognition.onerror = () => {
        setIsMicListening(false);
        setActiveSpeaker('NONE');
      };

      recognition.onend = () => {
        setIsMicListening(false);
        setActiveSpeaker('NONE');
      };

      recognition.start();
    } catch {
      alert('Unable to access microphone. Please ensure microphone permissions are granted.');
    }
  };

  const handleResetSession = () => {
    setIsSimulating(false);
    setIsMicListening(false);
    setActiveSpeaker('NONE');
    setSimIndex(0);
    setAmbiguityAlert(null);
    onClearUtterances();
    onSetAssentState('IDLE');
  };

  return (
    <div className="space-y-4">
      {/* Audio Visualizer Bar */}
      <AudioVisualizer
        isActive={isMicListening || isSimulating}
        activeSpeaker={activeSpeaker}
        partyAName={terms.partyA.name}
        partyBName={terms.partyB.name}
      />

      {/* Control Buttons Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 shadow-lg">
        <div className="flex items-center gap-2">
          {/* Live Mic Button */}
          <button
            onClick={toggleRealMic}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition shadow-md ${
              isMicListening
                ? 'bg-rose-500 hover:bg-rose-600 text-white animate-pulse'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
            }`}
          >
            {isMicListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4 text-amber-400" />}
            {isMicListening ? 'Stop Live Mic' : 'Start Live Mic'}
          </button>

          {/* Simulation Button */}
          <button
            onClick={() => setIsSimulating(!isSimulating)}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition shadow-md ${
              isSimulating
                ? 'bg-amber-500 text-slate-950'
                : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-600/20'
            }`}
          >
            {isSimulating ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
            {isSimulating ? 'Pause Dialogue' : 'Simulate Dialogue'}
          </button>

          {/* Reset Button */}
          <button
            onClick={handleResetSession}
            className="p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-slate-200 transition border border-slate-700/60"
            title="Reset Session"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="font-mono text-slate-400">
            Dialogue Progress: <strong className="text-amber-400">{utterances.length}</strong> utterances
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-slate-600" />
          <span className="font-mono text-slate-400">
            State: <strong className="text-emerald-400">{assentState}</strong>
          </span>
        </div>
      </div>

      {/* Active AI Clarification Banner */}
      {ambiguityAlert && (
        <div className="p-4 rounded-2xl bg-amber-950/40 border-2 border-amber-500/60 shadow-lg shadow-amber-950/50 flex items-start gap-3 animate-pulse">
          <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 shrink-0">
            <AlertCircle className="w-5 h-5" />
          </div>
          <div className="flex-1 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-bold uppercase">
                Active AI Mediator Intervention
              </span>
              <span className="text-slate-400">Missing critical terms detected</span>
            </div>
            <p className="text-sm font-semibold text-amber-200 mt-1">
              "{ambiguityAlert.spokenPromptHindi}"
            </p>
            <p className="text-xs text-slate-400 italic mt-0.5">
              Eng: "{ambiguityAlert.spokenPromptEnglish}"
            </p>
          </div>
          <button
            onClick={() => VoiceSynthesizer.speakMediationPrompt(ambiguityAlert.spokenPromptHindi, ambiguityAlert.spokenPromptEnglish)}
            className="p-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 shrink-0 transition"
            title="Speak Clarification"
          >
            <Volume2 className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Rolling Transcript Container */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl h-[420px] flex flex-col justify-between">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Live Ambient Multi-Speaker Transcript (Diarized)
            </h3>
          </div>
          <span className="text-[10px] font-mono text-slate-500 bg-slate-950 px-2 py-1 rounded border border-slate-800">
            Bilingual Code-Switching Engine
          </span>
        </div>

        {/* Scrollable utterances */}
        <div className="flex-1 overflow-y-auto py-3 space-y-3 pr-2 scrollbar-thin scrollbar-thumb-slate-700">
          {utterances.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-500">
              <Bot className="w-10 h-10 text-slate-600 mb-2 stroke-[1.5]" />
              <p className="text-xs font-medium text-slate-400">No dialogue recorded yet</p>
              <p className="text-[11px] text-slate-500 mt-1 max-w-xs">
                Click <strong>"Simulate Dialogue"</strong> above to witness two rural workers conversing naturally in mixed Bhojpuri-Hindi!
              </p>
            </div>
          ) : (
            utterances.map((utt) => {
              const isSpeakerA = utt.role === 'LANDLORD' || utt.role === 'EMPLOYER' || utt.role === 'MERCHANT';
              const isMediator = utt.role === 'MEDIATOR';

              return (
                <div
                  key={utt.id}
                  className={`flex flex-col ${
                    isMediator
                      ? 'items-center my-2'
                      : isSpeakerA
                      ? 'items-start'
                      : 'items-end'
                  }`}
                >
                  <div
                    className={`max-w-[85%] p-3.5 rounded-2xl text-xs shadow-md border ${
                      isMediator
                        ? 'bg-amber-950/50 border-amber-500/50 text-amber-100 text-center'
                        : isSpeakerA
                        ? 'bg-slate-950 border-slate-800 text-slate-200 rounded-tl-sm'
                        : 'bg-emerald-950/40 border-emerald-700/40 text-slate-100 rounded-tr-sm'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1 text-[10px] font-mono">
                      <span className="flex items-center gap-1 font-bold">
                        {isMediator ? (
                          <Bot className="w-3 h-3 text-amber-400" />
                        ) : (
                          <User className="w-3 h-3 text-slate-400" />
                        )}
                        <span className={isMediator ? 'text-amber-400' : isSpeakerA ? 'text-amber-400' : 'text-emerald-400'}>
                          {utt.speakerName} ({utt.role})
                        </span>
                      </span>
                      <span className="text-slate-500">· {utt.timestamp}</span>
                    </div>

                    <p className="text-sm font-medium leading-relaxed font-sans">{utt.textHindi}</p>
                    <p className="text-[11px] text-slate-400 italic mt-1 pt-1 border-t border-slate-800/80">
                      {utt.textEnglish}
                    </p>
                  </div>
                </div>
              );
            })
          )}
          <div ref={transcriptEndRef} />
        </div>
      </div>
    </div>
  );
};
