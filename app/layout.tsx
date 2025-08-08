import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { AuthProvider } from '@/contexts/auth-context'
import { ThemeProvider, useTheme } from '@/contexts/theme-context' // Importar useTheme
import { NotificationProvider } from '@/contexts/notification-context'
import { Toaster } from 'react-hot-toast'
import { ThemeSplash } from '@/components/theme-splash' // Importar ThemeSplash

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Sistema de Gestão de Veículos',
  description: 'Sistema completo para gestão de veículos, docas e operações logísticas',
    generator: 'v0.dev'
}

// Componente Wrapper para usar useTheme
function ThemeWrapper({ children }: { children: React.ReactNode }) {
  const { isSplashing, splashTheme } = useTheme();
  return (
    <>
      {children}
      <ThemeSplash isVisible={isSplashing} theme={splashTheme} />
    </>
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <ThemeProvider>
          <AuthProvider>
            <NotificationProvider>
              <ThemeWrapper> {/* Envolver children com ThemeWrapper */}
                {children}
              </ThemeWrapper>
              <Toaster />
            </NotificationProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
