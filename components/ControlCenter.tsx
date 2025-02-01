"use client"

import { useState } from "react"
import { Wifi, Bluetooth, Lightbulb, Leaf } from "lucide-react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import ControlCenterIcon from "./ControlCenterIcon"

interface ControlCenterProps {
  onBrightnessChange: (brightness: number) => void
  onEnergyChange: (energy: number) => void
  onEcoModeChange: (isEcoOn: boolean) => void
  isWifiOn: boolean
  onWifiToggle: () => void
}

const ControlCenter = ({
  onBrightnessChange,
  onEnergyChange,
  onEcoModeChange,
  isWifiOn,
  onWifiToggle,
}: ControlCenterProps) => {
  const [energyUsage, setEnergyUsage] = useState(76)
  const [isBluetoothOn, setIsBluetoothOn] = useState(true)
  const [isEcoOn, setIsEcoOn] = useState(false)
  const [wifiNetwork, setWifiNetwork] = useState("LiteFi")
  const [bluetoothDevice, setBluetoothDevice] = useState("LiteLight Desk Lamp")
  const [isOpen, setIsOpen] = useState(false)

  const handleBluetoothToggle = () => {
    setIsBluetoothOn(!isBluetoothOn)
    setBluetoothDevice(isBluetoothOn ? "" : "LiteLight Desk Lamp")
  }

  const handleEcoToggle = () => {
    const newEcoState = !isEcoOn
    setIsEcoOn(newEcoState)
    onEcoModeChange(newEcoState)
    if (newEcoState) {
      setEnergyUsage(15)
      onBrightnessChange(15 / 120)
      onEnergyChange(15)
    } else {
      setEnergyUsage(80)
      onBrightnessChange(80 / 120)
      onEnergyChange(80)
    }
  }

  const handleEnergyUsageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = Number(e.target.value)
    setEnergyUsage(newValue)
    onBrightnessChange(newValue / 120)
    onEnergyChange(newValue)
    setIsEcoOn(newValue <= 15)
  }

  const formatEnergyUsage = (minutes: number) => {
    const hours = Math.floor(minutes / 60)
    const remainingMinutes = minutes % 60
    return `${hours}h:${remainingMinutes.toString().padStart(2, "0")}m of light`
  }

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      {" "}
      {/* Updated Popover */}
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          className={cn(
            "h-8 w-8 p-0 transition-colors",
            isOpen ? "bg-white/10 hover:bg-white/10" : "hover:bg-white/10",
          )}
        >
          <div className="scale-[1.5]">
            <ControlCenterIcon size={28} />
          </div>
          <span className="sr-only">Toggle control center</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-72 p-0 bg-neutral-950 border-white/10">
        <div className="p-2.5 space-y-2.5">
          <div className="bg-white/10 rounded-lg p-4 space-y-4">
            <MenuItem
              icon={<Wifi size={16} className="text-white" />}
              title="Wi-Fi"
              subtitle={isWifiOn ? wifiNetwork : "Off"}
              active={isWifiOn}
              onClick={onWifiToggle}
            />
            <MenuItem
              icon={<Bluetooth size={16} className="text-white" />}
              title="Bluetooth"
              subtitle={isBluetoothOn ? bluetoothDevice : "Off"}
              active={isBluetoothOn}
              onClick={handleBluetoothToggle}
            />
            <MenuItem
              icon={<Leaf size={16} className="text-white" />}
              title="Eco Mode"
              subtitle={isEcoOn ? "Active" : "Off"}
              active={isEcoOn}
              onClick={handleEcoToggle}
            />
          </div>

          <div className="bg-white/10 rounded-lg p-4 space-y-4">
            <div className="flex items-center justify-between">
              <Lightbulb size={16} className="text-yellow-300" />
              <input
                type="range"
                min="0"
                max="120"
                value={energyUsage}
                onChange={handleEnergyUsageChange}
                className="w-full mx-3 accent-yellow-300"
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="text-xs text-gray-400">Energy Impact</div>
              <div className="text-xs font-mono text-gray-100">{formatEnergyUsage(energyUsage)}</div>
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}

interface MenuItemProps {
  icon: React.ReactNode
  title: string
  subtitle?: string
  active?: boolean
  onClick?: () => void
}

const MenuItem = ({ icon, title, subtitle, active, onClick }: MenuItemProps) => {
  return (
    <button className="flex items-center space-x-3 w-full" onClick={onClick}>
      <div
        className={cn("w-8 h-8 rounded-full flex items-center justify-center", active ? "bg-blue-500" : "bg-gray-600")}
      >
        {icon}
      </div>
      <div className="text-left flex-grow">
        <div className="text-sm font-medium text-gray-100">{title}</div>
        {subtitle && <div className="text-xs text-gray-400">{subtitle}</div>}
      </div>
    </button>
  )
}

export default ControlCenter

