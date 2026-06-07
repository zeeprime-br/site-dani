"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import { ChevronLeft, ChevronRight, X } from "lucide-react"

const testimonials = [
  { id: 1, videoId: "XW51oZSqvZo" },
  { id: 2, videoId: "sL-hlApoSLg" },
  { id: 3, videoId: "40LTrDoG0BM" },
  { id: 4, videoId: "h6cKBjOlyFY" },
  { id: 5, videoId: "iBbGff_Drgc" },
  { id: 6, videoId: "ekjEiaLpzlU" },
  { id: 7, videoId: "UnjIKVmfdy0" },
]

export function Testimonials() {
  const [isVisible, setIsVisible] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null)
  const [isAnimating, setIsAnimating] = useState(false)
  const [itemsPerView, setItemsPerView] = useState(3)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 768) setItemsPerView(1)
      else if (window.innerWidth < 1024) setItemsPerView(2)
      else setItemsPerView(3)
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  useEffect(() => {
    setCurrentIndex(prev => {
      const max = Math.max(0, testimonials.length - itemsPerView)
      return prev > max ? max : prev
    })
  }, [itemsPerView])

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

  const nextSlide = useCallback(() => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    setTimeout(() => setIsAnimating(false), 600)
  }, [isAnimating])

  const prevSlide = useCallback(() => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    setTimeout(() => setIsAnimating(false), 600)
  }, [isAnimating])

  const goToSlide = useCallback((idx: number) => {
    if (isAnimating || idx === currentIndex) return
    setIsAnimating(true)
    setCurrentIndex(idx)
    setTimeout(() => setIsAnimating(false), 600)
  }, [isAnimating, currentIndex])

  // Auto-advance carousel
  useEffect(() => {
    if (selectedVideo) return
    const interval = setInterval(nextSlide, 5000)
    return () => clearInterval(interval)
  }, [nextSlide, selectedVideo])

  // Close modal on escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedVideo(null)
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#473020] px-6 py-24 md:px-16 lg:px-20"
    >
      {/* Decorative gradients */}
      <div className="pointer-events-none absolute left-0 top-0 h-full w-32 bg-gradient-to-r from-[#3a2619] to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 h-full w-32 bg-gradient-to-l from-[#3a2619] to-transparent" />

      {/* Header */}
      <div className={`relative mx-auto mb-16 max-w-4xl text-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="mb-6 inline-flex items-center gap-3">
          <span className="h-px w-12 bg-[#C86B53]" />
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C86B53]">Depoimentos</span>
          <span className="h-px w-12 bg-[#C86B53]" />
        </div>
        
        <h2 className="mb-6 text-3xl font-semibold leading-tight tracking-tight text-[#FDFBF7] lg:text-5xl text-balance">
          Histórias reais de quem recuperou a vitalidade e a autoestima.
        </h2>
        <p className="mx-auto max-w-2xl text-lg font-light leading-relaxed text-white/70">
          Muito mais do que números na balança, entregamos a recuperação da clareza mental, da libido e da vontade de viver.
        </p>
      </div>

      {/* Carousel */}
      <div className="relative mx-auto max-w-7xl">
        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          disabled={isAnimating}
          className="absolute left-0 top-1/2 z-30 flex h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#473020]/80 text-white/80 backdrop-blur-sm transition-all duration-300 hover:border-[#C86B53] hover:bg-[#C86B53] hover:text-white disabled:opacity-50 md:left-4 lg:-left-4"
          aria-label="Anterior"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        
        <button
          onClick={nextSlide}
          disabled={isAnimating}
          className="absolute right-0 top-1/2 z-30 flex h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#473020]/80 text-white/80 backdrop-blur-sm transition-all duration-300 hover:border-[#C86B53] hover:bg-[#C86B53] hover:text-white disabled:opacity-50 md:right-4 lg:-right-4"
          aria-label="Próximo"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        {/* Carousel Track */}
        <div className="overflow-hidden px-8 md:px-16">
          <div 
            className="flex transition-transform duration-600 ease-out"
            style={{ 
              transform: `translateX(calc(-${currentIndex * (100 / itemsPerView)}% - ${currentIndex * 8}px))`,
              transitionDuration: '600ms',
              transitionTimingFunction: 'cubic-bezier(0.25, 0.1, 0.25, 1)'
            }}
          >
            {testimonials.map((testimonial, idx) => (
              <div
                key={testimonial.id}
                className="w-full flex-shrink-0 px-2 md:w-1/2 md:px-3 lg:w-1/3 lg:px-4"
              >
                <div
                  className={`group relative cursor-pointer overflow-hidden rounded-2xl transition-all duration-500 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                  } ${
                    idx === currentIndex || idx === currentIndex + 1 || idx === currentIndex + 2
                      ? 'opacity-100'
                      : 'opacity-70'
                  }`}
                  style={{ 
                    transitionDelay: isVisible ? `${100 + idx * 80}ms` : '0ms',
                  }}
                  onClick={() => setSelectedVideo(testimonial.videoId)}
                >
                  {/* Video Thumbnail */}
                  <div 
                    className="relative overflow-hidden rounded-2xl bg-[#2d1f17] shadow-xl ring-1 ring-white/10 transition-all duration-500 group-hover:ring-[#C86B53]/50 group-hover:shadow-2xl group-hover:shadow-[#C86B53]/20" 
                    style={{ aspectRatio: '9/16' }}
                  >
                    <img
                      src={`https://img.youtube.com/vi/${testimonial.videoId}/maxresdefault.jpg`}
                      alt={`Depoimento ${testimonial.id}`}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      draggable={false}
                    />
                    
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30 transition-opacity duration-300 group-hover:opacity-80" />

                    {/* Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/30 bg-white/10 backdrop-blur-sm transition-all duration-500 group-hover:scale-110 group-hover:border-[#C86B53] group-hover:bg-[#C86B53]">
                        <svg className="h-7 w-7 translate-x-0.5 text-white" fill="white" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>

                    {/* YouTube Badge */}
                    <div className="absolute right-3 top-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-black/40 backdrop-blur-sm transition-colors group-hover:bg-red-600">
                        <svg className="h-4 w-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
                        </svg>
                      </div>
                    </div>

                    {/* Shine Effect */}
                    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
                      <div className="absolute -left-full top-0 h-full w-1/2 skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent transition-all duration-1000 group-hover:left-[200%]" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Progress Indicators */}
        <div className="mt-12 flex items-center justify-center gap-3">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => goToSlide(idx)}
              disabled={isAnimating}
              className={`rounded-full transition-all duration-500 ${
                idx === currentIndex 
                  ? 'h-3 w-10 bg-[#C86B53]' 
                  : 'h-3 w-3 bg-white/30 hover:bg-white/50'
              }`}
              aria-label={`Ir para slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Video Modal */}
      {selectedVideo && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 backdrop-blur-md animate-in fade-in duration-300"
          onClick={() => setSelectedVideo(null)}
        >
          <div 
            className="relative w-full max-w-sm animate-in zoom-in-95 slide-in-from-bottom-4 duration-400"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedVideo(null)}
              className="absolute -right-2 -top-14 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition-all hover:bg-white/20 hover:scale-110"
              aria-label="Fechar"
            >
              <X className="h-6 w-6" />
            </button>

            {/* YouTube Shorts Embed */}
            <div className="w-full overflow-hidden rounded-3xl bg-black shadow-2xl ring-1 ring-white/20" style={{ aspectRatio: '9/16' }}>
              <iframe
                src={`https://www.youtube.com/embed/${selectedVideo}?autoplay=1&rel=0`}
                title="Depoimento"
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
