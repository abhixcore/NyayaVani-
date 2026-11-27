import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// In-memory registry for verified voice deeds
const deedRegistry = new Map();

// API Health Check
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    project: 'NyayaVani (न्यायवाणी)',
    description: 'Ambient Spoken Micro-Contracts & Assent Protocol for Bharat',
    version: '1.0.0',
    zero_key_mode: true,
    timestamp: new Date().toISOString()
  });
});

// API Endpoint to generate SHA-256 cryptographic Audio-Deed Seal
app.post('/api/hash-deed', (req, res) => {
  const { parties, consideration, deliverables, audioSnippetMeta, timestamp } = req.body;
  
  const payloadString = JSON.stringify({
    parties: parties || {},
    consideration: consideration || {},
    deliverables: deliverables || {},
    audioSnippetMeta: audioSnippetMeta || {},
    timestamp: timestamp || new Date().toISOString()
  });

  const hash = crypto.createHash('sha256').update(payloadString).digest('hex');
  const deedId = `NV-${Date.now().toString().slice(-6)}-${hash.slice(0, 6).toUpperCase()}`;

  const registeredDeed = {
    deedId,
    hash,
    payload: JSON.parse(payloadString),
    status: 'VERIFIED_ON_VOICE_CHAIN',
    createdAt: new Date().toISOString()
  };

  deedRegistry.set(deedId, registeredDeed);

  res.json({
    success: true,
    deedId,
    hash,
    verificationUrl: `/verify/${deedId}`,
    registeredDeed
  });
});

// API Endpoint to verify a Spoken Deed (for Gram Panchayat / Lok Adalat)
app.get('/api/verify-deed/:deedId', (req, res) => {
  const { deedId } = req.params;
  const deed = deedRegistry.get(deedId);

  if (!deed) {
    return res.status(404).json({
      success: false,
      message: 'Deed not found or expired from session cache.'
    });
  }

  res.json({
    success: true,
    deed
  });
});

// Serve frontend build if dist folder exists
const distPath = path.join(__dirname, 'dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.get('*', (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
} else {
  app.get('/', (req, res) => {
    res.send(`
      <!DOCTYPE html>
      <html>
        <head><title>NyayaVani Backend</title></head>
        <body style="font-family: sans-serif; background: #0f172a; color: #f8fafc; padding: 40px; text-align: center;">
          <h1 style="color: #f59e0b;">🎙️ NyayaVani (न्यायवाणी) Server Running</h1>
          <p>Production server is listening on port ${PORT}.</p>
          <p>Run <code>npm run build</code> to compile the frontend, or <code>npm run dev</code> for hot-reload development.</p>
          <p><a href="/health" style="color: #38bdf8;">Check Health API</a></p>
        </body>
      </html>
    `);
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`====================================================`);
  console.log(`🎙️ NyayaVani (न्यायवाणी) started on http://0.0.0.0:${PORT}`);
  console.log(`✅ Zero-Key Mode: Active (No external API keys required)`);
  console.log(`====================================================`);
});
