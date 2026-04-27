"use client"

import { Shader, ChromaFlow, Swirl } from "shaders/react"
import { CustomCursor } from "@/components/custom-cursor"
import { GrainOverlay } from "@/components/grain-overlay"
import { MagneticButton } from "@/components/magnetic-button"
import { useRef, useEffect, useState } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

const images = [
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1.RENDER%20FACHADA%20EXTERIOR%20-%20DEFINITIVO-HXhlBCQxYxay5vAO2XvvJJXB6AZ3t2.jpg",
    alt: "Fachada exterior del edificio",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3.RENDER%20ENTRADA%20-%20DEFINITIVO-KwnRjVnb5gIxpBb8sKlch2qdAe2RZs.jpg",
    alt: "Entrada del edificio",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4.RENDER%20BALCON%20-%20DEFINITIVO-mkhaM6TM126bvKq75UNn7I1mD8foRv.jpg",
    alt: "Detalle de balcón",
  },
]

const videos = [
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ANIMACIO%CC%81N%20LIVING-tIN1EN9QeoE7d7TGko7EMkeIsfjJuI.mp4",
    title: "Animación interior - Living",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ANIMACIO%CC%81N%20BALCO%CC%81N-3GLfQVFAB55LBlnLFBhdKwDqxPUfrt.mp4",
    title: "Animación exterior - Balcón",
  },
]

export default function EdificioMitre() {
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
      <CustomCursor />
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
              Edificio Mitre
            </h1>
            <p className="max-w-2xl text-lg text-foreground/80">
              Visualización arquitectónica completa para desarrollo residencial en Buenos Aires.
            </p>
          </div>

          {/* Images Grid */}
          <section className="mb-24">
            <h2 className="mb-8 font-sans text-2xl font-light text-foreground md:text-3xl">Renders</h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {images.map((image, index) => (
                <div
                  key={index}
                  className="group relative aspect-[4/3] overflow-hidden rounded-lg bg-foreground/5"
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </section>

          {/* Videos */}
          <section className="mb-24">
            <h2 className="mb-8 font-sans text-2xl font-light text-foreground md:text-3xl">Animaciones</h2>
            <div className="grid gap-8 md:grid-cols-2">
              {videos.map((video, index) => (
                <div key={index} className="space-y-3">
                  <div className="aspect-video overflow-hidden rounded-lg bg-foreground/5">
                    <video
                      src={video.src}
                      controls
                      playsInline
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="font-mono text-sm text-foreground/60">{video.title}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Kuula 360 Tour */}
          <section id="recorrido-360" className="mb-24 scroll-mt-32">
            <h2 className="mb-8 font-sans text-2xl font-light text-foreground md:text-3xl">Recorrido 360</h2>
            <div className="aspect-video overflow-hidden rounded-lg bg-foreground/5">
              <iframe
                src="https://kuula.co/share/collection/7HR0Q?logo=1&info=0&logosize=126&fs=1&vr=1&zoom=1&initload=0&thumbs=1&margin=10&alpha=0.60&inst=0"
                width="100%"
                height="100%"
                className="h-full w-full border-0"
                allowFullScreen
              />
            </div>
          </section>

        </div>
      </div>
    </main>
  )
}
