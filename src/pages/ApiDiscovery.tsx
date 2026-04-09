import { useState } from 'react';
import { Search, ExternalLink, Cloud, Map, CreditCard, Database, Globe, Lock } from 'lucide-react';
import { type LucideIcon } from 'lucide-react';

interface ApiResult {
  name: string;
  description: string;
  category: string;
  icon: LucideIcon;
}

const allApis: ApiResult[] = [
  { name: 'Weather API', description: 'Real-time weather data, forecasts, and historical climate information.', category: 'Data', icon: Cloud },
  { name: 'Maps API', description: 'Geocoding, routing, and interactive map services.', category: 'Location', icon: Map },
  { name: 'Payment API', description: 'Process payments, subscriptions, and refunds securely.', category: 'Finance', icon: CreditCard },
  { name: 'Database API', description: 'CRUD operations with real-time sync and offline support.', category: 'Storage', icon: Database },
  { name: 'Auth API', description: 'User authentication, OAuth, and session management.', category: 'Security', icon: Lock },
  { name: 'Translation API', description: 'Multi-language text translation and language detection.', category: 'AI', icon: Globe },
];

export default function ApiDiscovery() {
  const [query, setQuery] = useState('');
  const results = query.trim()
    ? allApis.filter((a) =>
        `${a.name} ${a.description} ${a.category}`.toLowerCase().includes(query.toLowerCase())
      )
    : allApis;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">API Discovery</h1>
        <p className="text-sm text-muted-foreground">Search APIs by intent or keyword</p>
      </div>

      <div className="relative max-w-lg">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search APIs… e.g. weather data"
          className="w-full rounded-lg border border-input bg-background py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((api) => (
          <div key={api.name} className="group rounded-xl border border-border bg-card p-5 shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-card-hover)]">
            <div className="mb-3 inline-flex rounded-lg bg-primary/10 p-2 text-primary">
              <api.icon className="h-5 w-5" />
            </div>
            <h3 className="mb-1 font-semibold text-card-foreground">{api.name}</h3>
            <p className="mb-3 text-xs text-muted-foreground">{api.description}</p>
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">{api.category}</span>
              <button className="inline-flex items-center gap-1 rounded-md bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/20 transition-colors">
                Test API <ExternalLink className="h-3 w-3" />
              </button>
            </div>
          </div>
        ))}
        {results.length === 0 && (
          <p className="col-span-full text-center text-sm text-muted-foreground py-12">No APIs found matching "{query}"</p>
        )}
      </div>
    </div>
  );
}
