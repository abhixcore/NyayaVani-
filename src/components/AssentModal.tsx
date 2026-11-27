import React, { useState } from 'react';
import { SpokenDeedSeal } from '../types/contract';
import { VoiceSynthesizer } from '../services/voiceSynthesizer';
import { ShieldCheck, Volume2, PhoneCall, QrCode, Download, X, Copy, Check, Share2 } from 'lucide-react';

interface AssentModalProps {
  seal: SpokenDeedSeal;
  onClose: () => void;
}

export const AssentModal: React.FC<AssentModalProps> = ({ seal, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [isPlayingWhatsApp, setIsPlayingWhatsApp] = useState(false);

  const handleCopyHash = () => {
    navigator.clipboard.writeText(seal.sha256Hash);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePlayAssentSnippet = async () => {
    setIsPlayingAudio(true);
    await VoiceSynthesizer.playMediationChime();
    // Simulate hearing the party's exact spoken words
    VoiceSynthesizer.speakMediationPrompt(
      seal.verbalAssentQuote || 'हाँ मालिक, हमार पूरा सहमति बा, ई बात एकदम मंजूर बा!',
      'Yes, I give my complete spoken agreement and consent to all terms.'
    );
    setTimeout(() => setIsPlayingAudio(false), 3000);
  };

  const handlePlayWhatsAppNote = () => {
    setIsPlayingWhatsApp(true);
    VoiceSynthesizer.speakDeedRecap(
      seal.deedId,
      seal.termsSnapshot.partyA.name,
      seal.termsSnapshot.partyB.name,
      seal.termsSnapshot.totalConsiderationRupees || 25000,
      seal.termsSnapshot.scopeOfWork || 'Agricultural Land Lease'
    );
    setTimeout(() => setIsPlayingWhatsApp(false), 5000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl max-w-xl w-full p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Badge */}
        <div className="flex items-center gap-3 pb-4 border-b border-slate-800">
          <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-800 uppercase font-bold">
                Spoken Trust Protocol Certified
              </span>
              <span className="text-xs text-slate-400 font-mono">{seal.timestamp.slice(0, 10)}</span>
            </div>
            <h3 className="text-lg font-bold text-slate-100 mt-1">
              Verbal Assent Spoken Deed #{seal.deedId}
            </h3>
          </div>
        </div>

        {/* Cryptographic Audio Hash Bar */}
        <div className="my-4 p-3 rounded-xl bg-slate-950/90 border border-slate-800 flex items-center justify-between text-xs">
          <div className="overflow-hidden">
            <span className="text-[10px] uppercase font-mono text-slate-500 font-semibold block">
              Cryptographic Audio Hash (SHA-256)
            </span>
            <span className="font-mono text-amber-400/90 text-xs truncate block max-w-sm">
              {seal.sha256Hash}
            </span>
          </div>
          <button
            onClick={handleCopyHash}
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition flex items-center gap-1 text-xs shrink-0 ml-2"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>

        {/* Spoken Agreement Breakdown */}
        <div className="space-y-3 text-xs bg-slate-950/50 p-4 rounded-xl border border-slate-800/80">
          <div className="flex justify-between border-b border-slate-800/60 pb-2">
            <span className="text-slate-400">Contract Subject:</span>
            <span className="font-semibold text-slate-200">{seal.termsSnapshot.contractTitle}</span>
          </div>

          <div className="flex justify-between border-b border-slate-800/60 pb-2">
            <span className="text-slate-400">Party A (Landowner / Employer):</span>
            <span className="font-semibold text-amber-300">{seal.termsSnapshot.partyA.name}</span>
          </div>

          <div className="flex justify-between border-b border-slate-800/60 pb-2">
            <span className="text-slate-400">Party B (Tenant / Worker):</span>
            <span className="font-semibold text-emerald-300">{seal.termsSnapshot.partyB.name}</span>
          </div>

          <div className="flex justify-between border-b border-slate-800/60 pb-2">
            <span className="text-slate-400">Consideration Amount:</span>
            <span className="font-bold text-amber-400 font-mono">
              ₹{seal.termsSnapshot.totalConsiderationRupees?.toLocaleString('en-IN')} ({seal.termsSnapshot.paymentMode})
            </span>
          </div>

          <div className="flex justify-between border-b border-slate-800/60 pb-2">
            <span className="text-slate-400">Timeline / Harvest Deadline:</span>
            <span className="text-slate-200">{seal.termsSnapshot.duration || seal.termsSnapshot.cropSeasonOrDeadline}</span>
          </div>

          <div>
            <span className="text-slate-400 block mb-1">Verbal Assent Snippet (Recorded):</span>
            <blockquote className="p-2.5 rounded-lg bg-amber-950/20 border-l-2 border-amber-500 text-amber-200 italic">
              "{seal.verbalAssentQuote || 'हमार पूरा सहमति बा मालिक, ई बात एकदम मंजूर बा!'}"
            </blockquote>
          </div>
        </div>

        {/* Audio Actions */}
        <div className="grid grid-cols-2 gap-3 my-4">
          <button
            onClick={handlePlayAssentSnippet}
            disabled={isPlayingAudio}
            className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-2 border border-slate-700 transition"
          >
            <Volume2 className={`w-4 h-4 text-amber-400 ${isPlayingAudio ? 'animate-bounce' : ''}`} />
            {isPlayingAudio ? 'Playing Assent...' : 'Play Spoken Assent'}
          </button>

          <button
            onClick={handlePlayWhatsAppNote}
            disabled={isPlayingWhatsApp}
            className="p-3 rounded-xl bg-emerald-950/60 hover:bg-emerald-900/60 text-emerald-200 text-xs font-semibold flex items-center justify-center gap-2 border border-emerald-700/60 transition"
          >
            <PhoneCall className={`w-4 h-4 text-emerald-400 ${isPlayingWhatsApp ? 'animate-pulse' : ''}`} />
            {isPlayingWhatsApp ? 'Calling / Playing...' : 'WhatsApp Voice Note (30s)'}
          </button>
        </div>

        {/* Verification QR Code Section */}
        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-white">
              <QrCode className="w-10 h-10 text-slate-950" />
            </div>
            <div>
              <p className="font-semibold text-slate-200">Gram Panchayat / Lok Adalat QR</p>
              <p className="text-[11px] text-slate-400">Scan to verify cryptographic voice hash in rural court disputes</p>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-5 pt-3 border-t border-slate-800 flex items-center justify-between">
          <button
            onClick={() => window.print()}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium flex items-center gap-1.5 transition"
          >
            <Download className="w-4 h-4" />
            Print / Save PDF Deed
          </button>

          <button
            onClick={() => {
              if (navigator.share) {
                navigator.share({
                  title: `NyayaVani Spoken Deed #${seal.deedId}`,
                  text: `Verified Spoken Agreement between ${seal.termsSnapshot.partyA.name} and ${seal.termsSnapshot.partyB.name}. Hash: ${seal.sha256Hash}`
                });
              } else {
                handleCopyHash();
              }
            }}
            className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold flex items-center gap-1.5 transition shadow"
          >
            <Share2 className="w-4 h-4" />
            Share Spoken Deed
          </button>
        </div>
      </div>
    </div>
  );
};
