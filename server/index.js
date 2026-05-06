/**
 * CeylonByte — Backend Server (Groq + Google Sheets Lead Capture)
 */

const express = require('express');
const cors    = require('cors');
const Groq    = require('groq-sdk');
const path    = require('path');
const https   = require('https');
require('dotenv').config();

const app    = express();
const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

app.use(cors({ origin: process.env.ALLOWED_ORIGIN || '*' }));
app.use(express.json({ limit: '4mb' }));
app.use(express.static(path.join(__dirname, '..')));

/* ── Send data to Google Apps Script via GET (avoids CORS block) ── */
function sendToSheet(payload) {
  const scriptUrl = process.env.GOOGLE_SCRIPT_URL;
  if (!scriptUrl) return;

  // Build query string — GET requests bypass Apps Script CORS restrictions
  const params = new URLSearchParams({
    name:    payload.name    || '',
    phone:   payload.phone   || '',
    message: payload.message || '',
    type:    payload.type    || 'lead',
  });

  const fullUrl = `${scriptUrl}?${params.toString()}`;
  const url     = new URL(fullUrl);

  const options = {
    hostname: url.hostname,
    path:     url.pathname + '?' + params.toString(),
    method:   'GET',
  };

  const req = https.request(options, res => {
    // Follow redirects manually (Google redirects GET requests)
    if (res.statusCode === 302 || res.statusCode === 301) {
      const location = res.headers.location;
      if (location) {
        const rUrl = new URL(location);
        const rOpts = {
          hostname: rUrl.hostname,
          path:     rUrl.pathname + rUrl.search,
          method:   'GET',
        };
        const rReq = https.request(rOpts, rRes => {
          let d = '';
          rRes.on('data', c => d += c);
          rRes.on('end', () => console.log(`[Sheets] ${payload.type} saved ✅`));
        });
        rReq.on('error', e => console.error('[Sheets redirect]', e.message));
        rReq.end();
        return;
      }
    }
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => console.log(`[Sheets] ${payload.type}:`, data.slice(0,60)));
  });

  req.on('error', err => console.error('[Sheets] Error:', err.message));
  req.end();
}

/* ── Lead capture endpoint (name + phone on Start Chat) ── */
app.post('/api/lead', (req, res) => {
  const { name, phone, message } = req.body;
  if (!name) return res.status(400).json({ error: 'name required' });

  sendToSheet({
    type:    'lead',
    name:    name.trim(),
    phone:   phone?.trim() || 'Not provided',
    message: message?.trim() || '',
  });

  console.log(`[Lead] New: ${name} ${phone}`);
  res.json({ success: true });
});

/* ── Chat endpoint ── */
app.post('/api/chat', async (req, res) => {
  const { messages, systemPrompt, userName, userPhone } = req.body;

  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'messages array required' });
  }

  const safe = messages.filter(m => ['user', 'assistant'].includes(m.role));
  const fullMessages = [
    { role: 'system', content: systemPrompt ?? 'You are a helpful assistant for CeylonByte.' },
    ...safe,
  ];

  try {
    const response = await client.chat.completions.create({
      model:      'llama-3.3-70b-versatile',
      max_tokens: 512,
      messages:   fullMessages,
    });

    const reply = response.choices[0]?.message?.content ?? 'Sorry, something went wrong.';

    // Save every user message to sheet for conversation history
    const lastUserMsg = [...safe].reverse().find(m => m.role === 'user');
    if (lastUserMsg && userName) {
      sendToSheet({
        type:    'message',
        name:    userName,
        phone:   userPhone || '',
        message: lastUserMsg.content,
      });
    }

    res.json({ content: [{ type: 'text', text: reply }] });

  } catch (err) {
    console.error('[/api/chat]', err.message);
    res.status(500).json({ error: 'Failed to contact Groq API.' });
  }
});

/* ── Health check ── */
app.get('/api/health', (_req, res) => {
  res.json({
    status:  'ok',
    service: 'ceylonbyte-chatbot',
    sheets:  !!process.env.GOOGLE_SCRIPT_URL,
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`\n  🟢 CeylonByte running on http://localhost:${PORT}`);
  console.log(`  📡 Groq API key:     ${process.env.GROQ_API_KEY    ? '✓' : '✗ MISSING'}`);
  console.log(`  📊 Google Sheets:    ${process.env.GOOGLE_SCRIPT_URL ? '✓' : '✗ Add GOOGLE_SCRIPT_URL'}\n`);
});