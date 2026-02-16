import Link from "next/link"

export function Navbar() {
  return (
    <header className="bg-primary">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <circle cx="16" cy="16" r="14" fill="white" fillOpacity="0.2" />
              <path
                d="M10 22C10 22 12 18 16 18C20 18 22 22 22 22"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <circle cx="16" cy="12" r="4" fill="white" fillOpacity="0.6" />
              <path
                d="M8 10C8 10 10 6 16 6C22 6 24 10 24 10"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            <div className="flex flex-col leading-none">
              <span className="text-lg font-bold tracking-tight text-primary-foreground">
                innova
              </span>
              <span className="text-[10px] font-medium tracking-widest text-primary-foreground/80 uppercase">
                ambiental
              </span>
            </div>
          </div>
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          <Link
            href="#"
            className="text-sm font-medium text-primary-foreground/90 transition-colors hover:text-primary-foreground"
          >
            Inicio
          </Link>
          <Link
            href="#"
            className="text-sm font-medium text-primary-foreground/90 transition-colors hover:text-primary-foreground"
          >
            Servicios
          </Link>
          <Link
            href="#"
            className="text-sm font-medium text-primary-foreground/90 transition-colors hover:text-primary-foreground"
          >
            Pedidos
          </Link>
          <Link
            href="#"
            className="text-sm font-medium text-primary-foreground/90 transition-colors hover:text-primary-foreground"
          >
            Reportes
          </Link>
          <Link
            href="#"
            className="text-sm font-medium text-primary-foreground/90 transition-colors hover:text-primary-foreground"
          >
            Contacto
          </Link>
        </div>
      </nav>
    </header>
  )
}
