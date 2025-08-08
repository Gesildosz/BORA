'use client'

import { useEffect, useState } from 'react'

interface ThemeSplashProps {
  isVisible: boolean
  theme: 'light' | 'dark' | null
}

export function ThemeSplash({ isVisible, theme }: ThemeSplashProps) {
  const [animateOut, setAnimateOut] = useState(false)

  useEffect(() => {
    if (isVisible) {
      setAnimateOut(false)
    } else {
      // Start animate-out when no longer visible, but allow a brief delay
      // to ensure the splash-in animation completes before starting splash-out
      const timer = setTimeout(() => {
        setAnimateOut(true)
      }, 50); // Small delay to ensure splash-in finishes
      return () => clearTimeout(timer);
    }
  }, [isVisible])

  if (!isVisible && animateOut === false) return null; // Don't render if not visible and not animating out

  const backgroundColorClass = theme === 'dark' ? 'bg-black' : 'bg-white'
  const animationClass = isVisible && !animateOut ? 'animate-splash-in' : 'animate-splash-out'

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center pointer-events-none ${backgroundColorClass} ${animationClass}`}
      aria-hidden={!isVisible}
    >
      {/* You can add an icon or text here if desired, e.g., a sun/moon icon */}
    </div>
  )
}
