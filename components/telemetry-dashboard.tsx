"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Gauge, Clock, Fuel, MapPin, GaugeIcon as Speedometer, Car } from 'lucide-react'
import { TelemetryData, Vehicle } from '@/types/vehicle'
import { cn } from '@/lib/utils'
import { useMemo } from 'react'

interface TelemetryDashboardProps {
  telemetryData: TelemetryData[]
  vehicles: Vehicle[] // Para obter a placa do veículo
}

export function TelemetryDashboard({ telemetryData, vehicles }: TelemetryDashboardProps) {
  const vehicleMap = useMemo(() => {
    return new Map(vehicles.map(v => [v.id, v]));
  }, [vehicles]);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-foreground">Monitoramento de Telemetria (Simulado)</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {telemetryData.map((data) => {
          const vehicle = vehicleMap.get(data.vehicleId);
          if (!vehicle) return null;

          const isMoving = data.currentSpeed > 0;
          const fuelColor = data.fuelLevel < 20 ? "text-red-500" : data.fuelLevel < 50 ? "text-yellow-500" : "text-green-500";

          return (
            <Card key={data.vehicleId} className="shadow-md transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-lg font-bold text-foreground flex items-center gap-2">
                  <Car className="h-5 w-5 text-primary" />
                  {vehicle.placa}
                </CardTitle>
                <span className={cn("px-2 py-1 rounded-full text-xs font-medium", isMoving ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200" : "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200")}>
                  {isMoving ? 'Em Movimento' : 'Parado'}
                </span>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-foreground">
                  <Speedometer className="h-4 w-4 text-muted-foreground" />
                  <p className="text-sm">Velocidade Atual: <span className="font-semibold">{data.currentSpeed} km/h</span></p>
                </div>
                <div className="flex items-center gap-2 text-foreground">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <p className="text-sm">Tempo Ocioso Hoje: <span className="font-semibold">{data.idleTimeToday} min</span></p>
                </div>
                <div className="flex items-center gap-2 text-foreground">
                  <Fuel className={cn("h-4 w-4", fuelColor)} />
                  <p className="text-sm">Nível de Combustível: <span className={cn("font-semibold", fuelColor)}>{data.fuelLevel}%</span></p>
                </div>
                <div className="flex items-center gap-2 text-foreground">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <p className="text-sm">Localização: <span className="font-semibold">{data.approximateLocation}</span></p>
                </div>
              </CardContent>
            </Card>
          );
        })}
        {telemetryData.length === 0 && (
          <p className="col-span-full text-center text-muted-foreground py-8">Nenhum dado de telemetria simulado disponível.</p>
        )}
      </div>

      <h3 className="text-xl font-bold mt-8 text-foreground">Visão Geral da Frota</h3>
      <div className="w-full overflow-auto rounded-lg shadow-md border animate-fade-in-slow">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="font-semibold text-foreground">Placa</TableHead>
              <TableHead className="font-semibold text-foreground">Status</TableHead>
              <TableHead className="font-semibold text-foreground">Velocidade Atual</TableHead>
              <TableHead className="font-semibold text-foreground">Tempo Ocioso</TableHead>
              <TableHead className="font-semibold text-foreground">Combustível</TableHead>
              <TableHead className="font-semibold text-foreground">Localização</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {telemetryData.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                  Nenhum dado de telemetria para exibir.
                </TableCell>
              </TableRow>
            ) : (
              telemetryData.map((data, index) => {
                const vehicle = vehicleMap.get(data.vehicleId);
                if (!vehicle) return null;
                const isMoving = data.currentSpeed > 0;
                const fuelColor = data.fuelLevel < 20 ? "text-red-500" : data.fuelLevel < 50 ? "text-yellow-500" : "text-green-500";

                return (
                  <TableRow key={data.vehicleId} className={cn("transition-colors duration-200", index % 2 === 0 ? "bg-background" : "bg-card", "hover:bg-muted")}>
                    <TableCell className="text-foreground">{vehicle.placa}</TableCell>
                    <TableCell className="text-foreground">
                      <span className={cn("px-2 py-1 rounded-full text-xs font-medium", isMoving ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200" : "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200")}>
                        {isMoving ? 'Em Movimento' : 'Parado'}
                      </span>
                    </TableCell>
                    <TableCell className="text-foreground">{data.currentSpeed} km/h</TableCell>
                    <TableCell className="text-foreground">{data.idleTimeToday} min</TableCell>
                    <TableCell className={cn("font-semibold", fuelColor)}>{data.fuelLevel}%</TableCell>
                    <TableCell className="text-foreground">{data.approximateLocation}</TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
