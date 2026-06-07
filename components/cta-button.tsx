"use client"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface CTAButtonProps {
  className?: string
  size?: "default" | "lg"
  variant?: "default" | "light"
}

export function CTAButton({ className, size = "default", variant = "default" }: CTAButtonProps) {
  const handleClick = () => {
    window.open("https://wa.me/5521993563346?text=Oi,%20dra.%20Dani!%20Vim%20pelo%20site%20e%20quero%20agendar%20uma%20consulta", "_blank")
  }

  const isLight = variant === "light"
  const isLarge = size === "lg"

  return (
    <Button
      onClick={handleClick}
      className={cn(
        "group relative overflow-hidden rounded-full font-bold uppercase tracking-wider transition-all duration-500",
        "hover:scale-105 hover:shadow-2xl",
        isLight 
          ? "bg-white text-[#2D2B2A] shadow-lg shadow-white/20 hover:bg-white hover:shadow-white/30" 
          : "bg-[#25D366] text-white shadow-lg shadow-[#25D366]/40 hover:bg-[#20BA5C] hover:shadow-[#25D366]/50",
        isLarge
          ? "h-auto w-full sm:w-auto px-8 py-5 text-sm md:px-12 md:py-7 md:text-base lg:px-14 lg:py-8 lg:text-lg"
          : "h-auto w-full sm:w-auto px-8 py-5 text-sm md:px-10 md:py-6 md:text-base",
        className
      )}
    >
      {/* Continuous subtle pulse animation (always active) */}
      <span className={cn(
        "absolute inset-0 animate-pulse rounded-full",
        isLight ? "bg-[#C86B53]/10" : "bg-white/10"
      )} />
      
      {/* Animated shine effect on hover */}
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full" />
      
      {/* Continuous rotating glow border */}
      <span className={cn(
        "absolute -inset-0.5 -z-10 rounded-full opacity-60",
        isLight 
          ? "bg-gradient-to-r from-[#C86B53] via-white to-[#C86B53] animate-[spin_3s_linear_infinite]" 
          : "bg-gradient-to-r from-[#25D366] via-[#4AE07A] to-[#25D366] animate-[spin_3s_linear_infinite]"
      )} style={{ backgroundSize: '200% 200%', animation: 'gradient-shift 2s ease infinite' }} />
      
      {/* Inner background to cover the rotating border */}
      <span className={cn(
        "absolute inset-0 rounded-full",
        isLight ? "bg-white" : "bg-[#25D366]"
      )} />
      
      {/* Pulsing outer glow */}
      <span className={cn(
        "pointer-events-none absolute -inset-1 -z-20 rounded-full blur-md",
        isLight 
          ? "bg-[#C86B53]/30 animate-[pulse_2s_ease-in-out_infinite]" 
          : "bg-[#25D366]/50 animate-[pulse_2s_ease-in-out_infinite]"
      )} />
      
      {/* Content */}
      <span className="relative z-10 flex items-center gap-3">
        <svg className={cn("transition-transform duration-300 group-hover:scale-110", isLarge ? "h-7 w-7" : "h-6 w-6")} fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        <span>Agendar Consulta Particular</span>
      </span>
    </Button>
  )
}
