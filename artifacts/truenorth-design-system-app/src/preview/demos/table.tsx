import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '../../components/ui/table';

export function TableDemo() {
  return (
    <div className="max-w-2xl rounded-xl border bg-card p-4">
      <Table>
        <TableCaption>Operações recentes e seu estado de compliance.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Operação</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Valor CIF</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell className="font-medium">IMP-02489</TableCell>
            <TableCell>Aprovado</TableCell>
            <TableCell className="text-right font-mono font-medium">R$ 1.284.900</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">IMP-02488</TableCell>
            <TableCell>Revisão pendente</TableCell>
            <TableCell className="text-right font-mono font-medium">R$ 842.670</TableCell>
          </TableRow>
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={2}>Exposição consolidada</TableCell>
            <TableCell className="text-right font-mono">R$ 2.127.570</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  );
}
