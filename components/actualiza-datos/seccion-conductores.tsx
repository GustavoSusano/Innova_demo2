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

export interface Conductor {
  id: string
  dni: string
  nombres: string
  apellidos: string
  tipoLicencia: string
  telefono: string
}

interface SeccionConductoresProps {
  conductores: Conductor[]
  onAdd: (conductor: Omit<Conductor, "id">) => void
  onEdit: (conductor: Conductor) => void
  onDelete: (id: string) => void
}

const emptyForm = {
  dni: "",
  nombres: "",
  apellidos: "",
  tipoLicencia: "",
  telefono: "",
}

export function SeccionConductores({
  conductores,
  onAdd,
  onEdit,
  onDelete,
}: SeccionConductoresProps) {
  const [open, setOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState<Omit<Conductor, "id">>(emptyForm)

  function handleOpenAdd() {
    setEditingId(null)
    setForm(emptyForm)
    setOpen(true)
  }

  function handleOpenEdit(conductor: Conductor) {
    setEditingId(conductor.id)
    setForm({
      dni: conductor.dni,
      nombres: conductor.nombres,
      apellidos: conductor.apellidos,
      tipoLicencia: conductor.tipoLicencia,
      telefono: conductor.telefono,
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

  const isFormValid =
    form.dni && form.nombres && form.apellidos && form.tipoLicencia && form.telefono

  return (
    <section className="rounded-lg border border-border bg-card p-6">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
            3
          </div>
          <h2 className="text-lg font-semibold text-card-foreground">Conductores</h2>
        </div>
        <Button size="sm" onClick={handleOpenAdd}>
          <Plus className="h-4 w-4" />
          Agregar conductor
        </Button>
      </div>

      {conductores.length === 0 ? (
        <p className="py-8 text-center text-sm text-muted-foreground">
          No hay conductores registrados. Agrega uno para comenzar.
        </p>
      ) : (
        <div className="rounded-md border border-border">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/40">
                <TableHead>DNI</TableHead>
                <TableHead>Nombres</TableHead>
                <TableHead>Apellidos</TableHead>
                <TableHead>Tipo de Licencia</TableHead>
                <TableHead className="w-24 text-center">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {conductores.map((c) => (
                <TableRow key={c.id}>
                  <TableCell className="font-medium text-card-foreground">{c.dni}</TableCell>
                  <TableCell className="text-card-foreground">{c.nombres}</TableCell>
                  <TableCell className="text-card-foreground">{c.apellidos}</TableCell>
                  <TableCell className="text-card-foreground">{c.tipoLicencia}</TableCell>
                  <TableCell>
                    <div className="flex items-center justify-center gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-muted-foreground hover:text-primary"
                        onClick={() => handleOpenEdit(c)}
                        aria-label={`Editar conductor ${c.nombres}`}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-muted-foreground hover:text-destructive"
                        onClick={() => onDelete(c.id)}
                        aria-label={`Eliminar conductor ${c.nombres}`}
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
              {editingId ? "Editar conductor" : "Agregar conductor"}
            </DialogTitle>
            <DialogDescription>
              {editingId
                ? "Modifica los datos del conductor seleccionado."
                : "Completa los datos del nuevo conductor."}
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-1 gap-4 py-2 md:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="c-dni">{"DNI *"}</Label>
              <Input
                id="c-dni"
                value={form.dni}
                onChange={(e) => setForm({ ...form, dni: e.target.value })}
                placeholder="Ej. 45678912"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="c-nombres">{"Nombres *"}</Label>
              <Input
                id="c-nombres"
                value={form.nombres}
                onChange={(e) => setForm({ ...form, nombres: e.target.value })}
                placeholder="Ej. Carlos Alberto"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="c-apellidos">{"Apellidos *"}</Label>
              <Input
                id="c-apellidos"
                value={form.apellidos}
                onChange={(e) => setForm({ ...form, apellidos: e.target.value })}
                placeholder="Ej. Ramirez Torres"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="c-tipo-licencia">{"Tipo de Licencia *"}</Label>
              <Input
                id="c-tipo-licencia"
                value={form.tipoLicencia}
                onChange={(e) =>
                  setForm({ ...form, tipoLicencia: e.target.value })
                }
                placeholder="Ej. A-IIIc"
              />
            </div>
            <div className="flex flex-col gap-2 md:col-span-2">
              <Label htmlFor="c-telefono">{"Telefono *"}</Label>
              <Input
                id="c-telefono"
                value={form.telefono}
                onChange={(e) => setForm({ ...form, telefono: e.target.value })}
                placeholder="Ej. 987654321"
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
