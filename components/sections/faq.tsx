"use client"

import { useEffect, useRef, useState } from "react"
import { Plus, Minus } from "lucide-react"
import { CTAButton } from "@/components/cta-button"

const faqs = [
  {
    question: "Vou depender de medicação para sempre?",
    answer: "Absolutamente não. O nosso protocolo é estruturado com começo, meio e fim. A medicação é uma ferramenta temporária para silenciar a compulsão e ajustar o seu metabolismo. O nosso foco é o \"desmame inteligente\", onde preparamos o seu corpo e a sua musculatura para que você sustente o seu novo peso com total autonomia após a alta médica."
  },
  {
    question: "Vocês atendem convênio médico?",
    answer: "Realizamos apenas atendimentos particulares para garantir que a Dra. Danielle dedique o tempo e a atenção que o seu caso realmente merece. No entanto, emitimos a Nota Fiscal completa de todos os procedimentos para que você possa solicitar o reembolso da consulta junto ao seu convênio."
  },
  {
    question: "Moro fora do Rio de Janeiro. Posso realizar o tratamento?",
    answer: "Com certeza. Possuímos uma estrutura de Telemedicina Premium, onde a consulta mantém o mesmo rigor, tempo e cuidado do atendimento presencial. Além disso, enviamos o suporte necessário diretamente para o seu endereço com total segurança."
  },
  {
    question: "O Protocolo inclui acompanhamento nutricional?",
    answer: "Sim. Os nossos protocolos são projetos completos e multidisciplinares. Dependendo do plano desenhado para você, já estão inclusos os retornos médicos, o suporte nutricional e o acompanhamento próximo da nossa equipe para garantir o seu resultado."
  }
]

export function FAQ() {
  const [isVisible, setIsVisible] = useState(false)
  const [openIndex, setOpenIndex] = useState<number | null>(0)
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
      className="relative overflow-hidden bg-[#FDFBF7] px-6 py-28 md:px-16 lg:px-32"
    >
      {/* Decorative Elements */}
      <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-[#C86B53]/5 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-[#C86B53]/5 blur-3xl" />

      <div className={`relative mx-auto max-w-5xl transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        {/* Header */}
        <div className="mb-16 text-center">
          <div className="mb-6 inline-flex items-center gap-3">
            <span className="h-px w-12 bg-[#C86B53]" />
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C86B53]">FAQ</span>
            <span className="h-px w-12 bg-[#C86B53]" />
          </div>
          <h2 className="text-3xl font-semibold text-[#2D2B2A] lg:text-5xl">
            Tudo o que você precisa saber.
          </h2>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`group overflow-hidden rounded-2xl transition-all duration-500 ${
                openIndex === index 
                  ? 'bg-white shadow-xl shadow-[#C86B53]/10' 
                  : 'bg-white/50 hover:bg-white hover:shadow-lg'
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex w-full items-center justify-between gap-6 p-6 text-left md:p-8"
              >
                <div className="flex items-center gap-4">
                  {/* Number Badge */}
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-all duration-300 ${
                    openIndex === index 
                      ? 'bg-[#C86B53] text-white' 
                      : 'bg-[#C86B53]/10 text-[#C86B53]'
                  }`}>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  
                  <span className={`text-lg font-semibold transition-colors duration-300 md:text-xl ${
                    openIndex === index ? 'text-[#C86B53]' : 'text-[#2D2B2A]'
                  }`}>
                    {faq.question}
                  </span>
                </div>
                
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                  openIndex === index 
                    ? 'bg-[#C86B53] text-white rotate-0' 
                    : 'bg-[#E8E0D8] text-[#5A5856]'
                }`}>
                  {openIndex === index ? (
                    <Minus className="h-5 w-5" strokeWidth={2} />
                  ) : (
                    <Plus className="h-5 w-5" strokeWidth={2} />
                  )}
                </div>
              </button>
              
              <div
                className={`grid transition-all duration-500 ease-in-out ${
                  openIndex === index ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="border-t border-[#E8E0D8] px-6 pb-8 pt-6 md:px-8 md:pl-[72px]">
                    <p className="text-base font-light leading-relaxed text-[#5A5856] lg:text-lg">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="mt-16 flex justify-center">
          <CTAButton />
        </div>
      </div>
    </section>
  )
}
