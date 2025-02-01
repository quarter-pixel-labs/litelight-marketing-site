import { cn } from "@/lib/utils"

interface MenuBarButtonProps {
  icon: React.ReactNode
  isOpen?: boolean
  onClick?: () => void
  className?: string
}

export function MenuBarButton({ icon, isOpen, onClick, className }: MenuBarButtonProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "p-1 rounded w-7 h-7 flex items-center justify-center transition-colors",
        isOpen ? "bg-white/20" : "hover:bg-white/10",
        className,
      )}
    >
      {icon}
    </button>
  )
}

