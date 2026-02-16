"use client"

import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export interface FiltrosState {
  fechaInicio: string
  fechaFin: string
  banco: string
  moneda: string
  montoMin: string
  montoMax: string
}

interface FiltrosVoucherProps {
  filtros: FiltrosState
  onChange: (filtros: FiltrosState) => void
}

export function FiltrosVoucher({ filtros, onChange }: FiltrosVoucherProps) {
  function update(field: keyof FiltrosState, value: string) {
    onChange({ ...filtros, [field]: value })
  }

  return (
    <section className="rounded-lg border border-border bg-card p-6">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
          1
        </div>
        <h2 className="text-lg font-semibold text-card-foreground">
          Filtros de Busqueda
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="f-fecha-inicio" className="text-sm font-medium text-card-foreground">
            Fecha Inicio
          </Label>
          <Input
            id="f-fecha-inicio"
            type="date"
            value={filtros.fechaInicio}
            onChange={(e) => update("fechaInicio", e.target.value)}
            className="bg-background"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="f-fecha-fin" className="text-sm font-medium text-card-foreground">
            Fecha Fin
          </Label>
          <Input
            id="f-fecha-fin"
            type="date"
            value={filtros.fechaFin}
            onChange={(e) => update("fechaFin", e.target.value)}
            className="bg-background"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="f-banco" className="text-sm font-medium text-card-foreground">
            Banco
          </Label>
          <Select value={filtros.banco} onValueChange={(v) => update("banco", v)}>
            <SelectTrigger id="f-banco" className="bg-background">
              <SelectValue placeholder="Todos los bancos" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos</SelectItem>
              <SelectItem value="BCP">BCP</SelectItem>
              <SelectItem value="BBVA">BBVA</SelectItem>
              <SelectItem value="Interbank">Interbank</SelectItem>
              <SelectItem value="Scotiabank">Scotiabank</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="f-monto-min" className="text-sm font-medium text-card-foreground">
            Monto Minimo
          </Label>
          <Input
            id="f-monto-min"
            type="number"
            placeholder="0.00"
            value={filtros.montoMin}
            onChange={(e) => update("montoMin", e.target.value)}
            className="bg-background"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="f-monto-max" className="text-sm font-medium text-card-foreground">
            Monto Maximo
          </Label>
          <Input
            id="f-monto-max"
            type="number"
            placeholder="99999.00"
            value={filtros.montoMax}
            onChange={(e) => update("montoMax", e.target.value)}
            className="bg-background"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="f-moneda" className="text-sm font-medium text-card-foreground">
            Moneda
          </Label>
          <Select value={filtros.moneda} onValueChange={(v) => update("moneda", v)}>
            <SelectTrigger id="f-moneda" className="bg-background">
              <SelectValue placeholder="Todas las monedas" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todas">Todas</SelectItem>
              <SelectItem value="PEN">PEN - Soles</SelectItem>
              <SelectItem value="USD">USD - Dolares</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </section>
  )
}
