import { Server, Database, Clock, ArrowUpCircle, CheckCircle2, AlertCircle } from 'lucide-react';

const healthItems = [
  { label: 'Server Status', value: 'Healthy', icon: Server, ok: true },
  { label: 'Redis Status', value: 'Connected', icon: Database, ok: true },
  { label: 'API Latency', value: '12ms', icon: Clock, ok: true },
  { label: 'Uptime', value: '99.98%', icon: ArrowUpCircle, ok: true },
];

export default function SystemHealth() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">System Health</h1>
        <p className="text-sm text-muted-foreground">Infrastructure status overview</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {healthItems.map((item) => (
          <div key={item.label} className="rounded-xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
            <div className="flex items-start gap-4">
              <div className={`rounded-lg p-2.5 ${item.ok ? 'bg-success/15 text-success' : 'bg-destructive/15 text-destructive'}`}>
                <item.icon className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{item.label}</p>
                <div className="mt-1 flex items-center gap-2">
                  <span className="text-lg font-bold text-card-foreground">{item.value}</span>
                  {item.ok ? (
                    <CheckCircle2 className="h-4 w-4 text-success" />
                  ) : (
                    <AlertCircle className="h-4 w-4 text-destructive" />
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
