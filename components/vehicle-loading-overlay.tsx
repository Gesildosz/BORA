"use client"

import { Loader2, CheckCircle } from 'lucide-react' // Importar CheckCircle
import { useEffect, useState } from 'react' // Importar useState

interface VehicleLoadingOverlayProps {
  isVisible: boolean
  onAnimationEnd: () => void // Nova prop para notificar o fim da animação
}

export function VehicleLoadingOverlay({ isVisible, onAnimationEnd }: VehicleLoadingOverlayProps) {
  const [showCheckmark, setShowCheckmark] = useState(false);

  useEffect(() => {
    if (isVisible) {
      // Inicia o loader
      setShowCheckmark(false);
      const loadingDuration = 1500; // Tempo para o "processando dados"
      const checkmarkDuration = 500; // Tempo para o checkmark aparecer e sumir

      const loadingTimer = setTimeout(() => {
        setShowCheckmark(true); // Mostra o checkmark após o tempo de carregamento
      }, loadingDuration);

      const totalAnimationDuration = loadingDuration + checkmarkDuration;
      const endTimer = setTimeout(() => {
        onAnimationEnd(); // Notifica o componente pai que a animação terminou
      }, totalAnimationDuration);

      return () => {
        clearTimeout(loadingTimer);
        clearTimeout(endTimer);
      };
    }
  }, [isVisible, onAnimationEnd]);

  if (!isVisible) return null

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-background/90 backdrop-blur-sm animate-fade-in">
      {showCheckmark ? (
        <div className="flex flex-col items-center justify-center animate-scale-in-out"> {/* Nova animação para o checkmark */}
          <CheckCircle className="h-24 w-24 text-green-500" /> {/* Ícone de OK */}
          <span className="mt-4 text-xl font-semibold text-foreground">Concluído!</span>
        </div>
      ) : (
        <>
          <div className="flex items-center gap-2 text-lg font-semibold text-foreground">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span>Processando dados do veículo...</span>
          </div>
          <p className="text-sm text-muted-foreground mt-2">Por favor, aguarde.</p>
        </>
      )}
    </div>
  )
}
