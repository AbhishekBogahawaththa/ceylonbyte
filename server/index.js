const express = require('express');
const cors    = require('cors');
const Groq    = require('groq-sdk');
const path    = require('path');
require('dotenv').config();

const app    = express();
const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

app.use(cors({ origin: process.env.ALLOWED_ORIGIN || '*' }));
app.use(express.json({ limit: '4mb' }));
app.use(express.static(path.join(__dirname, '..')));

app.post('/api/chat', async (req, res) => {
  const { messages, systemPrompt } = req.body;

  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'messages array required' });
  }

  const fullMessages = [
    {
      role: 'system',
      content: systemPrompt ?? 'You are a helpful assistant for CeylonByte.',
    },
    ...messages.filter(m => ['user', 'assistant'].includes(m.role)),
  ];

  try {
    const response = await client.chat.completions.create({
      model:      'llama-3.3-70b-versatile',
      max_tokens: 512,
      messages:   fullMessages,
    });

    const reply = response.choices[0]?.message?.content ?? 'Sorry, I had trouble responding.';
    res.json({ content: [{ type: 'text', text: reply }] });

  } catch (err) {
    console.error('[/api/chat]', err.message);
    res.status(500).json({ error: 'Failed to contact Groq API.' });
  }
});

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', provider: 'groq' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`\n  🟢 CeylonByte server running on http://localhost:${PORT}`);
  console.log(`  📡 Groq API key: ${process.env.GROQ_API_KEY ? '✓ loaded' : '✗ MISSING'}\n`);
});