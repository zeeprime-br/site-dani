"use client"

import { useEffect, useRef, useState } from "react"
import { CTAButton } from "@/components/cta-button"

export function FinalCTA() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#C86B53] px-6 py-16 md:py-32 md:px-16 lg:px-32"
    >
      {/* Decorative pattern */}
      <div className="pointer-events-none absolute inset-0 opacity-10">
        <div className="h-full w-full" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '32px 32px'
        }} />
      </div>

      {/* Gradient overlays */}
      <div className="pointer-events-none absolute -left-32 top-0 h-full w-64 bg-gradient-to-r from-[#B55B4B] to-transparent" />
      <div className="pointer-events-none absolute -right-32 top-0 h-full w-64 bg-gradient-to-l from-[#B55B4B] to-transparent" />

      <div className={`relative mx-auto flex max-w-3xl flex-col items-center text-center transition-all duration-1000 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
        {/* Badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 backdrop-blur-sm">
          <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
          <span className="text-sm font-medium uppercase tracking-widest text-white/90">Vagas Limitadas</span>
        </div>

        <h2 className="mb-8 text-4xl font-semibold leading-tight tracking-tight text-white lg:text-5xl text-balance">
          Assuma o controle da sua biologia hoje.
        </h2>

        <p className="mb-12 text-lg font-light leading-relaxed text-white/90 lg:text-xl">
          As vagas para novos acompanhamentos mensais são estritamente limitadas para garantir que cada paciente receba atenção absoluta e um suporte médico verdadeiramente individualizado. A sua saúde não pode mais esperar.
        </p>

        <CTAButton variant="light" size="lg" />
      </div>
    </section>
  )
}
