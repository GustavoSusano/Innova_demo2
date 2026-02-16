import Link from "next/link"
import type { LucideIcon } from "lucide-react"
import { Card } from "@/components/ui/card"

interface MenuCardProps {
  icon: LucideIcon
  title: string
  description: string
  href: string
  index: number
}

export function MenuCard({ icon: Icon, title, description, href, index }: MenuCardProps) {
  return (
    <Link href={href} className="group">
      <Card className="flex h-full items-start gap-4 border border-border bg-card p-5 transition-all duration-200 hover:border-primary/30 hover:shadow-md">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <span className="text-sm font-bold">{index}</span>
        </div>
        <div className="flex flex-col gap-1.5">
          <h3 className="text-sm font-semibold text-card-foreground group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-xs leading-relaxed text-muted-foreground">{description}</p>
        </div>
        <div className="ml-auto shrink-0 self-center text-muted-foreground transition-transform duration-200 group-hover:translate-x-1 group-hover:text-primary">
          <Icon className="h-5 w-5" />
        </div>
      </Card>
    </Link>
  )
}
