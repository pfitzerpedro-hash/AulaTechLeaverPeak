import {
  BarChart3,
  ClipboardCheck,
  FileText,
  LayoutDashboard,
  Settings,
} from 'lucide-react';
import { ComplianceStatus } from '../../components/compliance-status';
import { KpiCard } from '../../components/kpi-card';
import { OperationalSidebar } from '../../components/operational-sidebar';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../components/ui/table';
import { Button } from '../../components/ui/button';

const navItems = [
  { label: 'Visão geral', icon: LayoutDashboard, active: true },
  { label: 'Operações', icon: ClipboardCheck, badge: '4' },
  { label: 'Documentos', icon: FileText },
  { label: 'Relatórios', icon: BarChart3 },
  { label: 'Configurações', icon: Settings },
];

export function LeaverPeakDashboardDemo() {
  return (
    <div className="overflow-hidden rounded-lg border bg-background shadow-[0_12px_36px_rgb(19_42_74_/_0.12)]">
      <div className="flex min-h-[580px]">
        <OperationalSidebar items={navItems} workspace="Leaver Peak" />
        <div className="min-w-0 flex-1 bg-background">
          <header className="flex items-center justify-between border-b bg-card px-6 py-4">
            <div>
              <p className="text-sm font-semibold text-foreground">Overview dashboard</p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Acompanhe operações, documentos e exposição de risco.
              </p>
            </div>
            <Button size="sm">Nova operação</Button>
          </header>

          <div className="space-y-6 p-6">
            <section className="grid gap-3 md:grid-cols-3">
              <KpiCard
                label="Multas evitadas"
                value="R$ 14,2M"
                delta="+18,6%"
                trend="up"
                detail="vs. período anterior"
                emphasis
              />
              <KpiCard
                label="DUIMPs em análise"
                value="128"
                delta="4 pendentes"
                trend="neutral"
                detail="no período"
              />
              <KpiCard
                label="Índice de compliance"
                value="94,8%"
                delta="+2,4 p.p."
                trend="up"
                detail="últimos 30 dias"
              />
            </section>

            <section className="overflow-hidden rounded-lg border bg-card">
              <div className="flex items-center justify-between border-b px-5 py-4">
                <div>
                  <h3 className="text-sm font-semibold">Operações recentes</h3>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Ação e risco sempre visíveis na mesma linha.
                  </p>
                </div>
                <Button size="sm" variant="outline">Ver todas</Button>
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Operação</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Importador</TableHead>
                    <TableHead className="text-right">Valor CIF</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">IMP-02489</TableCell>
                    <TableCell><ComplianceStatus status="approved" /></TableCell>
                    <TableCell>Alvorada Importação</TableCell>
                    <TableCell className="text-right font-mono font-medium">R$ 1.284.900</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">IMP-02488</TableCell>
                    <TableCell><ComplianceStatus status="review" /></TableCell>
                    <TableCell>NovaRota Comércio</TableCell>
                    <TableCell className="text-right font-mono font-medium">R$ 842.670</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">IMP-02482</TableCell>
                    <TableCell><ComplianceStatus status="risk" /></TableCell>
                    <TableCell>Pacific Trade</TableCell>
                    <TableCell className="text-right font-mono font-medium">R$ 2.190.400</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}