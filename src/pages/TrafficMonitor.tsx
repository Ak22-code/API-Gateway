import { useState, useEffect } from 'react';
import { Radio, TrendingUp, ShieldX } from 'lucide-react';
import StatCard from '@/components/StatCard';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface DataPoint {
  time: string;
  rps: number;
  blocked: number;
}

export default function TrafficMonitor() {
  const [data, setData] = useState<DataPoint[]>(() =>
    Array.from({ length: 30 }, (_, i) => ({
      time: `${i}s`,
      rps: Math.floor(Math.random() * 100 + 50),
      blocked: Math.floor(Math.random() * 20 + 2),
    }))
  );
  const [rps, setRps] = useState(0);
  const [blocked, setBlocked] = useState(0);
  const [peak, setPeak] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const newRps = Math.floor(Math.random() * 120 + 40);
      const newBlocked = Math.floor(Math.random() * 25 + 2);
      setRps(newRps);
      setBlocked(newBlocked);
      setPeak((p) => Math.max(p, newRps));

      setData((prev) => {
        const next = [...prev.slice(1), { time: `${Date.now() % 100000}`, rps: newRps, blocked: newBlocked }];
        return next;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <h1 className="text-2xl font-bold text-foreground">Traffic Monitor</h1>
        <span className="inline-flex items-center gap-1 rounded-full bg-success/15 px-2 py-0.5 text-xs font-medium text-success">
          <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse-glow" /> Live
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard icon={Radio} title="Requests/sec" value={rps} variant="primary" />
        <StatCard icon={ShieldX} title="Blocked/sec" value={blocked} variant="destructive" />
        <StatCard icon={TrendingUp} title="Peak Traffic" value={peak} variant="warning" />
      </div>

      <div className="rounded-xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
        <h2 className="mb-4 text-sm font-semibold text-card-foreground">Live Traffic</h2>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="time" tick={false} stroke="hsl(var(--muted-foreground))" />
              <YAxis tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
              <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px', fontSize: 12 }} />
              <Line type="monotone" dataKey="rps" stroke="hsl(195, 100%, 50%)" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="blocked" stroke="hsl(0, 72%, 55%)" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
