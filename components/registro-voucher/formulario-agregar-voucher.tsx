"use client"

import { useState, useRef, useCallback } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Save, Upload, X, FileText, ImageIcon, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface VoucherForm {
  fechaDeposito: string
  horaDeposito: string
  banco: string
  numeroCuenta: string
  monto: string
  moneda: string
  modalidad: string
  tipoOperacion: string
  observaciones: string
}

const initialForm: VoucherForm = {
  fechaDeposito: "",
  horaDeposito: "",
  banco: "",
  numeroCuenta: "",
  monto: "",
  moneda: "",
  modalidad: "",
  tipoOperacion: "",
  observaciones: "",
}

const bancos = [
  { value: "BCP", label: "BCP" },
  { value: "BBVA", label: "BBVA" },
  { value: "Interbank", label: "Interbank" },
  { value: "Scotiabank", label: "Scotiabank" },
  { value: "BanBif", label: "BanBif" },
  { value: "Pichincha", label: "Banco Pichincha" },
]

const modalidades = [
  { value: "electronica", label: "Via Electronica", desc: "Banca por internet o app movil" },
  { value: "presencial", label: "Presencial", desc: "Ventanilla o agente bancario" },
]

const tiposOperacion = [
  { value: "mismo_banco", label: "Deposito del mismo banco", desc: "Cuenta origen y destino en el mismo banco" },
  { value: "interbancario", label: "Transferencia Interbancaria", desc: "Cuenta origen en otro banco" },
  { value: "transferencia", label: "Transferencia", desc: "Transferencia entre cuentas propias" },
  { value: "otro", label: "Otro Medio", desc: "Yape, Plin u otro medio de pago" },
]

function SectionHeader({ number, title }: { number: number; title: string }) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
        {number}
      </div>
      <h2 className="text-lg font-semibold text-card-foreground">{title}</h2>
    </div>
  )
}

function RadioCard({
  value,
  currentValue,
  id,
  label,
  description,
}: {
  value: string
  currentValue: string
  id: string
  label: string
  description: string
}) {
  const isSelected = currentValue === value
  return (
    <label
      htmlFor={id}
      className={`flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 transition-colors ${
        isSelected
          ? "border-primary bg-primary/5"
          : "border-border bg-background hover:bg-muted/50"
      }`}
    >
      <RadioGroupItem value={value} id={id} />
      <div className="flex flex-col">
        <span className="text-sm font-medium text-card-foreground">{label}</span>
        <span className="text-xs text-muted-foreground">{description}</span>
      </div>
    </label>
  )
}

export function FormularioAgregarVoucher() {
  const router = useRouter()
  const [form, setForm] = useState<VoucherForm>(initialForm)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [errors, setErrors] = useState<Partial<Record<keyof VoucherForm, string>>>({})

  function update(field: keyof VoucherForm, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev }
        delete copy[field]
        return copy
      })
    }
  }

  function validate() {
    const e: Partial<Record<keyof VoucherForm, string>> = {}
    if (!form.fechaDeposito) e.fechaDeposito = "La fecha es obligatoria"
    if (!form.horaDeposito) e.horaDeposito = "La hora es obligatoria"
    if (!form.banco) e.banco = "Seleccione un banco"
    if (!form.numeroCuenta.trim()) e.numeroCuenta = "Ingrese el numero de cuenta"
    if (!form.monto || Number(form.monto) <= 0) e.monto = "Ingrese un monto valido"
    if (!form.moneda) e.moneda = "Seleccione la moneda"
    if (!form.modalidad) e.modalidad = "Seleccione la modalidad"
    if (!form.tipoOperacion) e.tipoOperacion = "Seleccione el tipo de operacion"
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function handleGuardar() {
    if (validate()) setConfirmOpen(true)
  }

  function handleConfirmar() {
    setConfirmOpen(false)
    router.push("/registro-voucher")
  }

  const tipoLabel =
    form.tipoOperacion === "mismo_banco"
      ? "Mismo banco"
      : form.tipoOperacion === "interbancario"
        ? "Interbancaria"
        : form.tipoOperacion === "transferencia"
          ? "Transferencia"
          : "Otro medio"

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/registro-voucher">
          <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-5 w-5" />
            <span className="sr-only">Volver a vouchers</span>
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Agregar Voucher de Deposito</h1>
          <p className="text-sm text-muted-foreground">Completa la informacion del voucher para registrarlo</p>
        </div>
      </div>

      {/* 1 - Datos del Deposito */}
      <section className="rounded-lg border border-border bg-card p-6">
        <SectionHeader number={1} title="Datos del Deposito" />
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="fecha">{"Fecha del Deposito *"}</Label>
            <Input id="fecha" type="date" value={form.fechaDeposito} onChange={(e) => update("fechaDeposito", e.target.value)} className="bg-background" />
            {errors.fechaDeposito && <p className="text-xs text-destructive">{errors.fechaDeposito}</p>}
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="hora">{"Hora del Deposito *"}</Label>
            <Input id="hora" type="time" value={form.horaDeposito} onChange={(e) => update("horaDeposito", e.target.value)} className="bg-background" />
            {errors.horaDeposito && <p className="text-xs text-destructive">{errors.horaDeposito}</p>}
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="banco">{"Banco *"}</Label>
            <Select value={form.banco} onValueChange={(v) => update("banco", v)}>
              <SelectTrigger id="banco" className="bg-background">
                <SelectValue placeholder="Seleccione un banco" />
              </SelectTrigger>
              <SelectContent>
                {bancos.map((b) => (
                  <SelectItem key={b.value} value={b.value}>{b.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.banco && <p className="text-xs text-destructive">{errors.banco}</p>}
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="cuenta">{"Numero de Cuenta *"}</Label>
            <Input id="cuenta" value={form.numeroCuenta} onChange={(e) => update("numeroCuenta", e.target.value)} placeholder="Ej. 191-12345678-0-12" className="bg-background" />
            {errors.numeroCuenta && <p className="text-xs text-destructive">{errors.numeroCuenta}</p>}
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="monto">{"Monto *"}</Label>
            <Input id="monto" type="number" step="0.01" min="0.01" value={form.monto} onChange={(e) => update("monto", e.target.value)} placeholder="0.00" className="bg-background" />
            {errors.monto && <p className="text-xs text-destructive">{errors.monto}</p>}
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="moneda">{"Moneda *"}</Label>
            <Select value={form.moneda} onValueChange={(v) => update("moneda", v)}>
              <SelectTrigger id="moneda" className="bg-background">
                <SelectValue placeholder="Seleccione la moneda" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="PEN">PEN - Soles</SelectItem>
                <SelectItem value="USD">USD - Dolares</SelectItem>
              </SelectContent>
            </Select>
            {errors.moneda && <p className="text-xs text-destructive">{errors.moneda}</p>}
          </div>
        </div>
      </section>

      {/* 2 - Modalidad */}
      <section className="rounded-lg border border-border bg-card p-6">
        <SectionHeader number={2} title="Modalidad de Deposito" />
        <div className="flex flex-col gap-2">
          <Label>{"Como se realizo el deposito? *"}</Label>
          <RadioGroup value={form.modalidad} onValueChange={(v) => update("modalidad", v)} className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {modalidades.map((m) => (
              <RadioCard key={m.value} value={m.value} currentValue={form.modalidad} id={`mod-${m.value}`} label={m.label} description={m.desc} />
            ))}
          </RadioGroup>
          {errors.modalidad && <p className="text-xs text-destructive">{errors.modalidad}</p>}
        </div>
      </section>

      {/* 3 - Tipo de Operacion */}
      <section className="rounded-lg border border-border bg-card p-6">
        <SectionHeader number={3} title="Tipo de Operacion" />
        <div className="flex flex-col gap-2">
          <Label>{"Seleccione el tipo de operacion *"}</Label>
          <RadioGroup value={form.tipoOperacion} onValueChange={(v) => update("tipoOperacion", v)} className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {tiposOperacion.map((t) => (
              <RadioCard key={t.value} value={t.value} currentValue={form.tipoOperacion} id={`tipo-${t.value}`} label={t.label} description={t.desc} />
            ))}
          </RadioGroup>
          {errors.tipoOperacion && <p className="text-xs text-destructive">{errors.tipoOperacion}</p>}
        </div>
      </section>

      {/* 4 - Observaciones */}
      <section className="rounded-lg border border-border bg-card p-6">
        <SectionHeader number={4} title="Observaciones" />
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="obs">Observaciones adicionales (opcional)</Label>
          <Textarea id="obs" value={form.observaciones} onChange={(e) => update("observaciones", e.target.value)} placeholder="Ingrese detalles adicionales sobre el deposito..." className="min-h-[100px] bg-background" />
        </div>
      </section>

      {/* Botones */}
      <div className="flex flex-wrap items-center justify-end gap-3 pb-4">
        <Button variant="outline" onClick={() => router.push("/registro-voucher")}>Cancelar</Button>
        <Button onClick={handleGuardar}>
          <Save className="h-4 w-4" />
          Guardar Voucher
        </Button>
      </div>

      {/* Dialogo de Confirmacion */}
      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Confirmar Registro</DialogTitle>
            <DialogDescription>Se registrara el voucher con los siguientes datos:</DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-x-6 gap-y-3 py-4">
            <div className="flex flex-col gap-0.5">
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Fecha y Hora</span>
              <span className="text-sm text-foreground">{form.fechaDeposito} {form.horaDeposito}</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Banco</span>
              <span className="text-sm font-medium text-foreground">{form.banco}</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Nro. Cuenta</span>
              <span className="text-sm font-mono text-foreground">{form.numeroCuenta}</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Monto</span>
              <span className="text-sm font-semibold text-foreground">
                {form.moneda === "USD" ? "US$ " : "S/ "}
                {Number(form.monto || 0).toLocaleString("es-PE", { minimumFractionDigits: 2 })}
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Modalidad</span>
              <span className="text-sm text-foreground">{form.modalidad === "electronica" ? "Via Electronica" : "Presencial"}</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Tipo de Operacion</span>
              <span className="text-sm text-foreground">{tipoLabel}</span>
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setConfirmOpen(false)}>Cancelar</Button>
            <Button onClick={handleConfirmar}>Confirmar y Registrar</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
