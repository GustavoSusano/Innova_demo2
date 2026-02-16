import { Navbar } from "@/components/navbar"
import { MenuCard } from "@/components/menu-card"
import {
  UserCog,
  Receipt,
  Factory,
  Wallet,
  ClipboardList,
  ClipboardCheck,
  Settings2,
} from "lucide-react"

const menuItems = [
  {
    title: "Actualiza Datos",
    description: "Actualiza la informacion de tu cuenta, datos personales y de contacto.",
    href: "/actualiza-datos",
    icon: UserCog,
  },
  {
    title: "Registro de Voucher de Deposito",
    description: "Registra los comprobantes de deposito y pagos realizados.",
    href: "/registro-voucher",
    icon: Receipt,
  },
  {
    title: "Registro de Generador",
    description: "Registra nuevos generadores y gestiona los existentes.",
    href: "/registro-generador",
    icon: Factory,
  },
  {
    title: "Estado de Cuenta",
    description: "Consulta el estado de cuenta, saldos y movimientos.",
    href: "/estado-cuenta",
    icon: Wallet,
  },
  {
    title: "Registro de Solicitud de Pedido",
    description: "Crea nuevas solicitudes de pedido para tus operaciones.",
    href: "/registro-solicitud",
    icon: ClipboardList,
  },
  {
    title: "Revision de Solicitud de Pedido",
    description: "Revisa y aprueba las solicitudes de pedido pendientes.",
    href: "/revision-solicitud",
    icon: ClipboardCheck,
  },
  {
    title: "Registro de Gestion de Estado",
    description: "Gestiona y actualiza los estados de tus procesos activos.",
    href: "/gestion-estado",
    icon: Settings2,
  },
]

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />

      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-4 py-12">
        <div className="mb-10 text-center">
          <h1 className="text-2xl font-bold text-foreground text-balance">
            Menu Principal
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Selecciona una opcion para continuar
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {menuItems.map((item, index) => (
            <MenuCard
              key={item.href}
              icon={item.icon}
              title={item.title}
              description={item.description}
              href={item.href}
              index={index + 1}
            />
          ))}
        </div>
      </main>

      <footer className="border-t border-border bg-card py-6 text-center">
        <p className="text-xs text-muted-foreground">
          Innova Ambiental - Sistema de Registro de Pedidos
        </p>
      </footer>
    </div>
  )
}
