import { Shield, Check } from 'lucide-react';

const algorithms = [
  {
    name: 'Fixed Window',
    active: false,
    params: { 'Window Size': '60s', 'Max Requests': '100' },
    desc: 'Counts requests in fixed time windows.',
  },
  {
    name: 'Sliding Window',
    active: false,
    params: { 'Window Size': '60s', 'Max Requests': '100' },
    desc: 'Weighted count across overlapping windows.',
  },
  {
    name: 'Token Bucket',
    active: true,
    params: { 'Max Tokens': '50', 'Refill Rate': '10/sec' },
    desc: 'Tokens are consumed per request and refilled at a steady rate.',
  },
  {
    name: 'Lua Atomic Limiter',
    active: false,
    params: { 'Window Size': '60s', 'Max Requests': '200' },
    desc: 'Atomic rate limiting using Redis Lua scripts.',
  },
];

export default function RateLimiter() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Rate Limiter</h1>
        <p className="text-sm text-muted-foreground">Configured rate limiting algorithms</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {algorithms.map((algo) => (
          <div
            key={algo.name}
            className={`rounded-xl border p-5 shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-card-hover)] ${
              algo.active ? 'border-primary bg-primary/5 glow-border' : 'border-border bg-card'
            }`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <Shield className={`h-5 w-5 ${algo.active ? 'text-primary' : 'text-muted-foreground'}`} />
                <h3 className="font-semibold text-card-foreground">{algo.name}</h3>
              </div>
              {algo.active && (
                <span className="inline-flex items-center gap-1 rounded-full bg-success/15 px-2.5 py-0.5 text-xs font-medium text-success">
                  <Check className="h-3 w-3" /> Active
                </span>
              )}
            </div>
            <p className="mb-4 text-xs text-muted-foreground">{algo.desc}</p>
            <div className="space-y-2">
              {Object.entries(algo.params).map(([k, v]) => (
                <div key={k} className="flex items-center justify-between rounded-lg bg-muted/50 px-3 py-2">
                  <span className="text-xs text-muted-foreground">{k}</span>
                  <span className="font-mono text-xs font-medium text-card-foreground">{v}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
