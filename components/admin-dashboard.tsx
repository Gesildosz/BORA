"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { UserManagementDashboard } from "./user-management-dashboard"
import { useAuth } from "@/contexts/auth-context"
import { ShieldCheck, Info } from 'lucide-react'

export function AdminDashboard() {
  const { user } = useAuth()

  if (user?.role !== 'admin') {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-foreground flex items-center gap-2">
            <ShieldCheck className="h-6 w-6 text-red-500" />
            Acesso Negado
          </CardTitle>
        </CardHeader>
        <CardContent className="py-8 text-center text-muted-foreground">
          <Info className="h-12 w-12 mx-auto mb-4 text-red-400" />
          <p className="text-lg">Você não tem permissão para acessar esta área.</p>
          <p className="text-sm mt-2">Apenas usuários com perfil de Administrador podem visualizar esta página.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-foreground flex items-center gap-3">
            <ShieldCheck className="h-8 w-8 text-primary" />
            Painel de Administração
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Bem-vindo ao painel de administração. Aqui você pode gerenciar usuários, configurações do sistema e acessar ferramentas exclusivas.
          </p>
        </CardContent>
      </Card>

      {/* Inclui o componente de Gestão de Usuários */}
      <UserManagementDashboard />

      {/* Você pode adicionar mais seções administrativas aqui no futuro */}
      {/* Exemplo: */}
      {/* <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-foreground">Configurações do Sistema</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Gerencie configurações globais do aplicativo.</p>
        </CardContent>
      </Card> */}
    </div>
  )
}
