"use client"

import { useState, useCallback } from "react"
import useSWR from "swr"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, Search, Eye, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { FiltrosVoucher, type FiltrosState } from "./filtros-voucher"
import { TablaVouchers, type Voucher } from "./tabla-vouchers"

const defaultFiltros: FiltrosState = {
  fechaInicio: "",
  fechaFin: "",
  banco: "todos",
  moneda: "todas",
  montoMin: "",
  montoMax: "",
}

const fetcher = (url: string) => fetch(url).then((res) => res.json())

function buildUrl(filtros: FiltrosState) {
  const params = new URLSearchParams()
  if (filtros.fechaInicio) params.set("fechaInicio", filtros.fechaInicio)
  if (filtros.fechaFin) params.set("fechaFin", filtros.fechaFin)
  if (filtros.banco && filtros.banco !== "todos") params.set("banco", filtros.banco)
  if (filtros.moneda && filtros.moneda !== "todas") params.set("moneda", filtros.moneda)
  if (filtros.montoMin) params.set("montoMin", filtros.montoMin)
  if (filtros.montoMax) params.set("montoMax", filtros.montoMax)
  const qs = params.toString()
  return `/api/vouchers${qs ? `?${qs}` : ""}`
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

export function VoucherList() {
  const router = useRouter()
  const [filtros, setFiltros] = useState<FiltrosState>(defaultFiltros)
  const [appliedFiltros, setAppliedFiltros] = useState<FiltrosState>(defaultFiltros)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [detailOpen, setDetailOpen] = useState(false)

  const { data: vouchers, isLoading } = useSWR<Voucher[]>(
    buildUrl(appliedFiltros),
    fetcher,
  )

  const handleBuscar = useCallback(() => {
    setAppliedFiltros({ ...filtros })
    setSelectedId(null)
  }, [filtros])

  const handleVer = useCallback(() => {
    if (selectedId) {
      setDetailOpen(true)
    }
  }, [selectedId])

  const selectedVoucher = vouchers?.find((v) => v.id === selectedId) ?? null

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/">
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-5 w-5" />
            <span className="sr-only">Volver al menu</span>
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Registro de Voucher de Deposito
          </h1>
          <p className="text-sm text-muted-foreground">
            Consulta, visualiza y registra vouchers de deposito
          </p>
        </div>
      </div>

      {/* Filters */}
      <FiltrosVoucher filtros={filtros} onChange={setFiltros} />

      {/* Table */}
      <TablaVouchers
        vouchers={vouchers ?? []}
        selectedId={selectedId}
        onSelect={setSelectedId}
        isLoading={isLoading}
      />

      {/* Action buttons */}
      <div className="flex flex-wrap items-center justify-end gap-3 pb-4">
        <Button onClick={handleBuscar}>
          <Search className="h-4 w-4" />
          Buscar
        </Button>
        <Button
          variant="outline"
          onClick={handleVer}
          disabled={!selectedId}
        >
          <Eye className="h-4 w-4" />
          Ver
        </Button>
        <Button
          variant="outline"
          onClick={() => router.push("/registro-voucher/agregar")}
        >
          <Plus className="h-4 w-4" />
          Agregar
        </Button>
      </div>

      {/* Detail Dialog */}
      <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Detalle del Voucher</DialogTitle>
            <DialogDescription>
              Informacion completa del voucher seleccionado.
            </DialogDescription>
          </DialogHeader>
          {selectedVoucher && (
            <div className="grid grid-cols-2 gap-x-6 gap-y-4 py-4">
              <div className="flex flex-col gap-1">
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Nro. Operacion
                </span>
                <span className="font-mono text-sm font-medium text-foreground">
                  {selectedVoucher.nroOperacion}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Fecha de Deposito
                </span>
                <span className="text-sm text-foreground">
                  {formatDate(selectedVoucher.fechaDeposito)}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Banco
                </span>
                <span className="text-sm font-medium text-foreground">
                  {selectedVoucher.banco}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Moneda
                </span>
                <span className="text-sm text-foreground">
                  {selectedVoucher.moneda}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Monto
                </span>
                <span className="text-sm font-semibold text-foreground">
                  {formatMonto(selectedVoucher.monto, selectedVoucher.moneda)}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Estado
                </span>
                <span
                  className={`inline-flex w-fit items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    selectedVoucher.estado === "Verificado"
                      ? "bg-primary/10 text-primary"
                      : selectedVoucher.estado === "Pendiente"
                        ? "bg-amber-100 text-amber-700"
                        : "bg-destructive/10 text-destructive"
                  }`}
                >
                  {selectedVoucher.estado}
                </span>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
