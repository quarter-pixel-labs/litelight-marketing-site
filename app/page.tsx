"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion } from "framer-motion";
import { Lightbulb, ListFilter } from "lucide-react";
import MenuBar from "../components/MenuBar";
import { Button } from "@/components/ui/button";
import { DownloadButton } from "../components/DownloadButton";
import { emojiBlast } from "emoji-blast";
import type React from "react"; // Added import for React

const actions = [
  { name: "Google search", duration: 17 },
  { name: "AI chat", duration: 117 },
];

export default function Home() {
  const [illuminationTime, setIlluminationTime] = useState(0);
  const [currentActionIndex, setCurrentActionIndex] = useState(0);
  const [brightness, setBrightness] = useState(0.5);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [isLiteLightMenuOpen, setIsLiteLightMenuOpen] = useState(false);
  const [showScrollEncouragement, setShowScrollEncouragement] = useState(false);
  const [hasScrolledPastHero, setHasScrolledPastHero] = useState(false);
  const [hasLiteLightMenuBeenOpened, setHasLiteLightMenuBeenOpened] =
    useState(false); // Added state variable
  const heroSectionRef = useRef<HTMLDivElement>(null);
  const MAX_OPACITY = 0.5;

  const updateTimer = useCallback((seconds: number) => {
    setTimerSeconds((prev) => {
      const newValue = prev + seconds;
      console.log("Timer updated:", newValue);
      return newValue;
    });
  }, []);

  useEffect(() => {
    setCurrentActionIndex(Math.floor(Math.random() * actions.length));
  }, []);

  useEffect(() => {
    const currentAction = actions[currentActionIndex];
    const interval = setInterval(() => {
      setIlluminationTime((prev) => {
        const newTime = prev + 0.1;
        if (newTime >= currentAction.duration) {
          setCurrentActionIndex(
            (prevIndex) => (prevIndex + 1) % actions.length
          );
          return 0;
        }
        return newTime;
      });
    }, 50);
    return () => clearInterval(interval);
  }, [currentActionIndex]);

  const currentAction = actions[currentActionIndex];

  const handleBrightnessChange = (newBrightness: number) => {
    setBrightness(newBrightness);
  };

  const handleActionClick = useCallback(
    (duration: number, e: React.MouseEvent) => {
      updateTimer(duration);
      console.log(`Adding ${duration}s to the timer`);
      emojiBlast({
        position: { x: e.clientX, y: e.clientY },
        emojis: ["💡"],
        emojiCount: duration === 17 ? 8 : 16, // 8 for search, 16 for AI chat
        physics: {
          initialVelocities: {
            y: { min: -12, max: -8 },
            x: { min: -5, max: 5 },
          },
          gravity: 0.2,
        },
      });
    },
    [updateTimer]
  );

  const handleDownload = () => {
    // TODO: Implement actual download logic
    console.log("Downloading LiteLight app");
  };

  const handleTryDemoClick = () => {
    setIsLiteLightMenuOpen(true);
    setHasLiteLightMenuBeenOpened(true); // Updated handleTryDemoClick function
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!hasScrolledPastHero) {
        setShowScrollEncouragement(true);
      }
    }, 10000);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.5) {
          setHasScrolledPastHero(true);
          setShowScrollEncouragement(false);
        }
      },
      { threshold: 0.5 }
    );

    if (heroSectionRef.current) {
      observer.observe(heroSectionRef.current);
    }

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [hasScrolledPastHero]);

  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-start overflow-hidden">
      <MenuBar
        onBrightnessChange={handleBrightnessChange}
        updateTimer={updateTimer}
        timerSeconds={timerSeconds}
        isLiteLightMenuOpen={isLiteLightMenuOpen}
        setIsLiteLightMenuOpen={setIsLiteLightMenuOpen}
        hasLiteLightMenuBeenOpened={hasLiteLightMenuBeenOpened} // Added prop to MenuBar
      />
      <div className="relative w-full min-h-screen h-[120vh] pt-8">
        <motion.div
          className="absolute inset-0 bg-gradient-radial from-yellow-300 to-transparent overflow-visible"
          style={{
            background: `radial-gradient(circle at 50% 28%, var(--tw-gradient-from) 0%, transparent 70%)`,
          }}
          initial={{ opacity: 0 }}
          animate={{
            opacity:
              (illuminationTime / currentAction.duration) *
              MAX_OPACITY *
              brightness,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black"></div>
        <div
          id="hero-section"
          ref={heroSectionRef}
          className="absolute inset-0 -mt-36 md:-mt-32 flex flex-col items-center justify-center z-10"
        >
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{
              y: 0,
              opacity:
                Math.max(0.5, illuminationTime / currentAction.duration) *
                brightness,
            }}
            transition={{ duration: 1 }}
          >
            <Lightbulb
              size={80}
              strokeWidth={0.75}
              className="text-yellow-300 mb-8 mix-blend-difference filter drop-shadow-[0_0_10px_rgba(255,255,0,0.7)]"
            />
          </motion.div>
          <motion.h1
            className="text-6xl font-light mb-4 text-center font-cormorant-garamond"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <span className="font-light">ℓ</span>ite
            <span className="font-light">ℓ</span>ight
          </motion.h1>
          <motion.p
            className="text-2xl mb-8 text-center font-cormorant-garamond max-w-md"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            Illuminate Your Digital Footprint
          </motion.p>
          <motion.div
            className="space-y-4 text-center"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            <p className="text-base md:text-lg px-4 font-cormorant-garamond">
              That last{" "}
              <Button
                variant="link"
                className="p-0 h-auto font-cormorant-garamond text-base md:text-lg text-yellow-300 hover:text-yellow-400 underline"
                onClick={(e) => handleActionClick(currentAction.duration, e)}
              >
                {currentAction.name}
              </Button>
              ? It could have lit up a light bulb for:
            </p>
            <div className="text-2xl font-light font-mono">
              {illuminationTime.toFixed(1)}
              <span className="font-cormorant-garamond"> seconds</span>
            </div>
          </motion.div>
          <motion.div
            className="mt-16 flex flex-col items-center"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            <DownloadButton />
            <button
              onClick={handleTryDemoClick}
              className="mt-3 text-sm text-yellow-300/80 hover:text-yellow-300 underline cursor-pointer"
            >
              Try it out
            </button>
          </motion.div>
        </div>
        {showScrollEncouragement && (
          <motion.div
            className="absolute bottom-64 md:bottom-48 left-0 right-0 flex justify-center"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 1 }}
          >
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "reverse",
              }}
            >
              <ListFilter className="text-yellow-300 opacity-50" size={28} />
            </motion.div>
          </motion.div>
        )}
      </div>
      <section className="w-full pb-20 px-4 -mt-20 relative z-20">
        <div className="max-w-3xl mx-auto space-y-12">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-3xl font-semibold font-cormorant-garamond mb-4">
              What is it?
            </h2>
            <p>
              LiteLight is an app that lives in your menu bar. It visualizes
              your digital energy use by lighting up a virtual bulb based on
              your online activities. It's like having a tiny, eco-conscious
              companion right on your desktop!
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-semibold font-cormorant-garamond mb-4">
              But why?
            </h2>
            <p>
              It's easy to overlook our energy consumption, especially now that
              more advanced tools like LLMs are widely available and useful.
              LiteLight brings awareness to this hidden aspect of our digital
              lives by visualizing it in a tangible way. It encourages
              mindfulness without being intrusive.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-semibold font-cormorant-garamond mb-4">
              How does it work?
            </h2>
            <p>
              LiteLight uses a simple, energy-efficient algorithm to show you
              the energy impact of your online activities, like Googling or
              chatting with ChatGPT. No fancy AI or GPUs - just a
              straightforward app that helps you understand your digital energy
              footprint.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-semibold font-cormorant-garamond mb-4">
              What about my privacy?
            </h2>
            <p>
              We're big on privacy! Your data is yours, not ours. LiteLight
              doesn't record or track any of your data.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-semibold font-cormorant-garamond mb-4">
              The components
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>A free desktop application for Mac.</li>
              <li>
                [Coming soon] A USB light that responds to your digital
                activity, use any light bulb!
              </li>
            </ul>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <DownloadButton />
          </motion.div>
        </div>
      </section>
      <footer className="w-full py-4 px-8 text-center text-sm text-gray-400">
        <span className="font-light">ℓ</span>ite
        <span className="font-light">ℓ</span>ight: An exploration of energy
        impact by{" "}
        <a
          href="https://www.quarterpixellabs.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-gray-300 transition-colors"
        >
          Quarter Pixel Labs
        </a>
      </footer>
    </main>
  );
}
