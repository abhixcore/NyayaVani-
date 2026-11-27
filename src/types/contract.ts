export type SpeakerRole = 'LANDLORD' | 'TENANT' | 'EMPLOYER' | 'WORKER' | 'MERCHANT' | 'BUYER' | 'MEDIATOR';

export interface Speaker {
  id: string;
  name: string;
  role: SpeakerRole;
  nativeLanguage: string;
  avatarColor: string;
}

export interface TranscriptUtterance {
  id: string;
  speakerId: string;
  speakerName: string;
  role: SpeakerRole;
  textHindi: string;
  textEnglish: string;
  timestamp: string;
  intent?: 'OFFER' | 'COUNTER_OFFER' | 'ACCEPTANCE' | 'TERM_SPECIFICATION' | 'AMBIGUITY' | 'CLARIFICATION';
  extractedKey?: string;
  audioDurationSec?: number;
}

export interface ContractTerms {
  contractTitle: string;
  category: 'AGRICULTURAL_BATAI' | 'DAILY_WAGE_LABOR' | 'KIRANA_CREDIT' | 'CUSTOM';
  partyA: {
    name: string;
    role: string;
    phoneOrId: string;
    verified: boolean;
  };
  partyB: {
    name: string;
    role: string;
    phoneOrId: string;
    verified: boolean;
  };
  scopeOfWork: string;
  landParcelOrUnit: string;
  totalConsiderationRupees: number | null;
  paymentMode: 'CASH' | 'UPI' | 'KIND_CROP_SHARE' | 'UNSPECIFIED';
  paymentMilestones: string[];
  duration: string;
  cropSeasonOrDeadline: string;
  contingencyClause: string;
}

export type AssentState = 
  | 'IDLE' 
  | 'LISTENING' 
  | 'EXTRACTING_TERMS' 
  | 'AMBIGUITY_DETECTED' 
  | 'AWAITING_ASSENT' 
  | 'ASSENT_CONFIRMED' 
  | 'SEALED_ON_VOICE_CHAIN';

export interface AmbiguityAlert {
  field: string;
  severity: 'HIGH' | 'MEDIUM';
  spokenPromptHindi: string;
  spokenPromptEnglish: string;
  resolved: boolean;
}

export interface SpokenDeedSeal {
  deedId: string;
  sha256Hash: string;
  timestamp: string;
  audioSnippetDuration: string;
  verbalAssentQuote: string;
  qrCodeMockUrl: string;
  whatsappAudioSummaryUrl: string;
  termsSnapshot: ContractTerms;
}
