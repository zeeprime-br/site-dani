"use client"

import { useEffect, useRef, useState } from "react"
import { TrendingUp, Clock, Heart, Shield } from "lucide-react"
import { CTAButton } from "@/components/cta-button"

const costItems = [
  { icon: TrendingUp, text: "Roupas maiores para esconder" },
  { icon: Clock, text: "Tratamentos ineficazes" },
  { icon: Heart, text: "Qualidade de vida perdida" },
  { icon: Shield, text: "Medicações para consequências" },
]

export function Investment() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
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

  // Animate through items
  useEffect(() => {
    if (!isVisible) return
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % costItems.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [isVisible])

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#473020] px-6 py-16 md:py-32 md:px-16 lg:px-32"
    >
      {/* Decorative Elements */}
      <div className="pointer-events-none absolute inset-0">
        {/* Large quote marks */}
        <div className="absolute -left-8 top-16 select-none font-serif text-[25rem] leading-none text-white/[0.02]">
          {'"'}
        </div>
        <div className="absolute -right-8 bottom-0 rotate-180 select-none font-serif text-[25rem] leading-none text-white/[0.02]">
          {'"'}
        </div>
        
        {/* Gradient orbs */}
        <div className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-[#C86B53]/10 blur-3xl" />
        <div className="absolute -right-32 bottom-1/4 h-80 w-80 rounded-full bg-[#5a3d2d] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          {/* Left Column - Main Content */}
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
            <div className="mb-8 inline-flex items-center gap-3">
              <span className="h-px w-12 bg-[#C86B53]" />
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C86B53]">Investimento</span>
            </div>
            
            <h2 className="mb-8 text-3xl font-semibold leading-tight tracking-tight text-[#FDFBF7] lg:text-5xl text-balance">
              Um investimento em saúde que se paga pela{" "}
              <span className="relative inline-block">
                <span className="relative z-10">liberdade.</span>
                <span className="absolute bottom-1 left-0 h-3 w-full bg-[#C86B53]/40" />
              </span>
            </h2>

            <p className="text-lg font-light leading-relaxed text-white/80 lg:text-xl">
              Qual é o custo real de viver com o metabolismo travado? Pense no gasto contínuo com roupas maiores para tentar esconder o corpo, nos inúmeros tratamentos estéticos ineficazes e nas dezenas de medicações para tratar as consequências do sobrepeso.
            </p>
            
            <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
              <p className="text-lg font-medium leading-relaxed text-white/90">
                O verdadeiro preço alto é continuar perdendo a sua qualidade de vida ano após ano.
              </p>
            </div>
          </div>

          {/* Right Column - Animated Cost Items */}
          <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
            <div className="space-y-4">
              {costItems.map((item, index) => (
                <div
                  key={index}
                  className={`group flex items-center gap-6 rounded-2xl p-6 transition-all duration-500 ${
                    activeIndex === index 
                      ? 'bg-[#C86B53] scale-105 shadow-xl shadow-[#C86B53]/30' 
                      : 'bg-white/5 hover:bg-white/10'
                  }`}
                >
                  <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl transition-all duration-500 ${
                    activeIndex === index ? 'bg-white/20' : 'bg-[#C86B53]/20'
                  }`}>
                    <item.icon className={`h-7 w-7 transition-colors duration-500 ${
                      activeIndex === index ? 'text-white' : 'text-[#C86B53]'
                    }`} strokeWidth={1.5} />
                  </div>
                  <span className={`text-lg font-medium transition-colors duration-500 ${
                    activeIndex === index ? 'text-white' : 'text-white/70'
                  }`}>
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Manifesto */}
        <div className={`mt-20 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-white/5 to-transparent p-10 backdrop-blur-sm">
            {/* Decorative line */}
            <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-[#C86B53] via-[#C86B53]/50 to-transparent" />
            
            <p className="text-center text-xl font-medium leading-relaxed text-white/90 lg:text-2xl">
              Este acompanhamento não é para quem busca {'"'}milagres{'"'} de internet ou atalhos temporários.{" "}
              <span className="text-[#C86B53]">
                É um projeto médico sério, estruturado com começo, meio e fim,
              </span>{" "}
              desenhado exclusivamente para mulheres que decidiram que chegou a hora de se priorizar de forma definitiva.
            </p>
          </div>
        </div>

        {/* CTA Button */}
        <div className={`mt-16 flex justify-center transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <CTAButton variant="light" size="lg" />
        </div>
      </div>
    </section>
  )
}
