import { Button } from '../../components/ui/button';
import { KpiCard } from '../../components/kpi-card';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../../components/ui/card';

export function CardDemo() {
  return (
    <div className="space-y-5">
      <Card className="max-w-md">
        <CardHeader>
          <CardTitle>Relatório semanal</CardTitle>
          <CardDescription>Atividade consolidada do workspace.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-md bg-muted p-4">
              <p className="font-mono text-2xl font-semibold">24</p>
              <p className="text-sm text-muted-foreground">Operações</p>
            </div>
            <div className="rounded-md bg-muted p-4">
              <p className="font-mono text-2xl font-semibold">89%</p>
              <p className="text-sm text-muted-foreground">Conformes</p>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button variant="outline">Ver relatório</Button>
        </CardFooter>
      </Card>
      <div className="grid max-w-2xl gap-3 sm:grid-cols-3">
        <KpiCard label="Multas evitadas" value="R$ 14,2M" delta="+18,6%" trend="up" emphasis />
        <KpiCard label="Pendências" value="128" delta="4 críticas" trend="neutral" />
        <KpiCard label="Risco exposto" value="R$ 1,1M" delta="-8,2%" trend="down" />
      </div>
    </div>
  );
}
