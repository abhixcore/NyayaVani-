# NyayaVani (न्यायवाणी) — Voice-Native Trust Protocol for Bharat

> **Submission for Scaler × Wispr Flow Hackathon 2026 ("India Runs on Voice") — Round 2: The Build**  
> **Track:** Civic Trust, Informal Workforce & Vernacular Economic Empowerment  
> **Live Port:** `http://localhost:3000` (Dockerized) · **Zero-Key Mode Active**

---

## 🌟 Executive Summary

Over **450 million unorganized workers in India** (tenant farmers, daily wage laborers, mandi porters, domestic help) execute an estimated **₹100,000+ Crore** in agreements every year **purely through spoken words** over tea or at farm gates. 

Because formal written contracts create social mistrust (*"Don't you trust my word?"*) and over 70% of this population cannot read legal texts, workers routinely suffer from wage theft, arbitrary deductions, and sudden crop eviction.

**NyayaVani (न्यायवाणी)** is an **ambient, multi-speaker voice witness** that sits between two individuals conversing naturally in their mother tongue (Hinglish, Bhojpuri-Hindi, Tamil). It passively listens, extracts legally binding transaction terms, actively chimes in via voice if critical details are ambiguous, and certifies mutual verbal assent (*"Haan theek ba / Haan manzoor hai"*) into an immutable, SHA-256 hashed **Spoken Audio-Deed**.

---

## 🚀 Quickstart (One-Command Docker Setup)

As required by the Round 2 specifications, NyayaVani can be launched with **a single command** and requires **zero external API keys** to run.

### Option 1: Run with Docker Compose (Recommended for Evaluators)
```bash
# Clone and enter the repository
git clone https://github.com/abhixcore/NyayaVani-
cd nyayavani

# Start container (builds and maps port 3000:3000)
docker compose up
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser. The app will immediately display the full interactive cockpit!

---

### Option 2: Run with Node.js Locally
```bash
# Install dependencies
npm install

# Build production assets
npm run build

# Start production server on port 3000
npm start
```
Alternatively, for hot-reload development:
```bash
npm run dev
```

---

## 🔑 Zero-Key Resilience Architecture

* **No Secret Keys Required:** Evaluators do not need an OpenAI, Google, or Anthropic key to test any feature.
* **Native Browser Speech & Web Audio APIs:** Ambient dual-channel visualization, FFT audio waves, synthesized voice prompts, and SHA-256 cryptographic hashing all run in-browser and on the local Node.js server.
* **Pre-loaded Simulated Scenarios:** Evaluators can click any of the 3 realistic Indian scenarios (Agricultural *Batai*, Construction Daily Wage, Kirana Credit) to test full multi-speaker dialogue without needing a microphone.

---

## 🏛️ System Architecture

```mermaid
flowchart TD
    subgraph Client ["Client Browser (Ambient Listening Cockpit)"]
        MIC["Audio Ingestion (Web Audio API / FFT Visualizer)"]
        STT["Vernacular Speech Stream (Bilingual Code-Switching)"]
        NLP["Vernacular NLP Primitives Extractor"]
        AMB{"Ambiguity Engine"}
        TTS["Active Voice Interrupter (Web Speech Synthesis + Chime)"]
        DEED["Dynamic Spoken Deed Auto-Filler"]
    end

    subgraph Core ["Trust & Verification Engine"]
        ASSENT{"Mutual Verbal Assent Detected?"}
        HASH["SHA-256 Cryptographic Audio Fingerprinter"]
        SEAL["Spoken Audio-Deed Card + QR Code"]
        PORTAL["Gram Panchayat / Lok Adalat Dispute Portal"]
    end

    MIC --> STT --> NLP
    NLP --> AMB
    AMB -- "Missing Payment/Timeline" --> TTS
    TTS --> MIC
    NLP --> DEED
    NLP --> ASSENT
    ASSENT -- "Haan Theek Ba / Agreed" --> HASH
    HASH --> SEAL
    SEAL --> PORTAL
```

---

## 📋 Evaluation Deliverables Checklist

| Deliverable | Requirement | Status | Location |
| :--- | :--- | :--- | :--- |
| **1. Codebase on GitHub** | Public repo, `docker-compose.yml`, port 3000, 300+ lines custom code, zero keys needed | ✅ Completed | Root directory (`Dockerfile`, `docker-compose.yml`, `src/`) |
| **2. Demo Video** | 3 minutes or less, public/unlisted YouTube video | ✅ Script Ready | [`DEMO_VIDEO_SCRIPT.md`](DEMO_VIDEO_SCRIPT.md) |
| **3. Pitch Deck (PDF)** | Text-focused PDF covering problem, TAM, dependencies, launch plan | ✅ PDF Tool Ready | [`PITCH_DECK.md`](PITCH_DECK.md) & [`PITCH_DECK.html`](PITCH_DECK.html) |
| **4. Live Link** | Working web URL (Optional Bonus) | 🌐 Ready to Deploy | Instructions below |

---

## 🧪 Interactive Evaluator Walkthrough

1. **Test Preloaded Scenarios:** On the top card, click on **"Agricultural Batai (Land Lease)"**.
2. **Watch Ambient Dialogue:** Click **"Simulate Dialogue"**. Observe:
   - The dual-waveform visualizer animating between Speaker 1 (Landlord) and Speaker 2 (Farmer).
   - Real-time rolling transcript with bilingual translations.
   - Dynamic auto-filling of the contract terms on the right.
3. **Experience Active AI Voice Interruption:**
   - When the payment mode is left unspecified, the amber alert banner activates, a melodic chime rings, and the AI speaks in Hindi:
     > *"रमेश जी और सुरेश जी, कृपया स्पष्ट करें: क्या यह भुगतान नकद में होगा या बैंक यूपीआई से?"*
4. **Inspect the Spoken Audio-Deed:**
   - Once mutual verbal assent (*"Haan theek ba, manzoor hai"*) is detected, click **"Certify Spoken Verbal Assent"**.
   - Listen to the recorded assent audio snippet or the simulated 30-second WhatsApp voice note!
5. **Test Dispute Arbitration:** Switch to the **"Panchayat Dispute Portal"** tab to see how a village Sarpanch can verify the SHA-256 audio hash and settle disputes in seconds.

---

## 📜 License
MIT License · Built with pride for Bharat · Scaler × Wispr Flow Hackathon 2026.
