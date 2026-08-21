import { ArrowDownRight, ArrowUpRight, Minus } from 'lucide-react';
import { cn } from '../lib/utils';

type Trend = 'up' | 'down' | 'neutral';

export function KpiCard({
  label,
  value,
  delta,
  trend = 'neutral',
  detail,
  emphasis = false,
  className,
}: {
  label: string;
  value: string;
  delta?: string;
  trend?: Trend;
  detail?: string;
  emphasis?: boolean;
  className?: string;
}) {
  const TrendIcon = trend === 'up' ? ArrowUpRight : trend === 'down' ? ArrowDownRight : Minus;
  const trendClass =
    trend === 'up' ? 'text-success' : trend === 'down' ? 'text-risk' : 'text-muted-foreground';

  return (
    <section
      className={cn(
        'relative overflow-hidden rounded-lg border bg-card p-4 shadow-[0_1px_2px_rgb(19_42_74_/_0.05)]',
        emphasis && 'border-accent/60',
        className,
      )}
    >
      {emphasis ? <div className="absolute inset-x-0 top-0 h-0.5 bg-accent" /> : null}
      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
        {label}
      </p>
      <p className="mt-2 font-mono text-[26px] font-semibold tracking-[-0.04em] text-foreground">
        {value}
      </p>
      <div className="mt-2 flex items-center gap-2 text-xs">
        {delta ? (
          <span className={cn('inline-flex items-center gap-0.5 font-semibold', trendClass)}>
            <TrendIcon aria-hidden="true" className="size-3.5" />
            {delta}
          </span>
        ) : null}
        {detail ? <span className="text-muted-foreground">{detail}</span> : null}
      </div>
    </section>
  );
}