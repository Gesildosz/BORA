"use client"

import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react'

type Theme = 'light' | 'dark'

interface ThemeContextType {
  theme: Theme
  toggleTheme: () => void
  isSplashing: boolean
  splashTheme: Theme | null
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { ReactNode: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light')
  const [isSplashing, setIsSplashing] = useState(false)
  const [splashTheme, setSplashTheme] = useState<Theme | null>(null)

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as Theme
    if (savedTheme) {
      setTheme(savedTheme)
    }
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = useCallback(() => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setSplashTheme(newTheme) // Set the theme for the splash
    setIsSplashing(true) // Start the splash animation

    // Allow splash animation to play before changing theme and hiding splash
    setTimeout(() => {
      setTheme(newTheme)
      setIsSplashing(false) // End the splash animation
      setSplashTheme(null) // Clear splash theme
    }, 300); // Duration of splash animation (0.3s from tailwind.config.ts)
  }, [theme])

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, isSplashing, splashTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useTheme deve ser usado dentro de um ThemeProvider')
  }
  return context
}
