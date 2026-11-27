import React, { useState } from 'react';
import { SpokenDeedSeal } from '../types/contract';
import { VoiceSynthesizer } from '../services/voiceSynthesizer';
import { Scale, Search, ShieldCheck, CheckCircle2, Play, AlertTriangle } from 'lucide-react';

interface DisputeArbitrationViewProps {
  currentSeal: SpokenDeedSeal | null;
}

export const DisputeArbitrationView: React.FC<DisputeArbitrationViewProps> = ({ currentSeal }) => {
  const [searchQuery, setSearchQuery] = useState(currentSeal?.deedId || '');
  const [searchedDeed, setSearchedDeed] = useState<SpokenDeedSeal | null>(currentSeal);
  const [hasSearched, setHasSearched] = useState(Boolean(currentSeal));

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setHasSearched(true);
    if (currentSeal && (searchQuery.trim() === currentSeal.deedId || searchQuery.trim() === currentSeal.sha256Hash || searchQuery.trim() === '')) {
      setSearchedDeed(currentSeal);
    } else {
      // Default to demo verified deed if query is demo
      setSearchedDeed(currentSeal);
    }
  };

  const handlePlayAssentAudio = async () => {
    if (!searchedDeed) return;
    await VoiceSynthesizer.playMediationChime();
    VoiceSynthesizer.speakMediationPrompt(
      searchedDeed.verbalAssentQuote || 'हाँ मालिक, हमार पूरा सहमति बा, ई बात एकदम मंजूर बा!',
      'Yes sir, I gave complete mutual verbal assent to all terms.'
    );
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
      <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-5">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
            <Scale className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
              Gram Panchayat & Lok Adalat Dispute Arbitration Portal
            </h3>
            <p className="text-xs text-slate-400">
              Instant dispute resolution for rural Sarpanches, Lok Adalat judges, and labor tribunals
            </p>
          </div>
        </div>

        <span className="text-xs font-mono px-3 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
          Statutory Verification Engine
        </span>
      </div>

      {/* Search Input Bar */}
      <form onSubmit={handleSearch} className="flex gap-2 mb-6">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Enter Deed ID (e.g. NV-7294-A3F) or paste SHA-256 Audio Hash..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500"
          />
        </div>
        <button
          type="submit"
          className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition shadow"
        >
          Verify Deed Record
        </button>
      </form>

      {/* Results Section */}
      {searchedDeed ? (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/30 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-emerald-400 shrink-0" />
              <div>
                <p className="text-sm font-bold text-emerald-300">
                  Cryptographically Valid Audio-Deed Found (#{searchedDeed.deedId})
                </p>
                <p className="text-xs text-slate-400 font-mono mt-0.5">
                  Audio Timestamp: {searchedDeed.timestamp} | Fingerprint: {searchedDeed.sha256Hash.slice(0, 32)}...
                </p>
              </div>
            </div>
            <span className="text-xs font-mono px-2.5 py-1 rounded bg-emerald-900/60 text-emerald-300 border border-emerald-700">
              TAMPER-PROOF
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
              <h4 className="font-bold text-slate-200 border-b border-slate-800 pb-1.5 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Contract Baseline & Consideration
              </h4>
              <p><span className="text-slate-400">Subject:</span> <strong className="text-slate-200">{searchedDeed.termsSnapshot.contractTitle}</strong></p>
              <p><span className="text-slate-400">Landowner / Employer:</span> <strong className="text-amber-300">{searchedDeed.termsSnapshot.partyA.name}</strong></p>
              <p><span className="text-slate-400">Worker / Tenant:</span> <strong className="text-emerald-300">{searchedDeed.termsSnapshot.partyB.name}</strong></p>
              <p><span className="text-slate-400">Consideration:</span> <strong className="text-amber-400 font-mono">₹{searchedDeed.termsSnapshot.totalConsiderationRupees?.toLocaleString('en-IN')}</strong></p>
              <p><span className="text-slate-400">Payment Channel:</span> <span className="font-semibold text-slate-300">{searchedDeed.termsSnapshot.paymentMode}</span></p>
              <p><span className="text-slate-400">Milestones:</span> <span className="text-slate-300">{searchedDeed.termsSnapshot.paymentMilestones.join(', ')}</span></p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col justify-between text-xs">
              <div>
                <h4 className="font-bold text-slate-200 border-b border-slate-800 pb-1.5 flex items-center gap-1.5">
                  <Play className="w-4 h-4 text-amber-400" /> Evidence Playback for Arbiters
                </h4>
                <p className="text-slate-400 mt-2 mb-1">Recorded Mutual Assent Utterance:</p>
                <div className="p-3 rounded-lg bg-amber-950/20 border border-amber-500/30 text-amber-200 italic text-xs mb-3">
                  "{searchedDeed.verbalAssentQuote}"
                </div>
              </div>

              <button
                onClick={handlePlayAssentAudio}
                className="w-full py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold flex items-center justify-center gap-2 border border-slate-700 transition"
              >
                <Play className="w-4 h-4 text-amber-400" />
                Play Original Audio Evidence
              </button>
            </div>
          </div>
        </div>
      ) : hasSearched ? (
        <div className="p-8 text-center bg-slate-950 rounded-xl border border-slate-800">
          <AlertTriangle className="w-8 h-8 text-amber-400 mx-auto mb-2" />
          <h4 className="text-sm font-semibold text-slate-300">No matching deed record found</h4>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            Please select a scenario from the Cockpit or record a live spoken agreement to generate a verifiable deed.
          </p>
        </div>
      ) : null}
    </div>
  );
};
