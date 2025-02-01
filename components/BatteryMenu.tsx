"use client"

import { useState } from "react"
import { Battery, BatteryMedium, Zap, Leaf } from "lucide-react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { MenuPanelSection } from "./ui/menu-panel"

interface BatteryMenuProps {
  energyUsage: number
  isEcoModeOn: boolean
  onEnergyChange: (energy: number) => void
}

const BatteryMenu = ({ energyUsage, isEcoModeOn, onEnergyChange }: BatteryMenuProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const batteryPercentage = 78 // This should be dynamic in a real application

  const getEnergyStatus = () => {
    if (energyUsage > 90) return "High energy use"
    if (energyUsage > 60) return "Moderate energy use"
    if (energyUsage > 15) return "Low energy use"
    return "Eco mode"
  }

  const getTimeToEmpty = () => {
    const maxTime = 12 * 60 // 12 hours in minutes
    const minTime = 30 // 30 minutes
    const timeToEmpty = Math.round(maxTime - (energyUsage / 120) * (maxTime - minTime))
    const hours = Math.floor(timeToEmpty / 60)
    const minutes = timeToEmpty % 60
    return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`
  }

  const getBatteryFillWidth = () => {
    return `${batteryPercentage}%`
  }

  const getBatteryColor = () => {
    if (batteryPercentage > 50) return "bg-green-500"
    if (batteryPercentage > 20) return "bg-yellow-500"
    return "bg-red-500"
  }

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          className={cn(
            "h-8 w-8 p-0 transition-colors",
            isOpen ? "bg-white/10 hover:bg-white/10" : "hover:bg-white/10",
          )}
        >
          <BatteryMedium size={18} />
          <span className="sr-only">Toggle battery menu</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-0 bg-neutral-950 border-white/10">
        <div className="p-2.5 space-y-2.5">
          <MenuPanelSection>
            <div className="space-y-2">
              <div className="w-full h-3 bg-gray-700 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ease-in-out ${getBatteryColor()}`}
                  style={{ width: getBatteryFillWidth() }}
                ></div>
              </div>
              <div className="flex justify-between items-center text-sm text-white">
                <span className="flex items-center">
                  <BatteryMedium size={16} className="mr-1" />
                  {batteryPercentage}%
                </span>
                <span>{getTimeToEmpty()} remaining</span>
              </div>
            </div>
          </MenuPanelSection>

          <MenuPanelSection>
            <div className="flex items-center space-x-3">
              <div className="flex-shrink-0">
                <Zap className="h-5 w-5 text-yellow-400" />
              </div>
              <div className="flex-grow">
                <div className="text-sm font-medium text-white">{getEnergyStatus()}</div>
                <div className="text-xs text-gray-400">Consuming {energyUsage} watts</div>
              </div>
              <div className="flex-shrink-0">{energyUsage <= 15 && <Leaf className="h-5 w-5 text-green-400" />}</div>
            </div>
          </MenuPanelSection>
        </div>
      </PopoverContent>
    </Popover>
  )
}

export default BatteryMenu

