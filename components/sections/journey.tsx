"use client"

import { useEffect, useRef, useState } from "react"
import { ClipboardList, Microscope, Sparkles } from "lucide-react"
import { CTAButton } from "@/components/cta-button"

const steps = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Reserva e Anamnese Profunda",
    description: "Ao agendar o seu horário, você recebe um link confidencial. A sua história e as suas tentativas anteriores formam o mapa que a Dra. Danielle estudará detalhadamente para desenhar a sua estratégia antes mesmo do nosso primeiro encontro."
  },
  {
    number: "02",
    icon: Microscope,
    title: "O Mapeamento Metabólico",
    description: "Na sua consulta — que pode ser presencial na Barra da Tijuca ou através da nossa Telemedicina Premium — realizamos o seu diagnóstico corporal e metabólico completo para descobrir o que está travando o seu corpo."
  },
  {
    number: "03",
    icon: Sparkles,
    title: "O Protocolo e Acompanhamento",
    description: "Você inicia o seu projeto 100% personalizado. Você recebe a prescrição exata, o suporte contínuo da nossa equipe multidisciplinar e, se indicado, a medicação injetável já inclusa no seu planejamento até o momento da sua alta."
  }
]

export function Journey() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeStep, setActiveStep] = useState(0)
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

  // Auto-advance steps
  useEffect(() => {
    if (!isVisible) return
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [isVisible])

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-white px-6 py-28 md:px-16 lg:px-32"
    >
      {/* Decorative Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-64 top-0 h-[500px] w-[500px] rounded-full bg-[#C86B53]/5 blur-3xl" />
        <div className="absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-[#FDFBF7] blur-3xl" />
      </div>

      {/* Header */}
      <div className={`relative mx-auto mb-20 max-w-3xl text-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="mb-6 inline-flex items-center gap-3">
          <span className="h-px w-12 bg-[#C86B53]" />
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C86B53]">Sua Jornada</span>
          <span className="h-px w-12 bg-[#C86B53]" />
        </div>
        <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[#2D2B2A] lg:text-5xl text-balance">
          Como funciona o seu caminho para a transformação definitiva.
        </h2>
      </div>

      {/* Journey Steps - Horizontal Timeline */}
      <div className="relative mx-auto max-w-6xl">
        {/* Connecting Line */}
        <div className="absolute left-0 right-0 top-[60px] hidden h-0.5 md:block">
          <div className="h-full w-full bg-[#E8E0D8]" />
          <div 
            className="absolute left-0 top-0 h-full bg-[#C86B53] transition-all duration-1000"
            style={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
          />
        </div>

        <div className="relative grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-12">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className={`group cursor-pointer transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: isVisible ? `${400 + index * 200}ms` : '0ms' }}
              onMouseEnter={() => setActiveStep(index)}
              onClick={() => setActiveStep(index)}
            >
              {/* Step Circle with Icon */}
              <div className="relative mb-8 flex justify-center">
                <div className={`relative z-10 flex h-28 w-28 items-center justify-center rounded-full border-2 transition-all duration-500 ${
                  activeStep === index 
                    ? 'border-[#C86B53] bg-[#C86B53] scale-110 shadow-xl shadow-[#C86B53]/30' 
                    : 'border-[#E8E0D8] bg-white group-hover:border-[#C86B53]/50 group-hover:shadow-lg'
                }`}>
                  <step.icon 
                    className={`h-10 w-10 transition-colors duration-500 ${
                      activeStep === index ? 'text-white' : 'text-[#C86B53]'
                    }`} 
                    strokeWidth={1.5} 
                  />
                  
                  {/* Step Number Badge */}
                  <div className={`absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-all duration-500 ${
                    activeStep === index 
                      ? 'bg-[#2D2B2A] text-white' 
                      : 'bg-[#FDFBF7] text-[#C86B53] border border-[#E8E0D8]'
                  }`}>
                    {step.number}
                  </div>
                </div>
              </div>

              {/* Content Card */}
              <div className={`rounded-2xl p-6 text-center transition-all duration-500 ${
                activeStep === index 
                  ? 'bg-[#FDFBF7] shadow-lg' 
                  : 'bg-transparent'
              }`}>
                <h3 className={`mb-4 text-xl font-semibold transition-colors duration-300 ${
                  activeStep === index ? 'text-[#C86B53]' : 'text-[#2D2B2A]'
                }`}>
                  {step.title}
                </h3>

                <p className="text-base font-light leading-relaxed text-[#5A5856]">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Progress Dots */}
        <div className="mt-10 flex justify-center gap-3 md:hidden">
          {steps.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveStep(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeStep === index ? 'w-8 bg-[#C86B53]' : 'w-2 bg-[#E8E0D8]'
              }`}
              aria-label={`Ver passo ${index + 1}`}
            />
          ))}
        </div>

        {/* CTA Button */}
        <div className={`mt-16 flex justify-center transition-all duration-700 delay-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <CTAButton />
        </div>
      </div>
    </section>
  )
}
