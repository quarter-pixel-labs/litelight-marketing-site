import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface MenuPanelProps {
  children: React.ReactNode
  className?: string
}

export function MenuPanel({ children, className }: MenuPanelProps) {
  return (
    <motion.div
      className={cn(
        "absolute right-0 top-full mt-2 rounded-xl bg-neutral-950 backdrop-blur-xl border border-white/10 shadow-lg",
        className,
      )}
      initial={{ opacity: 0, scale: 0.95, y: -10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: -10 }}
      transition={{ duration: 0.15 }}
    >
      <div className="p-2.5 space-y-2.5">{children}</div>
    </motion.div>
  )
}

export function MenuPanelSection({ children, className }: MenuPanelProps) {
  return <div className={cn("bg-white/10 rounded-lg p-4 space-y-4", className)}>{children}</div>
}

interface MenuItemProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ReactNode
  title: string
  subtitle?: string
  active?: boolean
}

export function MenuItem({ icon, title, subtitle, active, className, ...props }: MenuItemProps) {
  return (
    <button className={cn("flex items-center space-x-3 w-full", className)} {...props}>
      <div
        className={cn("w-8 h-8 rounded-full flex items-center justify-center", active ? "bg-blue-500" : "bg-gray-600")}
      >
        {icon}
      </div>
      <div className="text-left flex-grow">
        <div className="text-sm font-medium text-white">{title}</div>
        {subtitle && <div className="text-xs text-gray-400">{subtitle}</div>}
      </div>
    </button>
  )
}

