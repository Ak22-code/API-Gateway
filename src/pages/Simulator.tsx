import { useState } from 'react';
import { Zap, RotateCcw, CheckCircle2, XCircle } from 'lucide-react';

export default function Simulator() {
  const [sent, setSent] = useState(0);
  const [allowed, setAllowed] = useState(0);
  const [blocked, setBlocked] = useState(0);
  const [log, setLog] = useState<{ id: number; ok: boolean }[]>([]);

  const sendRequests = (count: number) => {
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const ok = Math.random() > (sent + i > 40 ? 0.4 : 0.15);
        setSent((s) => s + 1);
        if (ok) setAllowed((a) => a + 1);
        else setBlocked((b) => b + 1);
        setLog((l) => [{ id: Date.now() + i, ok }, ...l].slice(0, 50));
      }, i * 80);
    }
  };

  const reset = () => {
    setSent(0);
    setAllowed(0);
    setBlocked(0);
    setLog([]);
  };

  const pct = sent > 0 ? Math.round((allowed / sent) * 100) : 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Rate Limiter Simulator</h1>
        <p className="text-sm text-muted-foreground">Simulate API requests to test rate limiting behavior</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="stat-card text-center">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Sent</p>
          <p className="mt-2 text-3xl font-bold text-foreground">{sent}</p>
        </div>
        <div className="stat-card text-center">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Allowed</p>
          <p className="mt-2 text-3xl font-bold text-success">{allowed}</p>
        </div>
        <div className="stat-card text-center">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Blocked</p>
          <p className="mt-2 text-3xl font-bold text-destructive">{blocked}</p>
        </div>
      </div>

      {/* Progress */}
      <div className="rounded-xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-muted-foreground">Pass Rate</span>
          <span className="text-xs font-bold text-card-foreground">{pct}%</span>
        </div>
        <div className="h-2 rounded-full bg-muted overflow-hidden">
          <div className="h-full rounded-full bg-primary transition-all duration-300" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button onClick={() => sendRequests(1)} className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity">
          <Zap className="h-4 w-4" /> Send Request
        </button>
        <button onClick={() => sendRequests(10)} className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-semibold text-card-foreground hover:bg-muted transition-colors">
          <Zap className="h-4 w-4" /> Send 10 Requests
        </button>
        <button onClick={reset} className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-semibold text-card-foreground hover:bg-muted transition-colors">
          <RotateCcw className="h-4 w-4" /> Reset
        </button>
      </div>

      {/* Log */}
      {log.length > 0 && (
        <div className="rounded-xl border border-border bg-card shadow-[var(--shadow-card)] max-h-60 overflow-y-auto scrollbar-thin">
          <div className="divide-y divide-border">
            {log.map((entry) => (
              <div key={entry.id} className="flex items-center gap-3 px-4 py-2">
                {entry.ok ? (
                  <CheckCircle2 className="h-4 w-4 text-success shrink-0" />
                ) : (
                  <XCircle className="h-4 w-4 text-destructive shrink-0" />
                )}
                <span className="text-xs font-mono text-muted-foreground">
                  Request #{entry.id.toString().slice(-6)} — {entry.ok ? 'Allowed' : 'Blocked'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
