import { IconPhAppleLogoFill } from "./IconPhAppleLogoFill";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface DownloadButtonProps {
  className?: string;
  variant?: "default" | "outline";
}

export function DownloadButton({
  className,
  variant = "default",
}: DownloadButtonProps) {
  const [message, setMessage] = useState("Coming Soon");

  const handleDownload = () => {
    // Temporarily disabled download functionality
    // Original implementation:
    /*
    const link = document.createElement("a");
    link.href = "/litelight-20250201.zip";
    link.download = "litelight-20250201.zip";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    */

    setMessage("Stay tuned - we're almost ready!");
    setTimeout(() => setMessage("Coming Soon"), 2000);
  };

  return (
    <Button
      onClick={handleDownload}
      className={cn(
        "font-semibold py-2 px-4 rounded-md flex items-center space-x-0 transition-all duration-300",
        variant === "default"
          ? "bg-yellow-300 text-black hover:bg-yellow-300 hover:ring-2 hover:ring-yellow-300 hover:ring-offset-2 ring-offset-neutral-950"
          : "bg-transparent text-yellow-300 border border-yellow-300 hover:bg-yellow-300/10",
        className
      )}
    >
      <IconPhAppleLogoFill />
      <span>{message}</span>
    </Button>
  );
}
