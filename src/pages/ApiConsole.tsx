import { useState } from 'react';
import { Send, Copy, Check } from 'lucide-react';

const methods = ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'];

const demoResponse = {
  status: 200,
  data: {
    city: 'San Francisco',
    temperature: '18°C',
    condition: 'Partly Cloudy',
    humidity: '65%',
    wind: '12 km/h',
  },
};

export default function ApiConsole() {
  const [endpoint, setEndpoint] = useState('/api/weather?city=sf');
  const [method, setMethod] = useState('GET');
  const [body, setBody] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSend = () => {
    setLoading(true);
    setTimeout(() => {
      setResponse(JSON.stringify(demoResponse, null, 2));
      setLoading(false);
    }, 500);
  };

  const handleCopy = () => {
    if (response) {
      navigator.clipboard.writeText(response);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">API Console</h1>
        <p className="text-sm text-muted-foreground">Test API endpoints interactively</p>
      </div>

      <div className="rounded-xl border border-border bg-card p-5 shadow-[var(--shadow-card)] space-y-4">
        <div className="flex gap-3">
          <select value={method} onChange={(e) => setMethod(e.target.value)}
            className="rounded-lg border border-input bg-background px-3 py-2 text-sm font-mono font-semibold text-foreground focus:outline-none focus:ring-2 focus:ring-ring">
            {methods.map((m) => <option key={m}>{m}</option>)}
          </select>
          <input value={endpoint} onChange={(e) => setEndpoint(e.target.value)}
            className="flex-1 rounded-lg border border-input bg-background px-3 py-2 text-sm font-mono text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            placeholder="/api/endpoint" />
          <button onClick={handleSend} disabled={loading}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity disabled:opacity-50">
            <Send className="h-4 w-4" /> {loading ? 'Sending…' : 'Send'}
          </button>
        </div>

        {(method === 'POST' || method === 'PUT' || method === 'PATCH') && (
          <div>
            <label className="mb-1.5 block text-xs font-medium text-card-foreground">Request Body (JSON)</label>
            <textarea value={body} onChange={(e) => setBody(e.target.value)} rows={4}
              className="w-full rounded-lg border border-input bg-background p-3 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              placeholder='{"key": "value"}' />
          </div>
        )}
      </div>

      {response && (
        <div className="rounded-xl border border-border bg-card shadow-[var(--shadow-card)]">
          <div className="flex items-center justify-between border-b border-border px-5 py-3">
            <span className="text-xs font-semibold text-card-foreground">Response</span>
            <button onClick={handleCopy} className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-muted-foreground hover:bg-muted hover:text-foreground transition-colors">
              {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />} {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <pre className="overflow-x-auto p-5 font-mono text-xs text-foreground leading-relaxed">{response}</pre>
        </div>
      )}
    </div>
  );
}
