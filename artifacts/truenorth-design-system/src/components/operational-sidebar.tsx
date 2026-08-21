import type { ComponentType } from 'react';
import { ChevronDown, LayoutDashboard } from 'lucide-react';
import { cn } from '../lib/utils';

export type OperationalNavItem = {
  label: string;
  icon?: ComponentType<{ className?: string }>;
  active?: boolean;
  badge?: string;
};

export function OperationalSidebar({
  items,
  workspace = 'Leaver Peak',
  user = 'Pedro F.',
  className,
}: {
  items: OperationalNavItem[];
  workspace?: string;
  user?: string;
  className?: string;
}) {
  return (
    <aside
      className={cn(
        'flex min-h-[500px] w-60 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground',
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-sidebar-border px-4 py-4">
        <span className="grid size-7 place-items-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground">
          <LayoutDashboard aria-hidden="true" className="size-4" />
        </span>
        <div>
          <p className="text-sm font-semibold text-foreground">{workspace}</p>
          <p className="text-[10px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
            Compliance
          </p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 p-3" aria-label="Navegação operacional">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              type="button"
              className={cn(
                'flex h-9 w-full items-center gap-2.5 rounded-md px-2.5 text-left text-sm transition-colors',
                item.active
                  ? 'bg-sidebar-primary text-sidebar-primary-foreground shadow-sm'
                  : 'hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
              )}
            >
              {Icon ? <Icon aria-hidden="true" className="size-4" /> : null}
              <span className="flex-1">{item.label}</span>
              {item.badge ? (
                <span className="rounded bg-warning-surface px-1.5 py-0.5 text-[10px] font-semibold text-warning">
                  {item.badge}
                </span>
              ) : null}
            </button>
          );
        })}
      </nav>

      <div className="border-t border-sidebar-border p-3">
        <button className="flex w-full items-center gap-2 rounded-md p-2 text-left text-xs hover:bg-sidebar-accent">
          <span className="grid size-6 place-items-center rounded-full bg-muted text-[10px] font-semibold text-foreground">
            {user.slice(0, 1)}
          </span>
          <span className="flex-1 truncate">{user}</span>
          <ChevronDown aria-hidden="true" className="size-3.5" />
        </button>
      </div>
    </aside>
  );
}