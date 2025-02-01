import { IconPhAppleLogoFill } from "./IconPhAppleLogoFill";
import { useState, useEffect } from "react";
import { MenuBarButton } from "./ui/menu-bar-button";
import ControlCenter from "./ControlCenter";
import BatteryMenu from "./BatteryMenu";
import WifiMenu from "./WifiMenu";
import LiteLightMenu from "./LiteLightMenu";
import { MenuCallout } from "./MenuCallout";

interface MenuBarProps {
  onBrightnessChange: (brightness: number) => void;
  updateTimer: (seconds: number) => void;
  timerSeconds: number;
  isLiteLightMenuOpen: boolean;
  setIsLiteLightMenuOpen: (isOpen: boolean) => void;
  hasLiteLightMenuBeenOpened: boolean;
}

const MenuBar = ({
  onBrightnessChange,
  updateTimer,
  timerSeconds,
  isLiteLightMenuOpen,
  setIsLiteLightMenuOpen,
  hasLiteLightMenuBeenOpened,
}: MenuBarProps) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [currentEnergyUsage, setCurrentEnergyUsage] = useState(76);
  const [isWifiOn, setIsWifiOn] = useState(true);
  const [isEcoModeOn, setIsEcoModeOn] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleWifiToggle = () => {
    setIsWifiOn((prev) => !prev);
  };

  return (
    <div className="menu-bar fixed top-0 left-0 right-0 bg-white bg-opacity-10 backdrop-blur-md text-white p-2 flex justify-between items-center z-50">
      <ul className="flex items-center space-x-3.5">
        <li>
          <MenuBarButton
            icon={<IconPhAppleLogoFill fill="#ffffff" className="mt-0.5" />}
          />
        </li>
        <li className="font-cormorant-garamond scale-125 pt-0.5">ℓiteℓight</li>
      </ul>
      <ul className="flex items-center space-x-2.5">
        <li className="font-inter relative">
          <LiteLightMenu
            updateTimer={updateTimer}
            timerSeconds={timerSeconds}
            isOpen={isLiteLightMenuOpen}
            onOpenChange={setIsLiteLightMenuOpen}
          />
          <MenuCallout
            isMenuOpen={isLiteLightMenuOpen}
            hasMenuBeenOpened={hasLiteLightMenuBeenOpened}
          />
        </li>
        <li className="hidden md:block">
          <WifiMenu isWifiOn={isWifiOn} onWifiToggle={handleWifiToggle} />
        </li>
        <li className="hidden md:block">
          <BatteryMenu
            energyUsage={currentEnergyUsage}
            isEcoModeOn={isEcoModeOn}
            onEnergyChange={setCurrentEnergyUsage}
          />
        </li>
        <li>
          <ControlCenter
            onBrightnessChange={onBrightnessChange}
            onEnergyChange={setCurrentEnergyUsage}
            onEcoModeChange={setIsEcoModeOn}
            isWifiOn={isWifiOn}
            onWifiToggle={handleWifiToggle}
          />
        </li>
        <li id="clock" className="text-sm ps-1 flex-shrink-0">
          {currentTime.toLocaleString("en-US", {
            weekday: "short",
            hour: "numeric",
            minute: "numeric",
            hour12: true,
          })}
        </li>
      </ul>
    </div>
  );
};

export default MenuBar;
