import { Navbar } from "@/components/navbar"
import { VoucherList } from "@/components/registro-voucher/voucher-list"

export default function RegistroVoucherPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-10">
        <VoucherList />
      </main>

      <footer className="border-t border-border bg-card py-6 text-center">
        <p className="text-xs text-muted-foreground">
          Innova Ambiental - Sistema de Registro de Pedidos
        </p>
      </footer>
    </div>
  )
}
