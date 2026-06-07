"use client"

import Image from "next/image"
import { CTAButton } from "@/components/cta-button"

export function Hero() {
  return (
    <section className="relative w-full">

      {/* ── MOBILE: portrait image at top ── */}
      <div className="relative h-[65vw] w-full overflow-hidden md:hidden">
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Slice%2012-u6Ezmw6lYFj1Id52U9ODZPlJguzLDm.png"
          alt="Dra. Danielle Telles"
          fill
          className="object-cover object-right-top"
          priority
        />
        {/* Fade into cream content below */}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#FDFBF7] to-transparent" />
      </div>

      {/* ── DESKTOP: full-bleed background image ── */}
      <div className="absolute inset-0 hidden md:block">
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Slice%2012-u6Ezmw6lYFj1Id52U9ODZPlJguzLDm.png"
          alt="Dra. Danielle Telles"
          fill
          className="object-cover object-right"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/75 via-white/30 to-transparent" />
      </div>

      {/* ── Content ── */}
      <div className="relative z-10 bg-[#FDFBF7] px-6 pb-12 pt-4 md:bg-transparent md:flex md:min-h-screen md:items-center md:px-12 lg:px-24">
        <div className="mx-auto w-full max-w-7xl">
          <div className="max-w-lg lg:max-w-xl">

            {/* Logo */}
            <div className="mb-5">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-DbC101T7m2wXVybgWDC4LVl6oOQEUI.png"
                alt="Dra. Danielle Telles - Emagrecimento e Reposição Hormonal"
                width={280}
                height={90}
                className="h-auto w-48 md:w-56 lg:w-64"
              />
            </div>

            {/* Badge */}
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

            {/* Subtitle */}
            <p className="mb-6 text-base leading-snug text-[#4A4846] md:text-lg text-pretty">
              Destrave o seu <strong className="font-semibold text-[#2D2B2A]">metabolismo na raiz</strong> com a <strong className="font-semibold text-[#2D2B2A]">tecnologia dos injetáveis</strong> e um acompanhamento médico completo. Um projeto com <strong className="font-semibold text-[#2D2B2A]">começo, meio e fim</strong> para que este seja o seu último investimento em emagrecimento.
            </p>

            {/* CTA */}
            <CTAButton size="lg" />
          </div>
        </div>
      </div>

    </section>
  )
}
