import { ContractTerms, TranscriptUtterance, AmbiguityAlert } from '../types/contract';

export class VernacularNlpEngine {
  /**
   * Parse Indian colloquial currency and numerical representations
   */
  static parseRupees(text: string): number | null {
    const clean = text.toLowerCase();
    
    // Check colloquial representations
    if (clean.includes('dhai hazar') || clean.includes('dhayi hazar') || clean.includes('2.5 hazar')) return 2500;
    if (clean.includes('dedh hazar') || clean.includes('1.5 hazar')) return 1500;
    if (clean.includes('paune do lakh')) return 175000;
    if (clean.includes('ek lakh') || clean.includes('1 lakh')) return 100000;

    // Check "X hazar" or "X thousand"
    const hazarMatch = clean.match(/(\d+(?:\.\d+)?)\s*(?:hazar|hazaar|thousand|k)/);
    if (hazarMatch) {
      return Math.round(parseFloat(hazarMatch[1]) * 1000);
    }

    // Check direct numbers preceded or followed by rs / rupaye / inr / ₹
    const rupeeMatch = clean.match(/(?:rs\.?|₹|rupaye|rupees)?\s*(\d{2,7})\s*(?:rs\.?|₹|rupaye|rupees)?/);
    if (rupeeMatch && rupeeMatch[1]) {
      const val = parseInt(rupeeMatch[1], 10);
      if (val >= 100) return val; // avoid matching small stray numbers
    }

    return null;
  }

  /**
   * Detect land parcels or quantity (Bigha, Acre, Guntha, Days, Hours)
   */
  static parseScopeOrParcel(text: string): { parcel?: string; scope?: string } {
    const clean = text.toLowerCase();
    const result: { parcel?: string; scope?: string } = {};

    const bighaMatch = clean.match(/(\d+)\s*(?:bigha|beegha|vighe|bighas)/);
    if (bighaMatch) result.parcel = `${bighaMatch[1]} Bigha Land Parcel`;

    const acreMatch = clean.match(/(\d+)\s*(?:acre|ekad|acres)/);
    if (acreMatch) result.parcel = `${acreMatch[1]} Acre Farmland`;

    if (clean.includes('chawal') || clean.includes('dhan')) result.scope = 'Paddy (Dhan) Cultivation & Harvesting';
    if (clean.includes('gehun') || clean.includes('wheat')) result.scope = 'Wheat (Gehun) Sowing & Threshing';
    if (clean.includes('diwar') || clean.includes('plaster') || clean.includes('construction')) result.scope = 'Masonry & Wall Plastering Work';
    if (clean.includes('mandi') || clean.includes('hamali') || clean.includes('bori')) result.scope = 'Mandi Grain Sacks Unloading & Transport';

    return result;
  }

  /**
   * Detect payment method
   */
  static parsePaymentMode(text: string): 'CASH' | 'UPI' | 'KIND_CROP_SHARE' | 'UNSPECIFIED' {
    const clean = text.toLowerCase();
    if (clean.includes('upi') || clean.includes('phonepe') || clean.includes('gpay') || clean.includes('paytm')) return 'UPI';
    if (clean.includes('nagad') || clean.includes('cash') || clean.includes('roker')) return 'CASH';
    if (clean.includes('aadha-aadha') || clean.includes('half half') || clean.includes('batai') || clean.includes('fasal ka hissa')) return 'KIND_CROP_SHARE';
    return 'UNSPECIFIED';
  }

  /**
   * Detect season or timeline
   */
  static parseDurationOrTimeline(text: string): { duration?: string; season?: string } {
    const clean = text.toLowerCase();
    const res: { duration?: string; season?: string } = {};

    if (clean.includes('kharif') || clean.includes('barsat')) res.season = 'Kharif Crop Season (June - Nov)';
    if (clean.includes('rabi') || clean.includes('sardi')) res.season = 'Rabi Crop Season (Oct - April)';
    if (clean.includes('katayi tak') || clean.includes('harvest')) res.season = 'Until Full Harvest & Crop Handover';

    const monthMatch = clean.match(/(\d+)\s*(?:mahine|mahina|months?)/);
    if (monthMatch) res.duration = `${monthMatch[1]} Months`;

    const daysMatch = clean.match(/(\d+)\s*(?:din|dino|days?)/);
    if (daysMatch) res.duration = `${daysMatch[1]} Working Days`;

    return res;
  }

  /**
   * Detect mutual verbal assent phrases across Indian vernacular dialects
   */
  static detectAssent(text: string): boolean {
    const clean = text.toLowerCase().trim();
    const assentKeywords = [
      'theek ba', 'theek hai', 'manzoor ba', 'manzoor hai', 'haan manzoor',
      'pakka samjho', 'hogeela deal', 'deal pakki', 'sammati hai', 'theek che',
      'seri nga', 'avvaluthan', 'sare andi', 'ho thik ahe', 'sharth manzoor',
      'done deal', 'agreed', 'haan bilkul', 'haan ji', 'ha sahib'
    ];

    return assentKeywords.some(phrase => clean.includes(phrase));
  }

  /**
   * Evaluates missing terms that warrant active AI voice clarification
   */
  static evaluateAmbiguities(terms: ContractTerms): AmbiguityAlert[] {
    const alerts: AmbiguityAlert[] = [];

    // Check payment mode
    if (terms.paymentMode === 'UNSPECIFIED' && terms.totalConsiderationRupees !== null) {
      alerts.push({
        field: 'paymentMode',
        severity: 'MEDIUM',
        spokenPromptHindi: `${terms.partyA.name} ji, kya payment cash mein hoga ya UPI se transfer karenge?`,
        spokenPromptEnglish: `${terms.partyA.name}, will this consideration be paid in cash or via digital UPI?`,
        resolved: false
      });
    }

    // Check duration or timeline
    if (!terms.duration && !terms.cropSeasonOrDeadline) {
      alerts.push({
        field: 'timeline',
        severity: 'HIGH',
        spokenPromptHindi: `Kripya batayein, yeh samjhauta kitne mahine ke liye ya kis fasal katayi tak laagu rahega?`,
        spokenPromptEnglish: `Please clarify: is this agreement for a specific number of months, or until the end of the harvest?`,
        resolved: false
      });
    }

    // Check crop failure contingency in agricultural contracts
    if (terms.category === 'AGRICULTURAL_BATAI' && !terms.contingencyClause) {
      alerts.push({
        field: 'contingencyClause',
        severity: 'MEDIUM',
        spokenPromptHindi: `Agar barish ya keede se fasal nuksaan hui, toh lapaa aur laagat ka batwara kaise hoga?`,
        spokenPromptEnglish: `In case of unexpected flood or crop damage, what is the agreed loss-sharing contingency?`,
        resolved: false
      });
    }

    return alerts;
  }
}
