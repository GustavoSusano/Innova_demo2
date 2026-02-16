import { NextResponse } from "next/server"

export interface Voucher {
  id: string
  fechaDeposito: string
  banco: string
  nroOperacion: string
  monto: number
  moneda: string
  estado: string
}

const vouchers: Voucher[] = [
  {
    id: "v-001",
    fechaDeposito: "2026-01-05",
    banco: "BCP",
    nroOperacion: "OP-20260105-001",
    monto: 3500.0,
    moneda: "PEN",
    estado: "Verificado",
  },
  {
    id: "v-002",
    fechaDeposito: "2026-01-12",
    banco: "BBVA",
    nroOperacion: "OP-20260112-002",
    monto: 1200.5,
    moneda: "USD",
    estado: "Pendiente",
  },
  {
    id: "v-003",
    fechaDeposito: "2026-01-18",
    banco: "Interbank",
    nroOperacion: "OP-20260118-003",
    monto: 8750.0,
    moneda: "PEN",
    estado: "Verificado",
  },
  {
    id: "v-004",
    fechaDeposito: "2026-01-25",
    banco: "Scotiabank",
    nroOperacion: "OP-20260125-004",
    monto: 2300.0,
    moneda: "USD",
    estado: "Rechazado",
  },
  {
    id: "v-005",
    fechaDeposito: "2026-02-02",
    banco: "BCP",
    nroOperacion: "OP-20260202-005",
    monto: 5600.0,
    moneda: "PEN",
    estado: "Pendiente",
  },
  {
    id: "v-006",
    fechaDeposito: "2026-02-08",
    banco: "BBVA",
    nroOperacion: "OP-20260208-006",
    monto: 980.75,
    moneda: "USD",
    estado: "Verificado",
  },
  {
    id: "v-007",
    fechaDeposito: "2026-02-10",
    banco: "BCP",
    nroOperacion: "OP-20260210-007",
    monto: 4200.0,
    moneda: "PEN",
    estado: "Pendiente",
  },
]

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const fechaInicio = searchParams.get("fechaInicio")
  const fechaFin = searchParams.get("fechaFin")
  const banco = searchParams.get("banco")
  const moneda = searchParams.get("moneda")
  const montoMin = searchParams.get("montoMin")
  const montoMax = searchParams.get("montoMax")

  let filtered = [...vouchers]

  if (fechaInicio) {
    filtered = filtered.filter((v) => v.fechaDeposito >= fechaInicio)
  }
  if (fechaFin) {
    filtered = filtered.filter((v) => v.fechaDeposito <= fechaFin)
  }
  if (banco && banco !== "todos") {
    filtered = filtered.filter((v) => v.banco === banco)
  }
  if (moneda && moneda !== "todas") {
    filtered = filtered.filter((v) => v.moneda === moneda)
  }
  if (montoMin) {
    filtered = filtered.filter((v) => v.monto >= Number(montoMin))
  }
  if (montoMax) {
    filtered = filtered.filter((v) => v.monto <= Number(montoMax))
  }

  return NextResponse.json(filtered)
}
