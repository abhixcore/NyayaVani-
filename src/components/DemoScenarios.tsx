import React from 'react';
import { TranscriptUtterance, ContractTerms } from '../types/contract';
import { FileText, Wheat, Hammer, ShoppingCart } from 'lucide-react';

export interface PreloadedScenario {
  id: string;
  title: string;
  subtitle: string;
  category: 'AGRICULTURAL_BATAI' | 'DAILY_WAGE_LABOR' | 'KIRANA_CREDIT';
  icon: 'Wheat' | 'Hammer' | 'ShoppingCart';
  dialect: string;
  initialTerms: ContractTerms;
  utterances: TranscriptUtterance[];
}

export const SCENARIOS: PreloadedScenario[] = [
  {
    id: 'batai_lease',
    title: 'Agricultural Batai (Land Lease)',
    subtitle: 'Tenant Farmer & Landowner (Gorakhpur, UP)',
    category: 'AGRICULTURAL_BATAI',
    icon: 'Wheat',
    dialect: 'Bhojpuri-Hindi',
    initialTerms: {
      contractTitle: 'Agricultural Batai (Crop-Share) Land Lease',
      category: 'AGRICULTURAL_BATAI',
      partyA: { name: 'Ramesh Singh', role: 'Landowner', phoneOrId: '+91 98390 XXXXX', verified: true },
      partyB: { name: 'Suresh Kumar', role: 'Tenant Farmer (Bataidar)', phoneOrId: '+91 87654 XXXXX', verified: true },
      scopeOfWork: 'Paddy (Dhan) Cultivation & Harvesting',
      landParcelOrUnit: '10 Bigha Farmland (North Canal Parcel)',
      totalConsiderationRupees: 25000,
      paymentMode: 'UNSPECIFIED',
      paymentMilestones: ['₹10,000 at Sowing', '₹15,000 at Harvest'],
      duration: '6 Months',
      cropSeasonOrDeadline: 'Kharif Crop Season (June - Nov)',
      contingencyClause: ''
    },
    utterances: [
      {
        id: 'u1',
        speakerId: 'spk1',
        speakerName: 'Ramesh Singh',
        role: 'LANDLORD',
        textHindi: 'सुरेश भाई, नहर किनारे वाला अपना 10 बीघा खेत इस खरीफ फसल के लिए आपको बटाई पर दे रहे हैं।',
        textEnglish: 'Suresh bhai, I am giving you my 10 bigha farmland near the canal on batai (lease) for this Kharif season.',
        timestamp: '00:03',
        intent: 'OFFER'
      },
      {
        id: 'u2',
        speakerId: 'spk2',
        speakerName: 'Suresh Kumar',
        role: 'TENANT',
        textHindi: 'ठीक बा मालिक। पूरा 6 महीना धान की कटाई तक हम संभालेंगे। कुल पच्चीस हजार (₹25,000) तय हुआ था ना?',
        textEnglish: 'Understood Malik. I will manage paddy cultivation for the full 6 months until harvest. We agreed on Rs 25,000 total, right?',
        timestamp: '00:09',
        intent: 'TERM_SPECIFICATION'
      },
      {
        id: 'u3',
        speakerId: 'spk1',
        speakerName: 'Ramesh Singh',
        role: 'LANDLORD',
        textHindi: 'हाँ, 10 हजार बुवाई पर और बाकी 15 हजार कटाई के बाद।',
        textEnglish: 'Yes, 10 thousand at sowing and remaining 15 thousand right after harvest.',
        timestamp: '00:15',
        intent: 'TERM_SPECIFICATION'
      },
      {
        id: 'u4',
        speakerId: 'ai',
        speakerName: 'NyayaVani AI Mediator',
        role: 'MEDIATOR',
        textHindi: 'रमेश जी और सुरेश जी, कृपया स्पष्ट करें: क्या यह भुगतान नकद (Cash) में होगा या बैंक यूपीआई (UPI) से?',
        textEnglish: 'Ramesh ji and Suresh ji, please clarify: will this payment be settled in Cash or via digital UPI?',
        timestamp: '00:21',
        intent: 'CLARIFICATION'
      },
      {
        id: 'u5',
        speakerId: 'spk1',
        speakerName: 'Ramesh Singh',
        role: 'LANDLORD',
        textHindi: 'सीधा बैंक खाते में यूपीआई से ट्रांसफर करेंगे। अगर कोई सूखा या बाढ़ आया तो नुकसान आधा-आधा बाटेंगे।',
        textEnglish: 'Direct bank transfer via UPI. In case of flood or drought, loss will be shared 50-50.',
        timestamp: '00:27',
        intent: 'TERM_SPECIFICATION'
      },
      {
        id: 'u6',
        speakerId: 'spk2',
        speakerName: 'Suresh Kumar',
        role: 'TENANT',
        textHindi: 'हमार पूरा सहमति बा मालिक, ई बात एकदम मंजूर बा!',
        textEnglish: 'I have full agreement Malik, these terms are completely acceptable and agreed!',
        timestamp: '00:33',
        intent: 'ACCEPTANCE'
      }
    ]
  },
  {
    id: 'construction_wage',
    title: 'Daily Wage Construction Contract',
    subtitle: 'Contractor & Head Mason (Gurugram, HR)',
    category: 'DAILY_WAGE_LABOR',
    icon: 'Hammer',
    dialect: 'Hinglish',
    initialTerms: {
      contractTitle: 'Masonry & Plastering Daily Wage Contract',
      category: 'DAILY_WAGE_LABOR',
      partyA: { name: 'Vikas Sharma', role: 'Civil Contractor', phoneOrId: '+91 99110 XXXXX', verified: true },
      partyB: { name: 'Mohan Ram', role: 'Head Mason (Mistri)', phoneOrId: '+91 94520 XXXXX', verified: true },
      scopeOfWork: 'External Wall Plastering & Brickwork',
      landParcelOrUnit: 'Tower B - Floors 4 to 6',
      totalConsiderationRupees: 11900,
      paymentMode: 'UPI',
      paymentMilestones: ['Weekly payout every Saturday'],
      duration: '14 Working Days',
      cropSeasonOrDeadline: '15th December Completion',
      contingencyClause: 'Rainy day wage paid at 50% rate'
    },
    utterances: [
      {
        id: 'cw1',
        speakerId: 'spk1',
        speakerName: 'Vikas Sharma',
        role: 'EMPLOYER',
        textHindi: 'मोहन मिस्त्री, टावर B का 3 फ्लोर का प्लास्टर काम 14 दिन में खत्म करना है।',
        textEnglish: 'Mohan Mistri, you have to complete the 3 floors plaster work of Tower B in 14 days.',
        timestamp: '00:04',
        intent: 'OFFER'
      },
      {
        id: 'cw2',
        speakerId: 'spk2',
        speakerName: 'Mohan Ram',
        role: 'WORKER',
        textHindi: 'साब, मेरा दिहाड़ी ₹850 रोज का रहेगा, और हर शनिवार शाम को यूपीआई से भुगतान चाहिए।',
        textEnglish: 'Sir, my daily wage will be Rs 850 per day, and I need weekly UPI payment every Saturday evening.',
        timestamp: '00:10',
        intent: 'TERM_SPECIFICATION'
      },
      {
        id: 'cw3',
        speakerId: 'spk1',
        speakerName: 'Vikas Sharma',
        role: 'EMPLOYER',
        textHindi: 'डन, कुल 14 दिन का ₹11,900 बनेगा। सेफ्टी हेलमेट पहनना अनिवार्य है।',
        textEnglish: 'Done, for 14 days that totals Rs 11,900. Safety helmets are mandatory on site.',
        timestamp: '00:16',
        intent: 'TERM_SPECIFICATION'
      },
      {
        id: 'cw4',
        speakerId: 'spk2',
        speakerName: 'Mohan Ram',
        role: 'WORKER',
        textHindi: 'हाँ साब, मुझे पूरी शर्ते मंजूर हैं। काम कल सुबह 8 बजे से शुरू!',
        textEnglish: 'Yes sir, I accept all terms completely. Work starts tomorrow 8 AM sharp!',
        timestamp: '00:22',
        intent: 'ACCEPTANCE'
      }
    ]
  },
  {
    id: 'kirana_credit',
    title: 'Kirana Wholesale Credit Advance',
    subtitle: 'Wholesaler & Retailer (Indore Mandi, MP)',
    category: 'KIRANA_CREDIT',
    icon: 'ShoppingCart',
    dialect: 'Hindi-Malwi',
    initialTerms: {
      contractTitle: 'Kirana Wholesale Goods Credit Supply',
      category: 'KIRANA_CREDIT',
      partyA: { name: 'Omprakash Gupta', role: 'Grain Wholesaler', phoneOrId: '+91 98260 XXXXX', verified: true },
      partyB: { name: 'Raju Rathore', role: 'Kirana Store Owner', phoneOrId: '+91 97530 XXXXX', verified: true },
      scopeOfWork: 'Supply of 20 Sacks Wheat Flour & 10 Oil Tins',
      landParcelOrUnit: 'Shop No. 14, Azad Market',
      totalConsiderationRupees: 45000,
      paymentMode: 'UPI',
      paymentMilestones: ['50% at 15 Days', 'Remaining 50% at 30 Days'],
      duration: '30 Days Credit Cycle',
      cropSeasonOrDeadline: '30th Dec Final Reconciliation',
      contingencyClause: '2% monthly interest after credit due date'
    },
    utterances: [
      {
        id: 'kc1',
        speakerId: 'spk1',
        speakerName: 'Omprakash Gupta',
        role: 'MERCHANT',
        textHindi: 'राजू, इस महीने का ₹45,000 का माल उधार जा रहा है। 30 दिन का समय मिलेगा।',
        textEnglish: 'Raju, Rs 45,000 worth of grain goods is being dispatched on credit. You get a 30-day window.',
        timestamp: '00:03',
        intent: 'OFFER'
      },
      {
        id: 'kc2',
        speakerId: 'spk2',
        speakerName: 'Raju Rathore',
        role: 'BUYER',
        textHindi: 'गुप्ता जी, पंद्रह दिन पर आधा ₹22,500 दे दूंगा और बाकी महीने के अंत में चुकता कर दूंगा।',
        textEnglish: 'Gupta ji, I will pay half (Rs 22,500) at 15 days and clear the rest by month end.',
        timestamp: '00:09',
        intent: 'TERM_SPECIFICATION'
      },
      {
        id: 'kc3',
        speakerId: 'spk1',
        speakerName: 'Omprakash Gupta',
        role: 'MERCHANT',
        textHindi: '30 दिन के बाद देरी हुई तो 2% ब्याज लगेगा, याद रखना।',
        textEnglish: 'Remember, any delay past 30 days incurs a 2% monthly interest fee.',
        timestamp: '00:15',
        intent: 'TERM_SPECIFICATION'
      },
      {
        id: 'kc4',
        speakerId: 'spk2',
        speakerName: 'Raju Rathore',
        role: 'BUYER',
        textHindi: 'हाँ गुप्ता जी, सौदा पक्का। मुझे सब नियम मंजूर हैं।',
        textEnglish: 'Yes Gupta ji, the deal is set. I agree to all conditions.',
        timestamp: '00:21',
        intent: 'ACCEPTANCE'
      }
    ]
  }
];

interface DemoScenariosProps {
  onSelectScenario: (scenario: PreloadedScenario) => void;
  selectedId: string;
}

export const DemoScenarios: React.FC<DemoScenariosProps> = ({ onSelectScenario, selectedId }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Wheat': return <Wheat className="w-5 h-5 text-amber-400" />;
      case 'Hammer': return <Hammer className="w-5 h-5 text-sky-400" />;
      case 'ShoppingCart': return <ShoppingCart className="w-5 h-5 text-emerald-400" />;
      default: return <FileText className="w-5 h-5 text-indigo-400" />;
    }
  };

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-400"></span>
            Test Instantly: Preloaded Bharat Scenarios
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Evaluators: Click any scenario below to run a full simulated voice agreement without a microphone!
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {SCENARIOS.map((sc) => {
          const isSelected = sc.id === selectedId;
          return (
            <button
              key={sc.id}
              onClick={() => onSelectScenario(sc)}
              className={`text-left p-3.5 rounded-xl border transition-all duration-200 flex flex-col justify-between ${
                isSelected
                  ? 'bg-amber-950/40 border-amber-500/60 shadow-md ring-1 ring-amber-500/30'
                  : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 hover:bg-slate-800/40'
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                  {getIcon(sc.icon)}
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                  {sc.dialect}
                </span>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-slate-200">{sc.title}</h4>
                <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">{sc.subtitle}</p>
              </div>

              <div className="mt-3 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                <span>Value: <strong className="text-amber-400 font-mono">₹{sc.initialTerms.totalConsiderationRupees?.toLocaleString('en-IN')}</strong></span>
                <span className="text-xs text-amber-400/90 hover:underline font-medium">Load & Play →</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
