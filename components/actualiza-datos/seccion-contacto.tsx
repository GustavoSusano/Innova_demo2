"use client"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface SeccionContactoProps {
  ruc: string
  nombre: string
  onRucChange: (value: string) => void
  onNombreChange: (value: string) => void
}

export function SeccionContacto({
  ruc,
  nombre,
  onRucChange,
  onNombreChange,
}: SeccionContactoProps) {
  return (
    <section className="rounded-lg border border-border bg-card p-6">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
          1
        </div>
        <h2 className="text-lg font-semibold text-card-foreground">Contacto</h2>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="ruc" className="text-sm font-medium text-card-foreground">
            {"Numero de RUC *"}
          </Label>
          <Input
            id="ruc"
            value={ruc}
            onChange={(e) => onRucChange(e.target.value)}
            placeholder="Ej. 20512345678"
            className="bg-card"
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="nombre" className="text-sm font-medium text-card-foreground">
            {"Nombre de Empresa *"}
          </Label>
          <Input
            id="nombre"
            value={nombre}
            onChange={(e) => onNombreChange(e.target.value)}
            placeholder="Ej. Mi Empresa S.A.C."
            className="bg-card"
          />
        </div>
      </div>
    </section>
  )
}
