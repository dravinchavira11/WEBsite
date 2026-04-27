import { useState } from 'react';

const EXAMPLE = {
  ticker: 'NVDA',
  price: '$875.40',
  priceChange: '+3.2%',
  volume: '52M (1.4x avg)',
  technicals:
    'RSI(14): 62 (bullish, not yet overbought)\nMACD: bullish crossover 3 days ago, histogram expanding\n50-day MA: $821 (price well above, acting as support)\n200-day MA: $680 (strong uptrend)\nBollinger Bands: price in upper band, momentum strong\nKey resistance: $900 (round number / prior ATH zone)',
  news:
    'NVDA announced expanded partnerships with 3 major cloud providers for H100/H200 clusters. Analyst upgrades from Goldman (+PT to $1000) and Barclays. No earnings surprise risk near-term (next ER in 6 weeks). Broader AI capex cycle showing no signs of slowdown per latest hyperscaler commentary.',
  context:
    'Fed held rates steady last week. VIX at 14 (low fear). Semis sector ETF (SOXX) up 2.1% WTD. No major macro data until CPI release in 10 days.',
};

const DIRECTION_STYLES = {
  long: {
    badge: 'bg-emerald-100 text-emerald-800 border border-emerald-300',
    label: 'LONG',
    icon: '▲',
  },
  short: {
    badge: 'bg-red-100 text-red-800 border border-red-300',
    label: 'SHORT',
    icon: '▼',
  },
  neutral: {
    badge: 'bg-slate-100 text-slate-700 border border-slate-300',
    label: 'NEUTRAL',
    icon: '◆',
  },
};

function ConvictionMeter({ score }) {
  const pct = (score / 10) * 100;
  const color =
    score >= 8 ? 'bg-emerald-500' : score >= 6 ? 'bg-amber-500' : score >= 4 ? 'bg-orange-400' : 'bg-red-500';
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs text-slate-500 font-mono">
        <span>CONVICTION</span>
        <span className="font-bold text-slate-800">{score}/10</span>
      </div>
      <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
        <div className={`h-full rounded-full transition-all duration-700 ${color}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function ResultCard({ result }) {
  const [copied, setCopied] = useState(false);
  const dir = DIRECTION_STYLES[result.direction] ?? DIRECTION_STYLES.neutral;

  const copyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(result, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden">
      {/* Header */}
      <div className="bg-[#1B2A4A] px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-2xl font-black text-white tracking-tight">{result.ticker}</span>
          <span className={`px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1 ${dir.badge}`}>
            <span>{dir.icon}</span> {dir.label}
          </span>
        </div>
        <button
          onClick={copyJson}
          className="text-xs text-slate-300 hover:text-white border border-slate-500 hover:border-slate-300 px-3 py-1.5 rounded-lg transition-colors font-mono"
        >
          {copied ? '✓ copied' : '{ } copy JSON'}
        </button>
      </div>

      {/* Body */}
      <div className="px-6 py-5 space-y-5">
        <ConvictionMeter score={result.conviction} />

        <div>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">Thesis</p>
          <p className="text-slate-800 leading-relaxed">{result.thesis}</p>
        </div>

        {result.risk_flags?.length > 0 && (
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">Risk Flags</p>
            <ul className="space-y-1.5">
              {result.risk_flags.map((flag, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-red-700">
                  <span className="mt-0.5 shrink-0 text-red-400">⚑</span>
                  <span>{flag}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Raw JSON */}
        <details className="group">
          <summary className="cursor-pointer text-xs text-slate-400 hover:text-slate-600 font-mono select-none">
            raw JSON ›
          </summary>
          <pre className="mt-2 text-xs bg-slate-50 border border-slate-200 rounded-lg p-3 overflow-x-auto text-slate-700 leading-relaxed">
            {JSON.stringify(result, null, 2)}
          </pre>
        </details>
      </div>
    </div>
  );
}

export default function SignalAnalyzer() {
  const [form, setForm] = useState({
    ticker: '',
    price: '',
    priceChange: '',
    volume: '',
    technicals: '',
    news: '',
    context: '',
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const loadExample = () => {
    setForm(EXAMPLE);
    setResult(null);
    setError(null);
  };

  const analyze = async (e) => {
    e.preventDefault();
    if (!form.ticker.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Request failed');
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const inputCls =
    'w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D97706] focus:border-transparent transition';
  const labelCls = 'block text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1';

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero */}
      <div className="bg-[#1B2A4A] text-white px-6 py-14 text-center">
        <p className="text-[#D97706] text-xs font-bold uppercase tracking-widest mb-3">Quantitative Analysis</p>
        <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-3">Trading Signal Analyzer</h1>
        <p className="text-slate-300 max-w-xl mx-auto text-sm leading-relaxed">
          Input market data, technical indicators, and news summaries. Get a structured directional thesis with
          conviction score and risk flags — powered by Claude.
        </p>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-10 grid md:grid-cols-2 gap-8 items-start">
        {/* Form */}
        <form onSubmit={analyze} className="space-y-5">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-slate-800">Market Data Input</h2>
              <button
                type="button"
                onClick={loadExample}
                className="text-xs text-[#D97706] hover:text-amber-700 font-semibold underline underline-offset-2"
              >
                Load NVDA example
              </button>
            </div>

            {/* Row: ticker / price / change / volume */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelCls}>Ticker *</label>
                <input
                  className={inputCls}
                  value={form.ticker}
                  onChange={set('ticker')}
                  placeholder="AAPL"
                  required
                />
              </div>
              <div>
                <label className={labelCls}>Price</label>
                <input className={inputCls} value={form.price} onChange={set('price')} placeholder="$182.50" />
              </div>
              <div>
                <label className={labelCls}>24h Change</label>
                <input
                  className={inputCls}
                  value={form.priceChange}
                  onChange={set('priceChange')}
                  placeholder="+1.4%"
                />
              </div>
              <div>
                <label className={labelCls}>Volume</label>
                <input
                  className={inputCls}
                  value={form.volume}
                  onChange={set('volume')}
                  placeholder="80M (1.2x avg)"
                />
              </div>
            </div>

            <div>
              <label className={labelCls}>Technical Signals</label>
              <textarea
                className={`${inputCls} resize-none`}
                rows={5}
                value={form.technicals}
                onChange={set('technicals')}
                placeholder={`RSI(14): 58\nMACD: bullish crossover\n50-day MA: $175 (support)\nKey resistance: $190`}
              />
            </div>

            <div>
              <label className={labelCls}>News Summary</label>
              <textarea
                className={`${inputCls} resize-none`}
                rows={4}
                value={form.news}
                onChange={set('news')}
                placeholder="Recent analyst upgrades, earnings beats, product launches, sector news..."
              />
            </div>

            <div>
              <label className={labelCls}>Macro / Additional Context</label>
              <textarea
                className={`${inputCls} resize-none`}
                rows={3}
                value={form.context}
                onChange={set('context')}
                placeholder="Fed policy, VIX level, sector rotation, upcoming events..."
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || !form.ticker.trim()}
            className="w-full bg-[#D97706] hover:bg-amber-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3 rounded-xl text-sm tracking-wide transition-colors shadow-md"
          >
            {loading ? 'Analyzing…' : 'Analyze Signal →'}
          </button>
        </form>

        {/* Results panel */}
        <div className="space-y-4">
          {loading && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-10 text-center">
              <div className="inline-block w-8 h-8 border-4 border-[#D97706] border-t-transparent rounded-full animate-spin mb-4" />
              <p className="text-slate-500 text-sm">Running quant analysis via Claude…</p>
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-2xl p-5">
              <p className="text-red-700 font-semibold text-sm mb-1">Analysis failed</p>
              <p className="text-red-600 text-xs font-mono">{error}</p>
            </div>
          )}

          {result && <ResultCard result={result} />}

          {!loading && !result && !error && (
            <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-400">
              <p className="text-4xl mb-3">📊</p>
              <p className="text-sm">
                Fill in the form and click <strong>Analyze Signal</strong> to generate a thesis.
              </p>
              <p className="text-xs mt-2">
                Or{' '}
                <button onClick={loadExample} className="text-[#D97706] underline underline-offset-2 font-medium">
                  load the NVDA example
                </button>{' '}
                to try it instantly.
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
