"use client"

import { useEffect, useRef, useState } from "react"
import { Target, Sparkles, Shield } from "lucide-react"
import { CTAButton } from "@/components/cta-button"

const pillars = [
  {
    icon: Target,
    title: "Mapeamento de Precisão",
    description: "Não trabalhamos com \"dietas de gaveta\". Usamos Bioimpedância de alta precisão e análise profunda de exames para descobrir exatamente onde a sua biologia está travada antes de darmos o primeiro passo."
  },
  {
    icon: Sparkles,
    title: "Tecnologia Injetável Inteligente",
    description: "Utilizamos o que há de mais moderno na medicina (como a Tirzepatida) para silenciar a sua compulsão, regular a saciedade e obrigar o metabolismo a queimar gordura de forma leve, sem o sofrimento das abordagens restritivas antigas."
  },
  {
    icon: Shield,
    title: "Desmame, Proteção Muscular e Rede de Apoio",
    description: "O nosso objetivo não é que você dependa de medicações para sempre. Com o suporte diário e contínuo da nossa equipe multidisciplinar, construímos a sua musculatura e ajustamos a sua base hormonal para que você sustente o seu novo peso com autonomia após a alta médica."
  }
]

export function Pillars() {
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
      className="bg-white px-6 py-24 md:px-16 lg:px-32"
    >
      {/* Header */}
      <div className={`mx-auto mb-16 max-w-3xl text-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[#2D2B2A] lg:text-4xl text-balance">
          Por que este será o seu último esforço? Conheça os 3 pilares do nosso método.
        </h2>
      </div>

      {/* Pillars Grid */}
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
        {pillars.map((pillar, index) => (
          <div
            key={pillar.title}
            className={`group rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            style={{ transitionDelay: isVisible ? `${200 + index * 200}ms` : '0ms' }}
          >
            {/* Icon */}
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#C86B53]/10 transition-colors duration-300 group-hover:bg-[#C86B53]/20">
              <pillar.icon className="h-8 w-8 text-[#C86B53]" strokeWidth={1.5} />
            </div>

            {/* Title */}
            <h3 className="mb-4 text-xl font-semibold text-[#2D2B2A]">
              {pillar.title}
            </h3>

            {/* Description */}
            <p className="text-base font-light leading-relaxed text-[#5A5856]">
              {pillar.description}
            </p>
          </div>
        ))}
      </div>

      {/* CTA Button */}
      <div className={`mt-16 flex justify-center transition-all duration-700 delay-800 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <CTAButton />
      </div>
    </section>
  )
}
