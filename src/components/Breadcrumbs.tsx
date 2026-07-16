import Link from "next/link"
import { ChevronRight } from "lucide-react"

interface BreadcrumbItem {
  label: string
  href?: string
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[]
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav className="flex items-center gap-2 text-sm mb-6">
      {items.map((item, index) => {
        const isLast = index === items.length - 1

        return (
          <div key={index} className="flex items-center gap-2">
            {index > 0 && (
              <ChevronRight className="w-3 h-3 text-dark-600" />
            )}
            {item.href && !isLast ? (
              <Link
                href={item.href}
                className="text-dark-500 hover:text-gold-400 transition-colors"
              >
                {item.label}
              </Link>
            ) : (
              <span className={isLast ? "text-dark-200 font-medium" : "text-dark-500 hover:text-gold-400 transition-colors"}>
                {item.label}
              </span>
            )}
          </div>
        )
      })}
    </nav>
  )
}
