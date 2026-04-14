"use client"

import { useEffect, useRef, useState } from "react"
import { CTAButton } from "@/components/cta-button"
import Image from "next/image"

export function About() {
  const [isVisible, setIsVisible] = useState(false)
  const [sliderPosition, setSliderPosition] = useState(50)
  const [isDragging, setIsDragging] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)
  const sliderRef = useRef<HTMLDivElement>(null)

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

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !sliderRef.current) return
    const rect = sliderRef.current.getBoundingClientRect()
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width))
    setSliderPosition((x / rect.width) * 100)
  }

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!sliderRef.current) return
    const rect = sliderRef.current.getBoundingClientRect()
    const x = Math.max(0, Math.min(e.touches[0].clientX - rect.left, rect.width))
    setSliderPosition((x / rect.width) * 100)
  }

  return (
    <section
      ref={sectionRef}
      className="bg-[#FDFBF7] px-6 py-24 md:px-16 lg:px-32"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 md:grid-cols-12">
        {/* Left Column - Before/After Slider */}
        <div
          className={`md:col-span-5 transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}
        >
          <div
            ref={sliderRef}
            className="relative aspect-[4/5] cursor-ew-resize overflow-hidden rounded-2xl shadow-xl shadow-black/10"
            onMouseDown={() => setIsDragging(true)}
            onMouseUp={() => setIsDragging(false)}
            onMouseLeave={() => setIsDragging(false)}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
          >
            {/* After Image (Base) */}
            <div className="absolute inset-0">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/depois-0F3vcL14kWASyflDQMceLwHAqhgaGU.png"
                alt="Depois do tratamento"
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
            </div>

            {/* Before Image (Overlay) */}
            <div
              className="absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/antes-jefu0vhXCKYCbsfmOCP7oOTtU0dOQ3.png"
                alt="Antes do tratamento"
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
            </div>

            {/* Slider Handle */}
            <div
              className="absolute top-0 bottom-0 flex items-center"
              style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
            >
              <div className="h-full w-1 bg-white shadow-lg" />
              <div className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#C86B53] shadow-lg">
                <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
                </svg>
              </div>
            </div>

            {/* Labels */}
            <div className="absolute bottom-4 left-4">
              <span className="rounded-full bg-[#2D2B2A]/80 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white shadow-lg backdrop-blur-sm">
                Antes
              </span>
            </div>
            <div className="absolute bottom-4 right-4">
              <span className="rounded-full bg-[#C86B53] px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white shadow-lg">
                Depois
              </span>
            </div>
          </div>
          
          {/* Instruction text */}
          <p className="mt-4 text-center text-sm text-[#5A5856]">
            Arraste para comparar
          </p>
        </div>

        {/* Right Column - Text */}
        <div className={`md:col-span-6 md:col-start-7 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
          {/* CRM Badge */}
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-[#C86B53]">
            CRM/RJ 52955116
          </p>

          <h2 className="mb-8 text-3xl font-semibold leading-tight tracking-tight text-[#2D2B2A] lg:text-5xl text-balance">
            Uma médica focada em devolver o protagonismo da sua vida.
          </h2>

          <div className="space-y-6 border-l border-[#C86B53]/30 pl-6">
            <p className="text-lg font-light leading-relaxed text-[#4A4846]">
              Muito prazer, eu sou a Dra. Danielle Telles. Como médica com Fellow em Nutrologia e especialista no Emagrecimento da Mulher 40+ e Terapias Injetáveis Avançadas, eu entendo que a sua biologia única precisa ser respeitada.
            </p>

            <p className="text-lg font-light leading-relaxed text-[#4A4846]">
              Diferente do modelo tradicional de saúde, o meu maior foco clínico é a escuta ativa. Eu não entrego {'"'}dietas de gaveta{'"'} em consultas rápidas. Faço questão de estudar o seu histórico completo antes mesmo de você entrar no meu consultório.
            </p>

            <p className="text-lg font-light leading-relaxed text-[#4A4846]">
              Juntas, desenharemos um projeto metabólico 100% individualizado para tratar desde a base hormonal até o lipedema, devolvendo a sua energia e qualidade de vida. O meu propósito é garantir que este seja o último recomeço da sua história.
            </p>
          </div>

          {/* CTA Button */}
          <div className="mt-10">
            <CTAButton />
          </div>
        </div>
      </div>
    </section>
  )
}
