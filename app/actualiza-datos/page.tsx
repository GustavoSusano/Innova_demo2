import { Navbar } from "@/components/navbar"
import { ActualizaDatosForm } from "@/components/actualiza-datos/actualiza-datos-form"

export default function ActualizaDatosPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-4 py-10">
        <ActualizaDatosForm />
      </main>
      <footer className="border-t border-border bg-card py-6 text-center">
        <p className="text-xs text-muted-foreground">
          Innova Ambiental - Sistema de Registro de Pedidos
        </p>
      </footer>
    </div>
  )
}
