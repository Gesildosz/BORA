"use client"

import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useAuth } from '@/contexts/auth-context'
import { User, Lock } from 'lucide-react'
import Image from 'next/image'

interface LoginFormProps {
  onLoginSuccess: () => void;
}

export function LoginForm({ onLoginSuccess }: LoginFormProps) {
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const success = await login(email, password)
      if (success) {
        onLoginSuccess();
      } else {
        setError('Email ou senha incorretos')
      }
    } catch (err) {
      setError('Erro ao fazer login. Tente novamente.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <Image
        src="/images/background-login.png"
        alt="Login Background"
        fill
        objectFit="cover"
        className="z-0"
        priority
      />

      <Card className="w-11/12 max-w-sm sm:max-w-md shadow-2xl z-10 animate-slide-up-and-fade">
        <CardHeader className="text-center pb-2">
          <div className="flex justify-center mb-4">
            <div className="p-1 bg-primary rounded-full overflow-hidden">
              <Image
                src="/images/jbs-logo.png"
                alt="JBS Logo"
                width={64}
                height={64}
                className="rounded-full object-cover"
              />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold text-foreground">Sistema de Gestão de Veículos</CardTitle>
          <p className="text-muted-foreground">Entre com suas credenciais</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-foreground">Email</Label>
              <div className="relative">
                <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-foreground">Senha</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            <Button type="submit" className="w-full bg-primary hover:bg-primary/90" disabled={isLoading}>
              {isLoading ? 'Entrando...' : 'Entrar'}
            </Button>
          </form>
          <div className="mt-6 text-sm text-muted-foreground text-foreground">
            <p className="font-semibold mb-2">Usuários de demonstração:</p>
            <div className="space-y-1 text-xs">
              <p><strong>Administrador:</strong> GesildoADM@gmail.com</p>
              <p><strong>Senha:</strong> 3360</p>
              <p><strong>Operador:</strong> isac@gmail.com</p>
              <p><strong>Senha:</strong> 3360</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
