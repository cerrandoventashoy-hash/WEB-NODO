"use client"

import { Shader, ChromaFlow, Swirl } from "shaders/react"
import { GrainOverlay } from "@/components/grain-overlay"
import { MagneticButton } from "@/components/magnetic-button"
import { useRef, useEffect, useState } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

const images = [
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/PERSPECTIVA%209%20DE%20JULIO%20-%20CANVA%20-%20IA-kq7SlKgY1GFnnY3vhPK8qio3UmA72D.jpg",
    alt: "Perspectiva exterior del edificio",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/FRONTAL%209%20DE%20JULIO%20-%20CANVA%20-%20IA-NMJ4jgVFH95zIC4wXDekIJZXnphhfi.jpg",
    alt: "Vista frontal del edificio",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/BALCON%209%20DE%20JULIO%20-%20CANVA%20-%20IA-8voSUr89iOEYZAwkGAVhNH09fNibu2.jpg",
    alt: "Detalle de balcones",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/LIVING%20B%20-%209%20DE%20JULIO%20-%20CANVA%20-%20IA-PzxUvcLDm7qXcXEXWRC7R6BHrqIXMD.jpg",
    alt: "Living con tonos claros",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/LIVING%20G%20-%209%20DE%20JULIO%20-%20CANVA%20-%20IA-6acQo5nWXz6lw0PpaDAMuh25SbuzAv.jpg",
    alt: "Living con tonos oscuros",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/COCINA%20B%20-%209%20DE%20JULIO%20-%20CANVA%20-%20IA-VFxmcXkuoJkrTmnCKVG28uIbaa2da2.jpg",
    alt: "Cocina comedor",
  },
]

const videos = [
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ANIMACION%20EXTERIOR%20-%20PERSPECTIVA%20EDIFICIO-WRWLByErgDs2JwO56lhAF63mt0hmBu.mov",
    title: "Animación exterior - Perspectiva",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ANIMACION%20EXTERIOR%20-%20FACHADA-gsCirCYyhImzG304Ea3QkcwSEtB51W.mov",
    title: "Animación exterior - Fachada",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ANIMACION%20INTERIOR%20-%20LIVING-Af36SJmR6YRJKhvvY0f5XB8tJjBCNZ.mov",
    title: "Animación interior - Living",
  },
]

export default function Edificio9DeJulio() {
  const [isLoaded, setIsLoaded] = useState(false)
  const shaderContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const checkShaderReady = () => {
      if (shaderContainerRef.current) {
        const canvas = shaderContainerRef.current.querySelector("canvas")
        if (canvas && canvas.width > 0 && canvas.height > 0) {
          setIsLoaded(true)
          return true
        }
      }
      return false
    }

    if (checkShaderReady()) return

    const intervalId = setInterval(() => {
      if (checkShaderReady()) {
        clearInterval(intervalId)
      }
    }, 100)

    const fallbackTimer = setTimeout(() => {
      setIsLoaded(true)
    }, 1500)

    return () => {
      clearInterval(intervalId)
      clearTimeout(fallbackTimer)
    }
  }, [])

  return (
    <main className="relative min-h-screen w-full bg-background">
      <GrainOverlay />

      <div
        ref={shaderContainerRef}
        className={`fixed inset-0 z-0 transition-opacity duration-700 ${isLoaded ? "opacity-100" : "opacity-0"}`}
        style={{ contain: "strict" }}
      >
        <Shader className="h-full w-full">
          <Swirl
            colorA="#3b4649"
            colorB="#e8dcc8"
            speed={0.8}
            detail={0.8}
            blend={50}
            coarseX={40}
            coarseY={40}
            mediumX={40}
            mediumY={40}
            fineX={40}
            fineY={40}
          />
          <ChromaFlow
            baseColor="#3b4649"
            upColor="#4a5759"
            downColor="#f5efe6"
            leftColor="#d4c9b8"
            rightColor="#e8dcc8"
            intensity={0.9}
            radius={1.8}
            momentum={25}
            maskType="alpha"
            opacity={0.97}
          />
        </Shader>
        <div className="absolute inset-0 bg-black/20" />
      </div>

      <nav
        className={`fixed left-0 right-0 top-0 z-50 flex items-center justify-between px-6 py-6 transition-opacity duration-700 md:px-12 ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}
      >
        <Link
          href="/"
          className="flex items-center gap-2 transition-transform hover:scale-105"
        >
          <img 
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/LOGO%20nodo-1P4Nuuh2JNOiQxkrcrHNdDHtXv3zsZ.png" 
            alt="nodo" 
            className="h-12 w-auto md:h-16"
          />
        </Link>

        <Link href="/">
          <MagneticButton variant="secondary">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver
          </MagneticButton>
        </Link>
      </nav>

      <div
        className={`relative z-10 px-6 pb-24 pt-32 transition-opacity duration-700 md:px-12 md:pt-40 ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="mx-auto max-w-7xl">
          {/* Header */}
          <div className="mb-16">
            <p className="mb-2 font-mono text-sm text-foreground/60">Bienestar Edificios</p>
            <h1 className="mb-4 font-sans text-5xl font-light tracking-tight text-foreground md:text-6xl lg:text-7xl">
              Edificio 9 de julio
            </h1>
            <p className="max-w-2xl text-lg text-foreground/80">
              Visualización arquitectónica completa para desarrollo residencial en Buenos Aires.
            </p>
          </div>

          {/* Interactive Presentation Iframe */}
          <section className="relative z-20 mb-24">
            <h2 className="mb-8 font-sans text-2xl font-light text-foreground md:text-3xl">Presentación Interactiva</h2>
            <div className="relative w-full overflow-hidden rounded-xl border border-foreground/10 bg-foreground/5 shadow-lg" style={{ isolation: "isolate" }}>
              {/* Mobile: vertical aspect for full appreciation */}
              <div className="block md:hidden">
                <div className="relative aspect-[9/16]">
                  <iframe
                    src="https://9dejulio.nodoarquitecturavisual.com/"
                    title="Presentación interactiva Edificio 9 de julio"
                    className="absolute inset-0 h-full w-full border-0 pointer-events-auto"
                    style={{ zIndex: 100 }}
                    allowFullScreen
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                  />
                </div>
              </div>
              {/* Tablet: balanced aspect */}
              <div className="hidden md:block lg:hidden">
                <div className="relative aspect-[4/3]">
                  <iframe
                    src="https://9dejulio.nodoarquitecturavisual.com/"
                    title="Presentación interactiva Edificio 9 de julio"
                    className="absolute inset-0 h-full w-full border-0 pointer-events-auto"
                    style={{ zIndex: 100 }}
                    allowFullScreen
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                  />
                </div>
              </div>
              {/* Desktop: full width with standard 16:9 aspect */}
              <div className="hidden lg:block">
                <div className="relative aspect-[16/9]">
                  <iframe
                    src="https://9dejulio.nodoarquitecturavisual.com/"
                    title="Presentación interactiva Edificio 9 de julio"
                    className="absolute inset-0 h-full w-full border-0 pointer-events-auto"
                    style={{ zIndex: 100 }}
                    allowFullScreen
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Images Grid */}
          <section className="mb-24">
            <h2 className="mb-8 font-sans text-2xl font-light text-foreground md:text-3xl">Renders</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {images.map((image, index) => (
                <div
                  key={index}
                  className="group relative overflow-hidden rounded-xl border border-foreground/10 bg-foreground/5 shadow-sm transition-shadow duration-300 hover:shadow-lg"
                >
                  <div className="relative aspect-[16/10]">
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <p className="font-mono text-xs text-white/90">{image.alt}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Videos */}
          <section className="mb-24">
            <h2 className="mb-8 font-sans text-2xl font-light text-foreground md:text-3xl">Animaciones</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {videos.map((video, index) => (
                <div key={index} className="space-y-3">
                  <div className="overflow-hidden rounded-xl border border-foreground/10 bg-foreground/5 shadow-sm">
                    <div className="relative aspect-[16/9]">
                      <video
                        src={video.src}
                        controls
                        playsInline
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    </div>
                  </div>
                  <p className="font-mono text-sm text-foreground/60">{video.title}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Kuula 360 Tour */}
          <section id="recorrido-360" className="relative z-20 mb-24 scroll-mt-32">
            <h2 className="mb-8 font-sans text-2xl font-light text-foreground md:text-3xl">Recorrido 360</h2>
            <div className="overflow-hidden rounded-xl border border-foreground/10 bg-foreground/5 shadow-lg" style={{ isolation: "isolate" }}>
              {/* Mobile: taller aspect for better 360 navigation */}
              <div className="block md:hidden">
                <div className="relative aspect-[9/12]">
                  <iframe
                    src="https://kuula.co/share/collection/7MPmQ?logo=1&info=0&logosize=126&fs=1&vr=1&zoom=1&initload=0&thumbs=1&margin=10&alpha=0.60&inst=0"
                    className="absolute inset-0 h-full w-full border-0 pointer-events-auto"
                    style={{ zIndex: 100 }}
                    allowFullScreen
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen; xr-spatial-tracking"
                  />
                </div>
              </div>
              {/* Tablet and Desktop */}
              <div className="hidden md:block">
                <div className="relative aspect-[16/9]">
                  <iframe
                    src="https://kuula.co/share/collection/7MPmQ?logo=1&info=0&logosize=126&fs=1&vr=1&zoom=1&initload=0&thumbs=1&margin=10&alpha=0.60&inst=0"
                    className="absolute inset-0 h-full w-full border-0 pointer-events-auto"
                    style={{ zIndex: 100 }}
                    allowFullScreen
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen; xr-spatial-tracking"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* PDF Presentation */}
          <section className="relative z-20 mb-24">
            <h2 className="mb-8 font-sans text-2xl font-light text-foreground md:text-3xl">Presentación</h2>
            <div className="overflow-hidden rounded-xl border border-foreground/10 bg-foreground/5 shadow-lg" style={{ isolation: "isolate" }}>
              {/* Mobile: taller for better document viewing */}
              <div className="block md:hidden">
                <div className="relative" style={{ height: '70vh', minHeight: '500px' }}>
                  <iframe
                    src="https://drive.google.com/file/d/1raUU88WQGaZFa9bgxmfkpgDW2ibS_Wo5/preview"
                    className="absolute inset-0 h-full w-full border-0 pointer-events-auto"
                    style={{ zIndex: 100 }}
                    allow="autoplay; fullscreen"
                  />
                </div>
              </div>
              {/* Tablet and Desktop */}
              <div className="hidden md:block">
                <div className="relative" style={{ height: '80vh', minHeight: '600px' }}>
                  <iframe
                    src="https://drive.google.com/file/d/1raUU88WQGaZFa9bgxmfkpgDW2ibS_Wo5/preview"
                    className="absolute inset-0 h-full w-full border-0 pointer-events-auto"
                    style={{ zIndex: 100 }}
                    allow="autoplay; fullscreen"
                  />
                </div>
              </div>
            </div>
          </section>

        </div>
      </div>
    </main>
  )
}
