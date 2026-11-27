# NyayaVani (न्यायवाणी) — Pitch Deck
## India Runs on Voice Hackathon 2026 (Scaler × Wispr Flow)

---

### Slide 1: Cover
* **Title:** NyayaVani (न्यायवाणी)
* **Subtitle:** Ambient Spoken Micro-Contracts & Mutual Assent Protocol for Bharat's Informal Workforce
* **Theme:** Voice-First Legal & Financial Security for 450M Informal Workers
* **Tagline:** *"Jahan Zubaan Hi Kafi Hai, Wahan Zubaan Hi Saboot Hai"* (Where spoken word is customary, spoken word becomes proof).

---

### Slide 2: Problem & Context
* **Who Has the Problem?**
  - Over 450 million unorganized workers across India: agricultural tenant farmers (*batai* cultivators), daily-wage construction laborers, mandi porters (*hamals*), domestic help, and rural artisans.
  - Every year, an estimated **₹100,000+ Crore** in economic transactions, crop-shares, wage arrangements, and asset leases happen **purely by spoken dialogue** over tea stalls or at farm gates.
* **The Core Friction:**
  1. Over 70% cannot read or draft complex English/Hindi legal contracts.
  2. Spoken agreements leave zero evidentiary trail, resulting in rampant wage theft, arbitrary deductions, and sudden land evictions.
  3. Introducing written paper contracts creates social mistrust and intimidation (*"Don't you trust my word?"*).

---

### Slide 3: Solution — NyayaVani
* **The Core Innovation:**
  - NyayaVani is **NOT** a 1-on-1 typing bot. It is an **ambient, non-intrusive voice witness** placed between two individuals conversing naturally in their regional dialect (Hinglish, Bhojpuri-Hindi, Tamil, Marathi).
* **How It Solves the Problem:**
  1. **Dual-Speaker Diarization:** Listens to natural dialogue without requiring push-to-talk.
  2. **Mutual Assent & Ambiguity Engine:** Real-time extraction of financial terms, work scope, deadlines, and verbal agreement (*"Haan theek ba"*, *"Manzoor hai"*).
  3. **Active Voice Clarification:** If a key clause is missing (e.g. payment mode or crop-loss contingency), the AI voice actively chimes in through the phone speaker to clarify.
  4. **Spoken Audio-Deed:** Generates a timestamped, cryptographically hashed audio receipt (SHA-256) and sends a 30-second vernacular summary via WhatsApp audio or automated IVR call.

---

### Slide 4: Target Market & Market Sizing (Who It Is For)
* **Total Addressable Market (TAM):**
  - 450 Million+ informal workers in India (Ministry of Labour & Employment / e-Shram registry).
  - 65 Million+ micro-merchants and smallholder farm landowners.
* **Serviceable Available Market (SAM):**
  - 140 Million+ smartphone-equipped informal workers and tenant farmers in rural and peri-urban hubs.
* **Serviceable Obtainable Market (SOM - Year 1 & 2):**
  - 2.5 Million agricultural tenant farmers in UP, Bihar, Punjab, and MP, partnered with local Kisan Cooperatives and Gram Panchayats.

---

### Slide 5: Technical Dependencies & Resilience
* **Core Technology Stack:**
  - **Speech Ingestion & Diarization:** Web Audio API with real-time stereo FFT visualizer and Web Speech API.
  - **Vernacular NLU Layer:** Hybrid intent parsing supporting code-switching (Bhojpuri-Hindi, Hinglish, Tamil) and colloquial Indian numbering (*dhai hazar, 1.5 lakh*).
  - **Cryptographic Trust Seal:** SHA-256 hashing of verbal assent audio snippets and transaction primitives.
* **What Happens if Voice Tools/AI Models Get Costly or Stop Working?**
  - **Edge-First Fallback:** NyayaVani is architected with a strict zero-dependency edge fallback. 
  - If cloud APIs (Whisper/Wispr Flow/Gemini) fail or network drops in remote rural villages, the application automatically shifts to **browser-native Web Speech API and local regex-based NLP parsing**.
  - All critical contract formation, ambiguity prompts, and SHA-256 deed generation run **100% on-device** without external server calls.

---

### Slide 6: Launch Plan & Go-To-Market (GTM)
* **Phase 1 (Months 1–3) — Grassroots Trust Networks:**
  - Pilot with 50 Gram Panchayats and Krishi Vigyan Kendras (KVKs) in eastern UP and Bihar during the upcoming Kharif sowing season.
  - Train 500 village VLEs (Common Service Center operators) to introduce NyayaVani as an ambient mediator during farm gate agreements.
* **Phase 2 (Months 4–8) — Institutional Partnerships:**
  - Integrate with Agri-Fintechs (Kisan Credit Card providers) and micro-finance institutions (MFIs) where completed, dispute-free voice deeds serve as an alternative **"Spoken Reputation Score"** for collateral-free micro-loans.
* **Phase 3 (Months 9–18) — Civil & Labor Tribunal Integration:**
  - Open API for Lok Adalats and labor arbitration boards, enabling dispute arbiters to settle verbal wage and tenancy claims in under 2 minutes by scanning the Spoken Deed QR code.

---

### Slide 7: Impact & Vision
* **The End State:**
  - Transform spoken dialogue from an informal, vulnerable exchange into a legally recognized, empowering asset for every worker in Bharat.
  - **"Voice is the only interface Bharat truly owns. NyayaVani makes it binding."**
