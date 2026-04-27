import express from 'express';
import cors from 'cors';
import Anthropic from '@anthropic-ai/sdk';
import 'dotenv/config';

const app = express();
app.use(cors());
app.use(express.json());

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM_PROMPT = `You are an expert quantitative analyst. You receive structured market data, technical signals, and news summaries. Your job is to:
1. Identify the strongest directional thesis for each asset
2. Assign a conviction score (1-10) and direction (long/short/neutral)
3. Explain your reasoning in 2-3 sentences
4. Flag any macro risks that override the technical signal

Output ONLY valid JSON — no markdown fences, no explanation — matching this exact schema:
{"ticker": string, "direction": "long" | "short" | "neutral", "conviction": number, "thesis": string, "risk_flags": string[]}`;

app.post('/api/analyze', async (req, res) => {
  const { ticker, price, priceChange, volume, technicals, news, context } = req.body;

  if (!ticker || typeof ticker !== 'string') {
    return res.status(400).json({ error: 'ticker is required' });
  }

  const userMessage = `Analyze the following asset and return your signal as JSON.

Ticker: ${ticker.toUpperCase()}
Current Price: ${price || 'N/A'}
Price Change (24h): ${priceChange || 'N/A'}
Volume: ${volume || 'N/A'}

Technical Signals:
${technicals?.trim() || 'No technical data provided'}

News Summary:
${news?.trim() || 'No news provided'}

Additional Context:
${context?.trim() || 'None'}`;

  try {
    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: [{ role: 'user', content: userMessage }],
    });

    const raw = message.content[0].text.trim();
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return res.status(500).json({ error: 'Model returned non-JSON output', raw });
    }

    const result = JSON.parse(jsonMatch[0]);

    // Validate required fields
    const required = ['ticker', 'direction', 'conviction', 'thesis', 'risk_flags'];
    for (const field of required) {
      if (result[field] === undefined) {
        return res.status(500).json({ error: `Missing field in model output: ${field}`, raw });
      }
    }

    res.json(result);
  } catch (err) {
    if (err instanceof SyntaxError) {
      return res.status(500).json({ error: 'Failed to parse model JSON', details: err.message });
    }
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Signal analyzer API on http://localhost:${PORT}`));
