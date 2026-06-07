"use client"

import { useEffect, useRef, useState } from "react"
import { CTAButton } from "@/components/cta-button"

export function PainSection() {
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
      className="relative overflow-hidden bg-[#FDFBF7] px-6 py-20 md:px-16 md:py-24 lg:px-32"
    >
      {/* Decorative Elements */}
      <div className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-[#C86B53]/5 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-1/4 h-80 w-80 rounded-full bg-[#C86B53]/5 blur-3xl" />
      
      {/* Large decorative quote */}
      <div className="pointer-events-none absolute right-8 top-16 select-none font-serif text-[20rem] leading-none text-[#C86B53]/[0.03] md:right-16 lg:right-32">
        {'"'}
      </div>

      <div className="relative mx-auto max-w-7xl">
        {/* Main Headline - Full width, centered */}
        <div className={`mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <h2 className="mx-auto max-w-4xl text-center font-serif text-4xl font-normal leading-tight tracking-tight text-[#2D2B2A] md:text-5xl lg:text-6xl text-balance">
            O peso que você carrega{" "}
            <span className="relative inline-block">
              <span className="relative z-10">não é apenas físico.</span>
              <span className="absolute bottom-2 left-0 -z-0 h-3 w-full bg-[#C86B53]/20" />
            </span>
          </h2>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 gap-16 md:grid-cols-2">
          {/* Left Column - Pain Points */}
          <div className={`space-y-8 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            <div className="relative pl-8">
              <div className="absolute left-0 top-0 h-full w-1 rounded-full bg-gradient-to-b from-[#C86B53] to-[#C86B53]/20" />
              <p className="text-lg leading-relaxed text-[#4A4846] lg:text-xl">
                Você já tentou de tudo e, após cada tentativa frustrada, vinha a mesma dúvida silenciosa:{" "}
                <em className="font-medium text-[#2D2B2A]">{'"'}será que o problema sou eu?{'"'}</em>
              </p>
            </div>

            <div className="relative pl-8">
              <div className="absolute left-0 top-0 h-full w-1 rounded-full bg-gradient-to-b from-[#C86B53]/60 to-[#C86B53]/10" />
              <p className="text-lg leading-relaxed text-[#4A4846] lg:text-xl">
                O efeito sanfona é muito mais do que um número na balança. É uma ferida na sua confiança que se abre toda vez que uma roupa favorita deixa de servir, ou quando você evita um convite para sair simplesmente por não se reconhecer mais no espelho.
              </p>
            </div>

            <div className="relative pl-8">
              <div className="absolute left-0 top-0 h-full w-1 rounded-full bg-gradient-to-b from-[#C86B53]/40 to-transparent" />
              <p className="text-lg leading-relaxed text-[#4A4846] lg:text-xl">
                É carregar uma exaustão diária que faz você se sentir invisível na sua própria vida.
              </p>
            </div>
          </div>

          {/* Right Column - Validation & Solution */}
          <div className={`space-y-8 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            {/* Validation Card */}
            <div className="group relative overflow-hidden rounded-3xl bg-white p-6 md:p-10 shadow-xl shadow-[#C86B53]/5 transition-all duration-500 hover:shadow-2xl hover:shadow-[#C86B53]/10">
              {/* Accent corner */}
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#C86B53]/10 transition-transform duration-500 group-hover:scale-150" />
              
              <div className="relative">
                <div className="mb-4 inline-flex items-center gap-2">
                  <span className="h-px w-8 bg-[#C86B53]" />
                  <span className="text-sm font-semibold uppercase tracking-widest text-[#C86B53]">A verdade</span>
                </div>
                <p className="text-2xl font-semibold leading-tight text-[#2D2B2A] lg:text-3xl">
                  A culpa definitivamente<br />
                  <span className="text-[#C86B53]">não é sua.</span>
                </p>
              </div>
            </div>

            {/* Solution Text */}
            <div className="rounded-2xl border border-[#E8E0D8] bg-white/50 p-8 backdrop-blur-sm">
              <p className="text-lg leading-relaxed text-[#4A4846] lg:text-xl">
                O problema não é falta de esforço ou de força de vontade.{" "}
                <span className="font-medium text-[#2D2B2A]">
                  A verdadeira raiz da sua frustração é tentar emagrecer sem um plano que considere o seu metabolismo, os seus hormônios e o seu estilo de vida.
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className={`mt-16 flex justify-center transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <CTAButton />
        </div>
      </div>
    </section>
  )
}
