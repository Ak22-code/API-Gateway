import { type LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  variant?: 'primary' | 'success' | 'destructive' | 'warning';
}

const variantStyles = {
  primary: 'from-primary/10 to-primary/5 text-primary',
  success: 'from-success/10 to-success/5 text-success',
  destructive: 'from-destructive/10 to-destructive/5 text-destructive',
  warning: 'from-warning/10 to-warning/5 text-warning',
};

const iconBg = {
  primary: 'bg-primary/15 text-primary',
  success: 'bg-success/15 text-success',
  destructive: 'bg-destructive/15 text-destructive',
  warning: 'bg-warning/15 text-warning',
};

export default function StatCard({ title, value, icon: Icon, trend, variant = 'primary' }: StatCardProps) {
  return (
    <div className={`stat-card bg-gradient-to-br ${variantStyles[variant]}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{title}</p>
          <p className="mt-2 text-2xl font-bold text-card-foreground">{value}</p>
          {trend && <p className="mt-1 text-xs text-muted-foreground">{trend}</p>}
        </div>
        <div className={`rounded-lg p-2.5 ${iconBg[variant]}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}
