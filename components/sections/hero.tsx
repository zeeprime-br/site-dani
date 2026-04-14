"use client"

import Image from "next/image"
import { CTAButton } from "@/components/cta-button"

export function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      {/* Background Image - Full opacity */}
      <div className="absolute inset-0">
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Slice%2012-u6Ezmw6lYFj1Id52U9ODZPlJguzLDm.png"
          alt="Dra. Danielle Telles"
          fill
          className="object-cover object-right"
          priority
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex min-h-screen items-center">
        <div className="container mx-auto px-6 md:px-12 lg:px-24">
          <div className="max-w-lg lg:max-w-xl">
            {/* Logo */}
            <div className="mb-5">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-DbC101T7m2wXVybgWDC4LVl6oOQEUI.png"
                alt="Dra. Danielle Telles - Emagrecimento e Reposição Hormonal"
                width={280}
                height={90}
                className="h-auto w-56 md:w-64"
              />
            </div>

            {/* Disclaimer - Subtle and elegant */}
            <div className="mb-4 flex items-center gap-3">
              <span className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#C86B53]">
                Consulta Particular
              </span>
              <span className="h-3 w-px bg-[#C86B53]/40" />
              <span className="text-[11px] font-light uppercase tracking-[0.1em] text-[#5A5856]">
                Presencial ou Online
              </span>
            </div>

            {/* H1 */}
            <h1 className="mb-3 text-2xl font-semibold leading-[1.15] tracking-tight text-[#2D2B2A] md:text-3xl lg:text-4xl text-balance">
              Você faz dieta, tenta de tudo para emagrecer… mas o peso sempre volta?
            </h1>

            {/* H2/Subtitle - with bold highlights */}
            <p className="mb-6 text-base leading-snug text-[#4A4846] md:text-lg text-pretty">
              Destrave o seu <strong className="font-semibold text-[#2D2B2A]">metabolismo na raiz</strong> com a <strong className="font-semibold text-[#2D2B2A]">tecnologia dos injetáveis</strong> e um acompanhamento médico completo. Um projeto com <strong className="font-semibold text-[#2D2B2A]">começo, meio e fim</strong> para que este seja o seu último investimento em emagrecimento.
            </p>

            {/* CTA Button */}
            <CTAButton size="lg" />
          </div>
        </div>
      </div>
    </section>
  )
}
