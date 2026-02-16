"use client"

import { useState } from "react"
import { Pencil, Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

export interface Vehiculo {
  id: string
  placa: string
  marca: string
  modelo: string
  tonelaje: number
}

interface SeccionVehiculosProps {
  vehiculos: Vehiculo[]
  onAdd: (vehiculo: Omit<Vehiculo, "id">) => void
  onEdit: (vehiculo: Vehiculo) => void
  onDelete: (id: string) => void
}

const emptyForm = { placa: "", marca: "", modelo: "", tonelaje: 0 }

export function SeccionVehiculos({
  vehiculos,
  onAdd,
  onEdit,
  onDelete,
}: SeccionVehiculosProps) {
  const [open, setOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState<Omit<Vehiculo, "id">>(emptyForm)

  function handleOpenAdd() {
    setEditingId(null)
    setForm(emptyForm)
    setOpen(true)
  }

  function handleOpenEdit(vehiculo: Vehiculo) {
    setEditingId(vehiculo.id)
    setForm({
      placa: vehiculo.placa,
      marca: vehiculo.marca,
      modelo: vehiculo.modelo,
      tonelaje: vehiculo.tonelaje,
    })
    setOpen(true)
  }

  function handleSave() {
    if (editingId) {
      onEdit({ id: editingId, ...form })
    } else {
      onAdd(form)
    }
    setOpen(false)
    setForm(emptyForm)
    setEditingId(null)
  }

  const isFormValid = form.placa && form.marca && form.modelo && form.tonelaje > 0

  return (
    <section className="rounded-lg border border-border bg-card p-6">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
            2
          </div>
          <h2 className="text-lg font-semibold text-card-foreground">Vehiculos</h2>
        </div>
        <Button size="sm" onClick={handleOpenAdd}>
          <Plus className="h-4 w-4" />
          Agregar vehiculo
        </Button>
      </div>

      {vehiculos.length === 0 ? (
        <p className="py-8 text-center text-sm text-muted-foreground">
          No hay vehiculos registrados. Agrega uno para comenzar.
        </p>
      ) : (
        <div className="rounded-md border border-border">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/40">
                <TableHead>Placa</TableHead>
                <TableHead>Marca</TableHead>
                <TableHead>Modelo</TableHead>
                <TableHead className="text-right">Tonelaje</TableHead>
                <TableHead className="w-24 text-center">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {vehiculos.map((v) => (
                <TableRow key={v.id}>
                  <TableCell className="font-medium text-card-foreground">{v.placa}</TableCell>
                  <TableCell className="text-card-foreground">{v.marca}</TableCell>
                  <TableCell className="text-card-foreground">{v.modelo}</TableCell>
                  <TableCell className="text-right text-card-foreground">
                    {v.tonelaje.toLocaleString()} kg
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center justify-center gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-muted-foreground hover:text-primary"
                        onClick={() => handleOpenEdit(v)}
                        aria-label={`Editar vehiculo ${v.placa}`}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-muted-foreground hover:text-destructive"
                        onClick={() => onDelete(v.id)}
                        aria-label={`Eliminar vehiculo ${v.placa}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingId ? "Editar vehiculo" : "Agregar vehiculo"}
            </DialogTitle>
            <DialogDescription>
              {editingId
                ? "Modifica los datos del vehiculo seleccionado."
                : "Completa los datos del nuevo vehiculo."}
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-1 gap-4 py-2 md:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="v-placa">{"Placa *"}</Label>
              <Input
                id="v-placa"
                value={form.placa}
                onChange={(e) => setForm({ ...form, placa: e.target.value })}
                placeholder="Ej. ABC-123"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="v-marca">{"Marca *"}</Label>
              <Input
                id="v-marca"
                value={form.marca}
                onChange={(e) => setForm({ ...form, marca: e.target.value })}
                placeholder="Ej. Volvo"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="v-modelo">{"Modelo *"}</Label>
              <Input
                id="v-modelo"
                value={form.modelo}
                onChange={(e) => setForm({ ...form, modelo: e.target.value })}
                placeholder="Ej. FH16"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="v-tonelaje">{"Tonelaje (kg) *"}</Label>
              <Input
                id="v-tonelaje"
                type="number"
                value={form.tonelaje || ""}
                onChange={(e) =>
                  setForm({ ...form, tonelaje: Number(e.target.value) })
                }
                placeholder="Ej. 8000"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleSave} disabled={!isFormValid}>
              {editingId ? "Guardar cambios" : "Agregar"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  )
}
