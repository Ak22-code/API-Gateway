import { useState } from 'react';
import { Search, RefreshCw } from 'lucide-react';

const sampleLogs = [
  { ip: '192.168.1.42', endpoint: '/api/weather', method: 'GET', timestamp: '2026-03-13 10:24:01', status: 'Allowed' },
  { ip: '10.0.0.15', endpoint: '/api/payment', method: 'POST', timestamp: '2026-03-13 10:23:58', status: 'Blocked' },
  { ip: '172.16.0.3', endpoint: '/api/maps', method: 'GET', timestamp: '2026-03-13 10:23:55', status: 'Allowed' },
  { ip: '192.168.1.42', endpoint: '/api/auth', method: 'POST', timestamp: '2026-03-13 10:23:50', status: 'Allowed' },
  { ip: '10.0.0.88', endpoint: '/api/weather', method: 'GET', timestamp: '2026-03-13 10:23:45', status: 'Blocked' },
  { ip: '172.16.0.7', endpoint: '/api/translate', method: 'POST', timestamp: '2026-03-13 10:23:40', status: 'Allowed' },
  { ip: '10.0.0.15', endpoint: '/api/payment', method: 'POST', timestamp: '2026-03-13 10:23:35', status: 'Blocked' },
  { ip: '192.168.1.99', endpoint: '/api/db', method: 'GET', timestamp: '2026-03-13 10:23:30', status: 'Allowed' },
];

export default function RequestLogs() {
  const [search, setSearch] = useState('');
  const filtered = search.trim()
    ? sampleLogs.filter((l) => Object.values(l).some((v) => v.toLowerCase().includes(search.toLowerCase())))
    : sampleLogs;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Request Logs</h1>
        <p className="text-sm text-muted-foreground">View and search API request history</p>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search logs…"
            className="w-full rounded-lg border border-input bg-background py-2 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
        </div>
        <button className="rounded-lg border border-border bg-card p-2 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors">
          <RefreshCw className="h-4 w-4" />
        </button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border shadow-[var(--shadow-card)]">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">IP Address</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Endpoint</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Method</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Timestamp</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((log, i) => (
              <tr key={i} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-mono text-xs text-foreground">{log.ip}</td>
                <td className="px-4 py-3 font-mono text-xs text-foreground">{log.endpoint}</td>
                <td className="px-4 py-3">
                  <span className="rounded-md bg-muted px-2 py-0.5 text-xs font-semibold text-muted-foreground">{log.method}</span>
                </td>
                <td className="px-4 py-3 text-xs text-muted-foreground">{log.timestamp}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    log.status === 'Allowed' ? 'bg-success/15 text-success' : 'bg-destructive/15 text-destructive'
                  }`}>
                    {log.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
