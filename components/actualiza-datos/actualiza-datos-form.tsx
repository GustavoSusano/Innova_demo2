"use client"

import { useCallback } from "react"
import useSWR from "swr"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { SeccionContacto } from "./seccion-contacto"
import { SeccionVehiculos, type Vehiculo } from "./seccion-vehiculos"
import { SeccionConductores, type Conductor } from "./seccion-conductores"

interface EmpresaData {
  ruc: string
  nombre: string
  vehiculos: Vehiculo[]
  conductores: Conductor[]
}

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function ActualizaDatosForm() {
  const { data, error, isLoading, mutate } = useSWR<EmpresaData>(
    "/api/empresa",
    fetcher,
  )

  const handleRucChange = useCallback(
    (value: string) => {
      if (!data) return
      mutate({ ...data, ruc: value }, false)
    },
    [data, mutate],
  )

  const handleNombreChange = useCallback(
    (value: string) => {
      if (!data) return
      mutate({ ...data, nombre: value }, false)
    },
    [data, mutate],
  )

  // Vehicle handlers
  const handleAddVehiculo = useCallback(
    (vehiculo: Omit<Vehiculo, "id">) => {
      if (!data) return
      const newVehiculo: Vehiculo = {
        ...vehiculo,
        id: `v-${Date.now()}`,
      }
      mutate({ ...data, vehiculos: [...data.vehiculos, newVehiculo] }, false)
    },
    [data, mutate],
  )

  const handleEditVehiculo = useCallback(
    (vehiculo: Vehiculo) => {
      if (!data) return
      mutate(
        {
          ...data,
          vehiculos: data.vehiculos.map((v) =>
            v.id === vehiculo.id ? vehiculo : v,
          ),
        },
        false,
      )
    },
    [data, mutate],
  )

  const handleDeleteVehiculo = useCallback(
    (id: string) => {
      if (!data) return
      mutate(
        { ...data, vehiculos: data.vehiculos.filter((v) => v.id !== id) },
        false,
      )
    },
    [data, mutate],
  )

  // Driver handlers
  const handleAddConductor = useCallback(
    (conductor: Omit<Conductor, "id">) => {
      if (!data) return
      const newConductor: Conductor = {
        ...conductor,
        id: `c-${Date.now()}`,
      }
      mutate(
        { ...data, conductores: [...data.conductores, newConductor] },
        false,
      )
    },
    [data, mutate],
  )

  const handleEditConductor = useCallback(
    (conductor: Conductor) => {
      if (!data) return
      mutate(
        {
          ...data,
          conductores: data.conductores.map((c) =>
            c.id === conductor.id ? conductor : c,
          ),
        },
        false,
      )
    },
    [data, mutate],
  )

  const handleDeleteConductor = useCallback(
    (id: string) => {
      if (!data) return
      mutate(
        { ...data, conductores: data.conductores.filter((c) => c.id !== id) },
        false,
      )
    },
    [data, mutate],
  )

  if (isLoading) {
    return (
      <div className="flex flex-col gap-6">
        <div className="h-40 animate-pulse rounded-lg bg-muted" />
        <div className="h-56 animate-pulse rounded-lg bg-muted" />
        <div className="h-56 animate-pulse rounded-lg bg-muted" />
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-8 text-center">
        <p className="text-sm text-destructive">
          Error al cargar los datos de la empresa. Intente nuevamente.
        </p>
        <Button
          variant="outline"
          size="sm"
          className="mt-4"
          onClick={() => mutate()}
        >
          Reintentar
        </Button>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <Link href="/">
          <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-5 w-5" />
            <span className="sr-only">Volver al menu</span>
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Actualiza Datos</h1>
          <p className="text-sm text-muted-foreground">
            Actualiza la informacion de tu empresa, vehiculos y conductores
          </p>
        </div>
      </div>

      <SeccionContacto
        ruc={data.ruc}
        nombre={data.nombre}
        onRucChange={handleRucChange}
        onNombreChange={handleNombreChange}
      />

      <SeccionVehiculos
        vehiculos={data.vehiculos}
        onAdd={handleAddVehiculo}
        onEdit={handleEditVehiculo}
        onDelete={handleDeleteVehiculo}
      />

      <SeccionConductores
        conductores={data.conductores}
        onAdd={handleAddConductor}
        onEdit={handleEditConductor}
        onDelete={handleDeleteConductor}
      />

      <div className="flex justify-end gap-3 pb-4">
        <Link href="/">
          <Button variant="outline">Cancelar</Button>
        </Link>
        <Button>Guardar cambios</Button>
      </div>
    </div>
  )
}
