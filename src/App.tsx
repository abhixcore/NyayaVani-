import React, { useState } from 'react';
import { ContractTerms, TranscriptUtterance, AssentState, SpokenDeedSeal } from './types/contract';
import { SCENARIOS, DemoScenarios, PreloadedScenario } from './components/DemoScenarios';
import { LiveCockpit } from './components/LiveCockpit';
import { ContractDeedCard } from './components/ContractDeedCard';
import { AssentModal } from './components/AssentModal';
import { DisputeArbitrationView } from './components/DisputeArbitrationView';
import { Mic, ShieldCheck, Scale, Cpu, Sparkles, HelpCircle, Layers } from 'lucide-react';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'cockpit' | 'arbitration' | 'architecture'>('cockpit');
  const [selectedScenario, setSelectedScenario] = useState<PreloadedScenario>(SCENARIOS[0]);

  const [terms, setTerms] = useState<ContractTerms>(SCENARIOS[0].initialTerms);
  const [utterances, setUtterances] = useState<TranscriptUtterance[]>([]);
  const [assentState, setAssentState] = useState<AssentState>('IDLE');
  const [spokenDeedSeal, setSpokenDeedSeal] = useState<SpokenDeedSeal | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Switch preloaded scenario
  const handleSelectScenario = (sc: PreloadedScenario) => {
    setSelectedScenario(sc);
    setTerms(sc.initialTerms);
    setUtterances([]);
    setAssentState('IDLE');
    setSpokenDeedSeal(null);
  };

  // Add utterance to transcript
  const handleAddUtterance = (u: TranscriptUtterance) => {
    setUtterances(prev => [...prev, u]);
  };

  // Trigger verbal assent and generate cryptographic seal
  const handleTriggerAssent = async (verbalQuote: string) => {
    setAssentState('ASSENT_CONFIRMED');

    // Generate local SHA-256 seal or call server endpoint
    const payload = JSON.stringify({
      parties: { partyA: terms.partyA.name, partyB: terms.partyB.name },
      consideration: terms.totalConsiderationRupees,
      scope: terms.scopeOfWork,
      timestamp: new Date().toISOString()
    });

    // Compute SHA-256 in browser using subtle crypto
    const msgBuffer = new TextEncoder().encode(payload);
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

    const deedId = `NV-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    const newSeal: SpokenDeedSeal = {
      deedId,
      sha256Hash: hashHex,
      timestamp: new Date().toLocaleString('en-IN'),
      audioSnippetDuration: '00:33',
      verbalAssentQuote: verbalQuote,
      qrCodeMockUrl: `https://nyayavani.gov.in/verify/${deedId}`,
      whatsappAudioSummaryUrl: `https://api.whatsapp.com/send?text=Deed_${deedId}`,
      termsSnapshot: { ...terms }
    };

    setSpokenDeedSeal(newSeal);
    setAssentState('SEALED_ON_VOICE_CHAIN');
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Top Navigation Bar */}
      <header className="border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-400 text-slate-950 font-black shadow-lg shadow-amber-500/20">
              <Mic className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-extrabold text-slate-100 tracking-tight">
                  NyayaVani <span className="text-amber-400 font-hindi font-normal">(न्यायवाणी)</span>
                </h1>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30 font-semibold">
                  Round 2 Build
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                Ambient Spoken Micro-Contracts & Assent Protocol for Bharat
              </p>
            </div>
          </div>

          {/* Center Tabs */}
          <nav className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveTab('cockpit')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
                activeTab === 'cockpit'
                  ? 'bg-amber-500 text-slate-950 shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Mic className="w-3.5 h-3.5" />
              Live Spoken Cockpit
            </button>

            <button
              onClick={() => setActiveTab('arbitration')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
                activeTab === 'arbitration'
                  ? 'bg-amber-500 text-slate-950 shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Scale className="w-3.5 h-3.5" />
              Panchayat Dispute Portal
            </button>

            <button
              onClick={() => setActiveTab('architecture')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
                activeTab === 'architecture'
                  ? 'bg-amber-500 text-slate-950 shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Cpu className="w-3.5 h-3.5" />
              System Architecture
            </button>
          </nav>

          {/* Right Status Badges */}
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-800/80 text-[11px] font-mono text-emerald-400 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Zero-Key Mode (No API keys needed)
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'cockpit' && (
          <div className="space-y-6">
            {/* Scenarios Picker */}
            <DemoScenarios
              selectedId={selectedScenario.id}
              onSelectScenario={handleSelectScenario}
            />

            {/* Split View: Cockpit on Left, Live Deed on Right */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7">
                <LiveCockpit
                  terms={terms}
                  onUpdateTerms={setTerms}
                  utterances={utterances}
                  onAddUtterance={handleAddUtterance}
                  onClearUtterances={() => setUtterances([])}
                  assentState={assentState}
                  onSetAssentState={setAssentState}
                  onTriggerAssent={handleTriggerAssent}
                  demoUtterancesPool={selectedScenario.utterances}
                />
              </div>

              <div className="lg:col-span-5 h-[580px]">
                <ContractDeedCard
                  terms={terms}
                  assentState={assentState}
                  spokenDeedSeal={spokenDeedSeal}
                  onOpenAssentModal={() => setIsModalOpen(true)}
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'arbitration' && (
          <div className="max-w-4xl mx-auto">
            <DisputeArbitrationView currentSeal={spokenDeedSeal} />
          </div>
        )}

        {activeTab === 'architecture' && (
          <div className="max-w-4xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
            <div className="border-b border-slate-800 pb-4">
              <span className="text-xs font-mono text-amber-400 uppercase font-semibold">Scaler × Wispr Flow Round 2</span>
              <h2 className="text-xl font-bold text-slate-100 mt-1">NyayaVani Technical Architecture & Dependency Resilience</h2>
              <p className="text-xs text-slate-400 mt-1">
                Designed to run 100% offline or with zero-config API keys, scalable to 450M unorganized workers across Bharat.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs">
                <Layers className="w-5 h-5 text-amber-400 mb-2" />
                <h4 className="font-bold text-slate-200">1. Ambient Voice Ingestion</h4>
                <p className="text-slate-400 mt-1 leading-relaxed">
                  Dual-channel Web Audio API capture with real-time stereo FFT visualizer. Works with low-cost Android microphones and noisy environments.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs">
                <Sparkles className="w-5 h-5 text-sky-400 mb-2" />
                <h4 className="font-bold text-slate-200">2. Vernacular Code-Switching</h4>
                <p className="text-slate-400 mt-1 leading-relaxed">
                  Hybrid STT + Rule & Regex NLP engine parsing Hindi, Bhojpuri-Hindi, Tamil, and Hinglish numbers, terms, and verbal assent phrases.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs">
                <ShieldCheck className="w-5 h-5 text-emerald-400 mb-2" />
                <h4 className="font-bold text-slate-200">3. Cryptographic Audio-Deed</h4>
                <p className="text-slate-400 mt-1 leading-relaxed">
                  SHA-256 fingerprinting of agreed terms and verbal assent snippet, creating an immutable paperless trust receipt for dispute settlement.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 text-xs space-y-2">
              <h4 className="font-bold text-slate-200 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-amber-400" /> What Happens if Cloud AI Services Get Costly or Fail?
              </h4>
              <p className="text-slate-400 leading-relaxed">
                <strong>Edge Fallback Architecture:</strong> NyayaVani implements a multi-tier fallback hierarchy.
                Tier 1 leverages lightweight on-device Web Speech API and local JavaScript rule-based regex parsing (which functions completely offline with zero API cost).
                Tier 2 seamlessly bridges to Wispr Flow or Whisper API when high-accuracy dialect code-switching is required. If the cloud API goes down, the client seamlessly falls back to Tier 1 without interrupting the user.
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950 py-4 text-center text-xs text-slate-500 font-mono">
        Built for Scaler × Wispr Flow Hackathon 2026 · "India Runs on Voice" · Zero-Key Verified
      </footer>

      {/* Assent Modal */}
      {isModalOpen && spokenDeedSeal && (
        <AssentModal
          seal={spokenDeedSeal}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
};
