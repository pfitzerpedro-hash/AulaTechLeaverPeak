import { CheckCircle2, AlertTriangle, CircleX } from 'lucide-react';
import { cn } from '../lib/utils';

export type ComplianceStatus = 'approved' | 'review' | 'risk';

const statusConfig: Record<
  ComplianceStatus,
  { label: string; icon: typeof CheckCircle2; className: string }
> = {
  approved: {
    label: 'Aprovado',
    icon: CheckCircle2,
    className: 'border-success/20 bg-success-surface text-success',
  },
  review: {
    label: 'Revisão pendente',
    icon: AlertTriangle,
    className: 'border-warning/20 bg-warning-surface text-warning',
  },
  risk: {
    label: 'Risco de multa',
    icon: CircleX,
    className: 'border-risk/20 bg-risk-surface text-risk',
  },
};

export function ComplianceStatus({
  status,
  label,
  className,
}: {
  status: ComplianceStatus;
  label?: string;
  className?: string;
}) {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border px-2 py-1 text-xs font-semibold',
        config.className,
        className,
      )}
    >
      <Icon aria-hidden="true" className="size-3.5" />
      {label ?? config.label}
    </span>
  );
}