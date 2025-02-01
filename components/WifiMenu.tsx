"use client"

import { useState, useEffect, useRef } from "react"
import { Wifi, WifiOff, Lock, LockOpen } from "lucide-react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { MenuPanelSection, MenuItem } from "./ui/menu-panel"

interface WifiMenuProps {
  isWifiOn: boolean
  onWifiToggle: () => void
}

interface Network {
  name: string
  strength: string
  secure: boolean
  connected: boolean
  password?: string
  hint?: string
}

const WifiMenu = ({ isWifiOn, onWifiToggle }: WifiMenuProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedNetwork, setSelectedNetwork] = useState<string | null>(null)
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [rememberedPasswords, setRememberedPasswords] = useState<Record<string, string>>({})
  const [networks, setNetworks] = useState<Network[]>([
    {
      name: "LiteFi",
      strength: "high",
      secure: true,
      connected: true,
      password: "illumination",
      hint: "The act of lighting up",
    },
    {
      name: "Neighbor's Wi-Fi",
      strength: "medium",
      secure: true,
      connected: false,
      password: "eggs",
      hint: "What neighbors often ask for",
    },
    {
      name: "Free Public Wi-Fi",
      strength: "low",
      secure: false,
      connected: false,
    },
    {
      name: "5G_Network",
      strength: "low",
      secure: true,
      connected: false,
      password: "speed",
      hint: "5G's main advantage",
    },
  ])

  const passwordInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const storedPasswords = localStorage.getItem("rememberedPasswords")
    if (storedPasswords) {
      setRememberedPasswords(JSON.parse(storedPasswords))
    }
  }, [])

  useEffect(() => {
    if (selectedNetwork && passwordInputRef.current) {
      passwordInputRef.current.focus()
    }
  }, [selectedNetwork])

  const WifiIcon = ({ strength }: { strength: string }) => {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="w-4 h-4 text-white"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {strength === "high" && (
          <>
            <path d="M5 12.55a11 11 0 0 1 14.08 0" />
            <path d="M1.42 9a16 16 0 0 1 21.16 0" />
            <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
            <line x1="12" y1="20" x2="12" y2="20" />
          </>
        )}
        {strength === "medium" && (
          <>
            <path d="M5 12.55a11 11 0 0 1 14.08 0" />
            <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
            <line x1="12" y1="20" x2="12" y2="20" />
          </>
        )}
        {strength === "low" && (
          <>
            <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
            <line x1="12" y1="20" x2="12" y2="20" />
          </>
        )}
      </svg>
    )
  }

  const handleNetworkClick = (networkName: string) => {
    const network = networks.find((n) => n.name === networkName)
    if (!network) return

    if (network.name === "LiteFi") {
      connectToNetwork(network, network.password)
    } else if (!network.secure) {
      connectToNetwork(network)
    } else if (rememberedPasswords[network.name]) {
      connectToNetwork(network, rememberedPasswords[network.name])
    } else {
      setSelectedNetwork(network.name)
      setPassword("")
      setError("")
    }
  }

  const connectToNetwork = (network: Network, providedPassword?: string) => {
    const correctPassword = providedPassword || network.password
    if (network.secure && correctPassword !== network.password) {
      setError("Incorrect password")
      return
    }

    setNetworks(
      networks.map((n) => ({
        ...n,
        connected: n.name === network.name,
      })),
    )

    if (network.secure && correctPassword) {
      const newRememberedPasswords = { ...rememberedPasswords, [network.name]: correctPassword }
      setRememberedPasswords(newRememberedPasswords)
      localStorage.setItem("rememberedPasswords", JSON.stringify(newRememberedPasswords))
    }

    setSelectedNetwork(null)
    setPassword("")
    setError("")
  }

  const handleConnect = () => {
    const network = networks.find((n) => n.name === selectedNetwork)
    if (!network) return
    connectToNetwork(network, password)
  }

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleConnect()
    }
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
          {isWifiOn ? <Wifi size={18} /> : <WifiOff size={18} />}
          <span className="sr-only">Toggle wifi menu</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-0 bg-neutral-950 border-white/10">
        <div className="p-2.5 space-y-2.5">
          <MenuPanelSection>
            <MenuItem
              icon={isWifiOn ? <Wifi size={16} className="text-white" /> : <WifiOff size={16} className="text-white" />}
              title="Wi-Fi"
              subtitle={isWifiOn ? networks.find((n) => n.connected)?.name || "Not Connected" : "Off"}
              active={isWifiOn}
              onClick={onWifiToggle}
            />
          </MenuPanelSection>
          {isWifiOn && (
            <MenuPanelSection>
              {networks.map((network) => (
                <div key={network.name} className="mb-2">
                  <div
                    className={cn(
                      "flex items-center space-x-3 py-2 rounded-md transition-colors px-2 cursor-pointer hover:bg-white/5",
                      selectedNetwork === network.name && "bg-white/5",
                    )}
                    onClick={() => handleNetworkClick(network.name)}
                  >
                    <WifiIcon strength={network.strength} />
                    <div className="flex-grow">
                      <div className="flex items-center">
                        <span className="text-sm text-white">{network.name}</span>
                        {network.connected && <span className="ml-2 text-sm text-green-400">Connected</span>}
                      </div>
                    </div>
                    {network.secure && <Lock size={12} className="text-gray-400" />}
                  </div>
                  {selectedNetwork === network.name && (
                    <div className="mt-2 space-y-2 px-2 py-3 bg-white/5 rounded-md">
                      <Input
                        type="password"
                        placeholder="Enter password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        onKeyPress={handleKeyPress}
                        ref={passwordInputRef}
                        className="bg-neutral-900 border-white/10"
                      />
                      {network.hint && <p className="text-sm text-gray-400 italic">Hint: {network.hint}</p>}
                      {error && <p className="text-sm text-red-400">{error}</p>}
                      <div className="flex justify-end space-x-2">
                        <Button variant="ghost" onClick={() => setSelectedNetwork(null)}>
                          Cancel
                        </Button>
                        <Button onClick={handleConnect}>Connect</Button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </MenuPanelSection>
          )}
        </div>
      </PopoverContent>
    </Popover>
  )
}

export default WifiMenu

