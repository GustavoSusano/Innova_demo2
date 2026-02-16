"use client"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export interface Voucher {
  id: string
  fechaDeposito: string
  banco: string
  nroOperacion: string
  monto: number
  moneda: string
  estado: string
}

interface TablaVouchersProps {
  vouchers: Voucher[]
  selectedId: string | null
  onSelect: (id: string) => void
  isLoading: boolean
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr + "T00:00:00")
  return d.toLocaleDateString("es-PE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  })
}

function formatMonto(monto: number, moneda: string) {
  const symbol = moneda === "USD" ? "US$ " : "S/ "
  return symbol + monto.toLocaleString("es-PE", { minimumFractionDigits: 2 })
}

function EstadoBadge({ estado }: { estado: string }) {
  let classes = "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium "
  switch (estado) {
    case "Verificado":
      classes += "bg-primary/10 text-primary"
      break
    case "Pendiente":
      classes += "bg-amber-100 text-amber-700"
      break
    case "Rechazado":
      classes += "bg-destructive/10 text-destructive"
      break
    default:
      classes += "bg-muted text-muted-foreground"
  }
  return <span className={classes}>{estado}</span>
}

const MIN_ROWS = 5

export function TablaVouchers({
  vouchers,
  selectedId,
  onSelect,
  isLoading,
}: TablaVouchersProps) {
  const emptyRows = Math.max(0, MIN_ROWS - vouchers.length)

  return (
    <section className="rounded-lg border border-border bg-card p-6">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
          2
        </div>
        <h2 className="text-lg font-semibold text-card-foreground">
          Resultados
        </h2>
        {!isLoading && (
          <span className="text-sm text-muted-foreground">
            ({vouchers.length} {vouchers.length === 1 ? "registro" : "registros"})
          </span>
        )}
      </div>

      <div className="rounded-md border border-border">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/40">
              <TableHead className="w-10 text-center">#</TableHead>
              <TableHead>Fecha Deposito</TableHead>
              <TableHead>Banco</TableHead>
              <TableHead>Nro. Operacion</TableHead>
              <TableHead className="text-right">Monto</TableHead>
              <TableHead>Moneda</TableHead>
              <TableHead className="text-center">Estado</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array.from({ length: MIN_ROWS }).map((_, i) => (
                <TableRow key={`skeleton-${i}`}>
                  {Array.from({ length: 7 }).map((_, j) => (
                    <TableCell key={j}>
                      <div className="h-4 w-full animate-pulse rounded bg-muted" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : vouchers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="h-32 text-center text-sm text-muted-foreground">
                  No se encontraron vouchers con los filtros seleccionados.
                </TableCell>
              </TableRow>
            ) : (
              <>
                {vouchers.map((v, idx) => (
                  <TableRow
                    key={v.id}
                    className={`cursor-pointer transition-colors ${
                      selectedId === v.id
                        ? "bg-primary/5 ring-1 ring-inset ring-primary/20"
                        : "hover:bg-muted/30"
                    }`}
                    onClick={() => onSelect(v.id)}
                    aria-selected={selectedId === v.id}
                  >
                    <TableCell className="text-center text-sm text-muted-foreground">
                      {idx + 1}
                    </TableCell>
                    <TableCell className="text-card-foreground">
                      {formatDate(v.fechaDeposito)}
                    </TableCell>
                    <TableCell className="font-medium text-card-foreground">
                      {v.banco}
                    </TableCell>
                    <TableCell className="font-mono text-sm text-card-foreground">
                      {v.nroOperacion}
                    </TableCell>
                    <TableCell className="text-right font-medium text-card-foreground">
                      {formatMonto(v.monto, v.moneda)}
                    </TableCell>
                    <TableCell className="text-card-foreground">{v.moneda}</TableCell>
                    <TableCell className="text-center">
                      <EstadoBadge estado={v.estado} />
                    </TableCell>
                  </TableRow>
                ))}
                {Array.from({ length: emptyRows }).map((_, i) => (
                  <TableRow key={`empty-${i}`}>
                    <TableCell colSpan={7} className="h-10">
                      &nbsp;
                    </TableCell>
                  </TableRow>
                ))}
              </>
            )}
          </TableBody>
        </Table>
      </div>
    </section>
  )
}
