import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Switch } from '../components/ui/switch';

const CORE_SWATCHES = [
  { name: 'Navy · Primary', className: 'bg-primary' },
  { name: 'Gold · Value highlight', className: 'bg-accent' },
  { name: 'Slate · Operational neutral', className: 'bg-secondary' },
] as const;

const SUPPORTING_SWATCHES = [
  { name: 'Background', className: 'border bg-background' },
  { name: 'Foreground', className: 'bg-foreground' },
  { name: 'Muted', className: 'bg-muted' },
  { name: 'Approved / Success', className: 'bg-success' },
  { name: 'Review pending', className: 'bg-warning' },
  { name: 'Fine risk', className: 'bg-risk' },
  { name: 'Risk / Destructive', className: 'bg-destructive' },
  { name: 'Border', className: 'bg-border' },
] as const;

const TYPE_SCALE = [
  { label: 'Display · 36/40', className: 'text-4xl font-bold tracking-tight' },
  { label: 'Page title · 24/32', className: 'text-2xl font-semibold tracking-tight' },
  { label: 'Section title · 16/24', className: 'text-base font-semibold' },
  { label: 'Body · 14/20', className: 'text-sm' },
  { label: 'Label · 11/16', className: 'text-[11px] font-semibold uppercase tracking-[0.08em]' },
  { label: 'Data · 13/20', className: 'font-mono text-[13px] tabular-nums' },
] as const;

const SPACING_SCALE = [
  { label: '4 · tight', className: 'w-4' },
  { label: '8 · inline', className: 'w-8' },
  { label: '12 · compact', className: 'w-12' },
  { label: '16 · card inset', className: 'w-16' },
  { label: '24 · section', className: 'w-24' },
] as const;

function Swatch({
  name,
  className,
}: {
  name: string;
  className: string;
}) {
  return (
    <div className="space-y-2">
      <div className={`h-16 rounded-lg ${className}`} />
      <p className="text-sm font-medium">{name}</p>
    </div>
  );
}

export function OverviewPage() {
  return (
    <div className="space-y-4">
      <section className="rounded-xl border bg-card p-5 text-card-foreground">
        <h2 className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Core palette
        </h2>
        <div className="mt-4 grid grid-cols-3 gap-3">
          {CORE_SWATCHES.map((swatch) => (
            <Swatch key={swatch.name} {...swatch} />
          ))}
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-xl border bg-card p-5 text-card-foreground">
          <h2 className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Typography
          </h2>
          <div className="mt-4 space-y-3">
            {TYPE_SCALE.map((entry) => (
              <p key={entry.label} className={entry.className}>
                {entry.label}
              </p>
            ))}
          </div>
        </section>

        <section className="rounded-xl border bg-card p-5 text-card-foreground">
          <h2 className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            In use
          </h2>
          <Card className="mt-4">
            <CardHeader>
              <CardTitle>Create workspace</CardTitle>
              <CardDescription>
                Components composed from the tokens above.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="overview-name">Workspace name</Label>
                <Input id="overview-name" placeholder="Enter a name" />
              </div>
              <div className="flex items-center gap-2">
                <Switch defaultChecked id="overview-notify" />
                <Label htmlFor="overview-notify">Email notifications</Label>
                <Badge className="ml-auto">New</Badge>
              </div>
            </CardContent>
            <CardFooter className="gap-2">
              <Button>Save</Button>
              <Button variant="outline">Cancel</Button>
            </CardFooter>
          </Card>
        </section>
      </div>

      <section className="space-y-4 rounded-xl border bg-card p-5 text-card-foreground">
        <h2 className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Components
        </h2>
        <div className="flex flex-wrap items-center gap-3">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Badge>Badge</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
        </div>
      </section>
    </div>
  );
}

export function ColorsPage() {
  return (
    <div className="space-y-8 rounded-xl border bg-card p-6 text-card-foreground">
      <section className="space-y-4">
        <div>
          <h2 className="font-semibold">Brand colors</h2>
          <p className="text-sm text-muted-foreground">
            The core roles used for emphasis, supporting actions, and accents.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {CORE_SWATCHES.map((swatch) => (
            <Swatch key={swatch.name} {...swatch} />
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="font-semibold">Semantic and surface colors</h2>
          <p className="text-sm text-muted-foreground">
            Roles for text, backgrounds, borders, muted content, and danger.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
          {SUPPORTING_SWATCHES.map((swatch) => (
            <Swatch key={swatch.name} {...swatch} />
          ))}
        </div>
      </section>
    </div>
  );
}

export function FontsPage() {
  return (
    <div className="space-y-8 rounded-xl border bg-card p-6 text-card-foreground">
      <section>
        <h2 className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Font family
        </h2>
        <p className="mt-4 text-4xl font-bold">The quick brown fox</p>
        <p className="mt-2 text-sm text-muted-foreground">
          The token font family is applied across this entire preview.
        </p>
      </section>

      <section className="space-y-4 border-t pt-6">
        <h2 className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Type scale
        </h2>
        {TYPE_SCALE.map((entry) => (
          <div key={entry.label} className="grid gap-2 sm:grid-cols-[88px_1fr]">
            <span className="pt-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              {entry.label}
            </span>
            <p className={entry.className}>Build products people understand.</p>
          </div>
        ))}
      </section>
    </div>
  );
}

export function LayoutPage() {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-xl border bg-card p-6 text-card-foreground">
          <h2 className="font-semibold">Spacing</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            A 4px rhythm keeps dense operations readable without growing the screen.
          </p>
          <div className="mt-6 space-y-4">
            {SPACING_SCALE.map((space) => (
              <div key={space.label} className="flex items-center gap-4">
                <span className="w-28 text-xs text-muted-foreground">
                  {space.label}
                </span>
                <div className={`h-3 rounded-full bg-primary ${space.className}`} />
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border bg-card p-6 text-card-foreground">
          <h2 className="font-semibold">Radius</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Controlled corners keep the product precise rather than decorative.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-4">
            {[
              { label: 'Small · 2px', className: 'rounded-sm' },
              { label: 'Medium · 4px', className: 'rounded-md' },
              { label: 'Large · 6px', className: 'rounded-lg' },
              { label: 'Extra large · 10px', className: 'rounded-xl' },
            ].map((radius) => (
              <div
                key={radius.label}
                className={`flex h-24 items-end border bg-muted p-3 ${radius.className}`}
              >
                <span className="text-xs font-medium">{radius.label}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="rounded-xl border bg-card p-6 text-card-foreground">
        <h2 className="font-semibold">Application grid and density</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Use a 12-column canvas on desktop, 24px gutters, and a 16px gap between
          related cards. Scale to a single column before compressing business data.
        </p>
        <div className="mt-6 grid grid-cols-12 gap-2">
          {Array.from({ length: 12 }).map((_, index) => (
            <div
              key={index}
              className="h-10 rounded-sm bg-primary/10"
              aria-label={`Grid column ${index + 1}`}
            />
          ))}
        </div>
        <div className="mt-6 grid gap-3 text-sm sm:grid-cols-3">
          <div className="rounded-md bg-muted p-4">
            <p className="font-semibold">Cards</p>
            <p className="mt-1 text-muted-foreground">16–20px inset · 12–16px gap</p>
          </div>
          <div className="rounded-md bg-muted p-4">
            <p className="font-semibold">Tables</p>
            <p className="mt-1 text-muted-foreground">44px rows · 12px cells · tabular numerals</p>
          </div>
          <div className="rounded-md bg-muted p-4">
            <p className="font-semibold">Forms</p>
            <p className="mt-1 text-muted-foreground">8px label gap · 16px field group gap</p>
          </div>
        </div>
      </section>
    </div>
  );
}
