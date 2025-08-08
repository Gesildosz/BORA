"use client"

import React, { useState, useMemo } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useAuth } from "@/contexts/auth-context"
import { ShieldCheck, Info, UserIcon, Clock, CalendarDays, Activity, Search, Users, TrendingUp } from 'lucide-react'
import { format, formatDistanceToNow, isWithinInterval, subHours } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { cn } from '@/lib/utils'
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge" // Importar Badge

export function UserProductivityDashboard() {
  const { user: currentUser, allUsers } = useAuth()

  const [searchTerm, setSearchTerm] = useState('')
  const [filterRole, setFilterRole] = useState('all')

  if (currentUser?.role !== 'admin') {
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

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'admin': return 'Administrador'
      case 'operator': return 'Operador'
      default: return role
    }
  }

  // Função para formatar a data de forma relativa
  const formatRelativeTime = (date: Date | undefined) => {
    if (!date) return 'Nunca';
    return formatDistanceToNow(date, { addSuffix: true, locale: ptBR });
  };

  // Função para verificar se a atividade é recente (últimos 30 minutos)
  const isRecentActivity = (date: Date | undefined) => {
    if (!date) return false;
    const thirtyMinutesAgo = subHours(new Date(), 0.5); // 30 minutos atrás
    return isWithinInterval(date, { start: thirtyMinutesAgo, end: new Date() });
  };

  const filteredUsers = useMemo(() => {
    let filtered = allUsers;

    if (searchTerm) {
      const lowerCaseSearchTerm = searchTerm.toLowerCase();
      filtered = filtered.filter(user =>
        user.name.toLowerCase().includes(lowerCaseSearchTerm) ||
        user.email.toLowerCase().includes(lowerCaseSearchTerm) ||
        user.role.toLowerCase().includes(lowerCaseSearchTerm)
      );
    }

    if (filterRole !== 'all') {
      filtered = filtered.filter(user => user.role === filterRole);
    }

    return filtered;
  }, [allUsers, searchTerm, filterRole]);

  // Métricas de resumo
  const totalUsers = allUsers.length;
  const activeUsersLast24h = allUsers.filter(user => {
    if (!user.lastActivity) return false;
    const twentyFourHoursAgo = subHours(new Date(), 24);
    return isWithinInterval(user.lastActivity, { start: twentyFourHoursAgo, end: new Date() });
  }).length;

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-3xl font-bold text-foreground flex items-center gap-3">
          <Activity className="h-8 w-8 text-primary" />
          Produtividade de Usuários
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground mb-6">
          Visualize as atividades e o status dos usuários no sistema.
        </p>

        {/* Seção de Resumo */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <Card className="bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-800 dark:text-blue-200">Total de Usuários</CardTitle>
              <Users className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-900 dark:text-blue-100">{totalUsers}</div>
              <p className="text-xs text-blue-700 dark:text-blue-300">Usuários registrados no sistema</p>
            </CardContent>
          </Card>

          <Card className="bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-green-800 dark:text-green-200">Usuários Ativos (24h)</CardTitle>
              <TrendingUp className="h-5 w-5 text-green-600 dark:text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-900 dark:text-green-100">{activeUsersLast24h}</div>
              <p className="text-xs text-green-700 dark:text-green-300">Atividade na última 24 horas</p>
            </CardContent>
          </Card>
        </div>

        {/* Filtros e Pesquisa */}
        <div className="flex flex-col md:flex-row gap-4 mb-6 items-center">
          <div className="relative w-full md:max-w-sm">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Pesquisar por nome, email ou perfil..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={filterRole} onValueChange={setFilterRole}>
            <SelectTrigger className="w-full md:w-[180px]">
              <SelectValue placeholder="Filtrar por Perfil" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos os Perfis</SelectItem>
              {['admin', 'operator'].map(role => (
                <SelectItem key={role} value={role}>{getRoleLabel(role)}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {(searchTerm || filterRole !== 'all') && (
            <Button variant="outline" onClick={() => { setSearchTerm(''); setFilterRole('all'); }}>
              Limpar Filtros
            </Button>
          )}
        </div>

        <div className="w-full overflow-auto rounded-lg shadow-md border animate-fade-in-slow">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="font-semibold text-foreground">
                  <UserIcon className="inline-block mr-2 h-4 w-4" /> Nome
                </TableHead>
                <TableHead className="font-semibold text-foreground">Email</TableHead>
                <TableHead className="font-semibold text-foreground">Perfil</TableHead>
                <TableHead className="font-semibold text-foreground">
                  <CalendarDays className="inline-block mr-2 h-4 w-4" /> Criado Em
                </TableHead>
                <TableHead className="font-semibold text-foreground">
                  <Clock className="inline-block mr-2 h-4 w-4" /> Último Login
                </TableHead>
                <TableHead className="font-semibold text-foreground">
                  <Activity className="inline-block mr-2 h-4 w-4" /> Última Atividade
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                    Nenhum usuário encontrado com os critérios de pesquisa/filtro.
                  </TableCell>
                </TableRow>
              ) : (
                filteredUsers.map((user, index) => (
                  <TableRow key={user.id} className={cn("transition-colors duration-200", index % 2 === 0 ? "bg-background" : "bg-card", "hover:bg-muted")}>
                    <TableCell className="text-foreground flex items-center gap-2">
                      {isRecentActivity(user.lastActivity) && (
                        <Badge className="h-2 w-2 p-0 rounded-full bg-green-500 animate-pulse" title="Ativo Recentemente" />
                      )}
                      {user.name}
                    </TableCell>
                    <TableCell className="text-foreground">{user.email}</TableCell>
                    <TableCell className="text-foreground">{getRoleLabel(user.role)}</TableCell>
                    <TableCell className="text-foreground">{format(user.createdAt, "dd/MM/yyyy HH:mm", { locale: ptBR })}</TableCell>
                    <TableCell className="text-foreground">{formatRelativeTime(user.lastLogin)}</TableCell>
                    <TableCell className="text-foreground">{formatRelativeTime(user.lastActivity)}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
