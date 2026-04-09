import { Activity, ShieldCheck, ShieldX, Cpu } from 'lucide-react';
import StatCard from '@/components/StatCard';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const chartData = Array.from({ length: 24 }, (_, i) => ({
  time: `${i}:00`,
  allowed: Math.floor(Math.random() * 400 + 200),
  blocked: Math.floor(Math.random() * 80 + 10),
}));

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-sm text-muted-foreground">API gateway overview and metrics</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Activity} title="Total Requests" value="12,847" trend="+12% from last hour" variant="primary" />
        <StatCard icon={ShieldCheck} title="Allowed" value="11,203" trend="87.2% pass rate" variant="success" />
        <StatCard icon={ShieldX} title="Blocked" value="1,644" trend="12.8% block rate" variant="destructive" />
        <StatCard icon={Cpu} title="Active Algorithm" value="Token Bucket" trend="Refill: 10/sec" variant="warning" />
      </div>

      <div className="rounded-xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
        <h2 className="mb-4 text-sm font-semibold text-card-foreground">Request Analytics (24h)</h2>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="allowedGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(195, 100%, 50%)" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="hsl(195, 100%, 50%)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="blockedGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(0, 72%, 55%)" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="hsl(0, 72%, 55%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="time" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
              <YAxis tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                  fontSize: 12,
                }}
              />
              <Area type="monotone" dataKey="allowed" stroke="hsl(195, 100%, 50%)" fill="url(#allowedGrad)" strokeWidth={2} />
              <Area type="monotone" dataKey="blocked" stroke="hsl(0, 72%, 55%)" fill="url(#blockedGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
