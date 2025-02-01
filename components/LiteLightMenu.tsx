"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Bot, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { DownloadButton } from "./DownloadButton";
import { emojiBlast } from "emoji-blast";

const TimeDisplay = ({ seconds }: { seconds: number }) => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;

  if (hours > 0) {
    return (
      <div className="flex items-baseline space-x-1">
        <span className="text-2xl font-light text-white">{hours}</span>
        <span className="text-xs text-gray-500">h</span>
        <span className="text-2xl font-light text-white">{minutes}</span>
        <span className="text-xs text-gray-500">m</span>
        <span className="text-2xl font-light text-white">
          {remainingSeconds}
        </span>
        <span className="text-xs text-gray-500">s</span>
      </div>
    );
  }

  if (minutes > 0) {
    return (
      <div className="flex items-baseline space-x-1">
        <span className="text-2xl font-light text-white">{minutes}</span>
        <span className="text-xs text-gray-500">m</span>
        <span className="text-2xl font-light text-white">
          {remainingSeconds}
        </span>
        <span className="text-xs text-gray-500">s</span>
      </div>
    );
  }

  return (
    <div className="flex items-baseline space-x-1">
      <span className="text-2xl font-light text-white">{seconds}</span>
      <span className="text-xs text-gray-500">s</span>
    </div>
  );
};

interface TimerState {
  isActive: boolean;
  seconds: number;
}

interface LiteLightMenuProps {
  updateTimer: (seconds: number) => void;
  timerSeconds: number;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

const LiteLightMenu = ({
  updateTimer,
  timerSeconds,
  isOpen,
  onOpenChange,
}: LiteLightMenuProps) => {
  const [timer, setTimer] = useState<TimerState>({
    isActive: false,
    seconds: 0,
  });
  const [todayTotal, setTodayTotal] = useState(0);
  const [weekTotal, setWeekTotal] = useState(4403); // 1h 13m 23s
  const [allTimeTotal, setAllTimeTotal] = useState(26959); // 7h 29m 19s

  const [pressedButton, setPressedButton] = useState<string | null>(null);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (timer.isActive && timer.seconds > 0) {
      interval = setInterval(() => {
        setTimer((current) => {
          if (current.seconds <= 1) {
            return { isActive: false, seconds: 0 };
          }
          return { ...current, seconds: current.seconds - 1 };
        });
        updateTotals(1);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timer.isActive, timer.seconds]);

  useEffect(() => {
    setTimer((current) => ({
      ...current,
      seconds: timerSeconds,
      isActive: timerSeconds > 0,
    }));
  }, [timerSeconds]);

  // Add title update effect
  useEffect(() => {
    const defaultTitle = "LiteLight";
    if (timer.isActive && timer.seconds > 0) {
      const minutes = Math.floor(timer.seconds / 60);
      const seconds = timer.seconds % 60;
      const timerDisplay =
        minutes > 0 ? `${minutes}m${seconds}s` : `${seconds}s`;
      document.title = `💡 ${timerDisplay} - ${defaultTitle}`;
    } else {
      document.title = defaultTitle;
    }

    // Cleanup - reset title when component unmounts
    return () => {
      document.title = defaultTitle;
    };
  }, [timer.isActive, timer.seconds]);

  const updateTotals = useCallback(
    (seconds: number) => {
      if (timer.isActive) {
        setTodayTotal((prev) => prev + seconds);
        setWeekTotal((prev) => prev + seconds);
        setAllTimeTotal((prev) => prev + seconds);
      }
    },
    [timer.isActive]
  );

  const addTime = (
    seconds: number,
    e: React.MouseEvent,
    emojiCount: number
  ) => {
    updateTimer(seconds);
    emojiBlast({
      position: { x: e.clientX, y: e.clientY },
      emojis: ["💡"],
      emojiCount: emojiCount,
      physics: {
        initialVelocities: {
          y: { min: -12, max: -8 },
          x: { min: -5, max: 5 },
        },
        gravity: 0.2,
      },
    });
  };

  const formatTimerDisplay = () => {
    if (timer.seconds === 0) return "ℓ";
    const minutes = Math.floor(timer.seconds / 60);
    const seconds = timer.seconds % 60;
    if (minutes > 0) {
      return `💡 ${minutes}m${seconds}s`;
    }
    return `💡 ${seconds}s`;
  };

  const handleDownload = () => {
    // TODO: Implement actual download logic
    console.log("Downloading LiteLight app from menu");
  };

  const handleOpenChange = (open: boolean) => {
    onOpenChange(open);
  };

  return (
    <Popover open={isOpen} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          className={cn(
            "h-8 transition-all",
            isOpen ? "bg-white/10 hover:bg-white/10" : "hover:bg-white/10",
            timer.isActive && timer.seconds > 0
              ? "px-2 min-w-[4rem]"
              : "w-8 p-0"
          )}
        >
          <span
            className={cn(
              "text-sm",
              timer.seconds === 0
                ? "font-cormorant-garamond"
                : "text-xs font-inter"
            )}
          >
            {formatTimerDisplay()}
          </span>
          <span className="sr-only">Toggle LiteLight menu</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[320px] p-4 bg-neutral-900/80 border-white/10 backdrop-blur-md">
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-cormorant-garamond text-gray-200">
              <span className="font-light">ℓ</span>ite
              <span className="font-light">ℓ</span>ight
            </h2>
          </div>

          <div>
            <h3 className="text-xs text-gray-400 mb-3">
              Time you could have lit a room
            </h3>

            <div className="bg-neutral-800 rounded-lg p-3 mb-3">
              <div className="flex items-center space-x-2 mb-5 text-gray-500">
                <span className="text-sm pr-1">💡</span>
                <span className="text-xs text-gray-500"> Today</span>
              </div>
              <TimeDisplay seconds={todayTotal} />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-neutral-800 rounded-lg p-3">
                <div className="text-xs text-gray-500 mb-4">This Week</div>
                <TimeDisplay seconds={weekTotal} />
              </div>
              <div className="bg-neutral-800 rounded-lg p-3">
                <div className="text-xs text-gray-500 mb-4">All Time</div>
                <TimeDisplay seconds={allTimeTotal} />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10">
            <h3 className="text-sm font-medium text-yellow-400 mb-3">
              Try it out
            </h3>
            <div className="space-y-4">
              <div className="text-xs text-yellow-400">
                Click actions below to see effect
              </div>

              <div className="space-y-3">
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    addTime(17, e, 5);
                    setPressedButton("search");
                  }}
                  onMouseDown={() => setPressedButton("search")}
                  onMouseUp={() => setPressedButton(null)}
                  onMouseLeave={() => setPressedButton(null)}
                  className={`
                    group flex items-center justify-between w-full rounded-md border
                    px-4 py-3 cursor-pointer text-sm transition-colors
                    ${
                      pressedButton === "search"
                        ? "bg-neutral-800 text-white"
                        : "bg-neutral-900/50 text-white border-white/20 hover:bg-neutral-900"
                    }
                  `}
                >
                  <div className="flex items-center gap-3">
                    <Search className="h-5 w-5 text-gray-400" />
                    <span>1 web search</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-400">=</span>
                    <span className="font-medium">17s</span>
                    <span className="text-yellow-400">💡</span>
                  </div>
                </div>

                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    addTime(117, e, 24);
                    setPressedButton("chat");
                  }}
                  onMouseDown={() => setPressedButton("chat")}
                  onMouseUp={() => setPressedButton(null)}
                  onMouseLeave={() => setPressedButton(null)}
                  className={`
                    group flex items-center justify-between w-full rounded-md border
                    px-4 py-3 cursor-pointer text-sm transition-colors
                    ${
                      pressedButton === "chat"
                        ? "bg-neutral-800 text-white"
                        : "bg-neutral-900/50 text-white border-white/20 hover:bg-neutral-900"
                    }
                  `}
                >
                  <div className="flex items-center gap-3">
                    <Bot className="h-5 w-5 text-blue-400" />
                    <span>1 AI chat</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-400">=</span>
                    <span className="font-medium">117s</span>
                    <span className="text-yellow-400">💡</span>
                  </div>
                </div>

                {timer.isActive && timer.seconds > 0 && (
                  <div className="space-y-2 text-xs text-gray-400 text-center">
                    <div>Online tools consume surprising energy.</div>
                    <div>
                      You could have turned on a light for {timer.seconds}s.
                    </div>
                  </div>
                )}

                <DownloadButton
                  variant="outline"
                  className="w-full justify-center"
                />
              </div>
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default LiteLightMenu;
