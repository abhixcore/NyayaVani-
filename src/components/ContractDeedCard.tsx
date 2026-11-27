import React from 'react';
import { ContractTerms, AssentState, SpokenDeedSeal } from '../types/contract';
import { ShieldCheck, AlertCircle, FileCheck, QrCode, Calendar, IndianRupee, Layers, CheckCircle2 } from 'lucide-react';

interface ContractDeedCardProps {
  terms: ContractTerms;
  assentState: AssentState;
  spokenDeedSeal: SpokenDeedSeal | null;
  onOpenAssentModal: () => void;
}

export const ContractDeedCard: React.FC<ContractDeedCardProps> = ({
  terms,
  assentState,
  spokenDeedSeal,
  onOpenAssentModal
}) => {
  const isSealed = assentState === 'SEALED_ON_VOICE_CHAIN' || spokenDeedSeal !== null;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-2xl flex flex-col justify-between h-full">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div>
            <span className="text-[10px] font-mono tracking-widest text-amber-400 uppercase font-bold">
              Dynamic Spoken Deed
            </span>
            <h3 className="text-base font-bold text-slate-100 mt-0.5">
              {terms.contractTitle || 'Informal Spoken Agreement'}
            </h3>
          </div>

          <div className="text-right">
            {isSealed ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                SEALED & VERIFIED
              </span>
            ) : assentState === 'AMBIGUITY_DETECTED' ? (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/40 animate-pulse">
                <AlertCircle className="w-3.5 h-3.5" />
                AMBIGUITY DETECTED
              </span>
            ) : assentState === 'EXTRACTING_TERMS' ? (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-sky-500/20 text-sky-300 border border-sky-500/40">
                <Layers className="w-3.5 h-3.5 animate-spin" />
                PARSING STREAM
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-mono text-slate-400 bg-slate-800 border border-slate-700">
                AWAITING DIALOGUE
              </span>
            )}
          </div>
        </div>

        {/* Parties Box */}
        <div className="grid grid-cols-2 gap-3 my-4">
          <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
            <span className="text-[10px] uppercase font-mono text-slate-500 font-semibold">Party A (First Voice)</span>
            <p className="text-sm font-bold text-amber-300 mt-0.5">{terms.partyA.name || 'Speaker 1'}</p>
            <p className="text-[11px] text-slate-400">{terms.partyA.role || 'Employer / Landowner'}</p>
            <span className="text-[10px] text-emerald-400/90 font-mono flex items-center gap-1 mt-1">
              <CheckCircle2 className="w-3 h-3" /> Voice Fingerprint Ready
            </span>
          </div>

          <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
            <span className="text-[10px] uppercase font-mono text-slate-500 font-semibold">Party B (Second Voice)</span>
            <p className="text-sm font-bold text-emerald-300 mt-0.5">{terms.partyB.name || 'Speaker 2'}</p>
            <p className="text-[11px] text-slate-400">{terms.partyB.role || 'Worker / Tenant'}</p>
            <span className="text-[10px] text-emerald-400/90 font-mono flex items-center gap-1 mt-1">
              <CheckCircle2 className="w-3 h-3" /> Voice Fingerprint Ready
            </span>
          </div>
        </div>

        {/* Core Financial & Consideration Terms */}
        <div className="space-y-3">
          <div className="p-3.5 rounded-xl bg-gradient-to-r from-slate-950 to-slate-900 border border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400">
                <IndianRupee className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-mono text-slate-400">Agreed Consideration</span>
                <p className="text-lg font-extrabold text-slate-100 font-mono">
                  {terms.totalConsiderationRupees !== null
                    ? `₹${terms.totalConsiderationRupees.toLocaleString('en-IN')}`
                    : 'Listening for amount...'}
                </p>
              </div>
            </div>

            <div className="text-right">
              <span className="text-[10px] uppercase font-mono text-slate-400">Settlement Mode</span>
              <p className="text-xs font-semibold text-slate-200">
                {terms.paymentMode === 'UPI' ? (
                  <span className="text-emerald-400 font-mono font-bold">Digital UPI</span>
                ) : terms.paymentMode === 'CASH' ? (
                  <span className="text-amber-400 font-mono font-bold">Physical Cash</span>
                ) : (
                  <span className="text-slate-500 italic">Unspecified</span>
                )}
              </p>
            </div>
          </div>

          {/* Scope and Deliverable */}
          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-xs">
            <span className="text-[10px] uppercase font-mono text-slate-500 font-semibold block mb-1">
              Deliverables & Land/Unit Scope
            </span>
            <p className="text-slate-200 font-medium">{terms.scopeOfWork || 'Listening to conversation for work description...'}</p>
            {terms.landParcelOrUnit && (
              <p className="text-amber-400/90 font-mono mt-1 text-[11px]">📍 {terms.landParcelOrUnit}</p>
            )}
          </div>

          {/* Timeline & Duration */}
          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-sky-400" />
              <div>
                <span className="text-[10px] uppercase font-mono text-slate-500 block">Duration & Deadline</span>
                <span className="text-slate-200 font-medium">
                  {terms.duration || terms.cropSeasonOrDeadline || 'Pending discussion...'}
                </span>
              </div>
            </div>
            {terms.cropSeasonOrDeadline && (
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-sky-950/80 text-sky-300 border border-sky-800">
                {terms.cropSeasonOrDeadline}
              </span>
            )}
          </div>

          {/* Contingency Clause */}
          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-xs">
            <span className="text-[10px] uppercase font-mono text-slate-500 font-semibold block mb-0.5">
              Contingency & Loss Protection
            </span>
            <p className="text-slate-300 italic">
              {terms.contingencyClause || 'Auto-suggested: 50/50 mutual loss sharing in case of force majeure / crop flood.'}
            </p>
          </div>
        </div>
      </div>

      {/* Seal or Action Footer */}
      <div className="mt-4 pt-3 border-t border-slate-800">
        {spokenDeedSeal ? (
          <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/40 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <QrCode className="w-8 h-8 text-emerald-400" />
              <div>
                <span className="text-[10px] font-mono text-emerald-400 block font-semibold">
                  DEED ID: {spokenDeedSeal.deedId}
                </span>
                <span className="text-[9px] font-mono text-slate-400 block truncate max-w-[160px]">
                  HASH: {spokenDeedSeal.sha256Hash.slice(0, 24)}...
                </span>
              </div>
            </div>

            <button
              onClick={onOpenAssentModal}
              className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition shadow"
            >
              View Seal
            </button>
          </div>
        ) : (
          <button
            onClick={onOpenAssentModal}
            disabled={!terms.totalConsiderationRupees}
            className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition ${
              terms.totalConsiderationRupees
                ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-lg shadow-amber-500/20'
                : 'bg-slate-800 text-slate-500 cursor-not-allowed'
            }`}
          >
            <FileCheck className="w-4 h-4" />
            Certify Spoken Verbal Assent →
          </button>
        )}
      </div>
    </div>
  );
};
