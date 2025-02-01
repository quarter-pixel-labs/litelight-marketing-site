"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useEffect, useState } from "react"

interface MenuCalloutProps {
  isMenuOpen: boolean
  hasMenuBeenOpened: boolean
}

export function MenuCallout({ isMenuOpen, hasMenuBeenOpened }: MenuCalloutProps) {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Set isVisible to false when the hero is 80% out of view
        setIsVisible(entry.intersectionRatio > 0.2)
      },
      { threshold: [0, 0.2, 0.4, 0.6, 0.8, 1] },
    )

    const target = document.querySelector("#hero-section")
    if (target) {
      observer.observe(target)
    }

    return () => {
      if (target) {
        observer.unobserve(target)
      }
    }
  }, [])

  return (
    <AnimatePresence>
      {!isMenuOpen && !hasMenuBeenOpened && isVisible && (
        <motion.div
          className="absolute right-2 top-14 w-40"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            className="relative"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          >
            <p className="text-yellow-300 text-2xl text-right" style={{ fontFamily: "Caveat, cursive" }}>
              Try it out! &nbsp; ↑
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

