import { Suspense, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import * as THREE from 'three'
import Scene from './scene/Scene'
import Resume from './ui/Resume'
import Works from './ui/Works'
import LoadingScreen from './ui/LoadingScreen'

type Lang = 'en'

const COPY: Record<Lang, { title: string; paragraphs: string[] }> = {
  en: {
    title: 'Ayush Yadav',
    paragraphs: [
      "I'm Ayush Yadav — an AI and backend engineer who takes ideas from requirements to working software. I build end-to-end RAG pipelines, multi-agent LLM apps, and production backends with Python, LangChain, FAISS, Ollama, Go, FastAPI, Kafka, and Docker.",
    ],
  },
}

function Hero({
  lang,
  scrollY,
  cueOpacity,
}: {
  lang: Lang
  scrollY: MotionValue<number>
  cueOpacity: MotionValue<number>
}) {
  const { title, paragraphs } = COPY[lang]
  // Drive hero fade & parallax strictly from scrollY = 0 so the title is always 100% visible
  // on initial load across every viewport height, using compositor-only properties (opacity + y).
  const opacity = useTransform(scrollY, [0, 320], [1, 0])
  const titleY = useTransform(scrollY, [0, 400], [0, -72])
  const bodyY = useTransform(scrollY, [0, 400], [0, -40])

  return (
    <section className="hero">
      <motion.div className="about" lang={lang} style={{ opacity }}>
        <div className="about-intro">
          <motion.h1 className="about-title" style={{ y: titleY }}>
            {title}
          </motion.h1>
          {paragraphs.map((p, i) => (
            <motion.p key={i} className="about-body" style={{ y: bodyY }}>
              {p}
            </motion.p>
          ))}
        </div>
      </motion.div>
      <motion.div className="scroll-cue" style={{ opacity: cueOpacity }} aria-hidden="true">
        <span className="scroll-cue-label">SCROLL</span>
        <span className="scroll-cue-track">
          <span className="scroll-cue-dot" />
        </span>
      </motion.div>
    </section>
  )
}

export default function App() {
  const lang: Lang = 'en'
  const { scrollY } = useScroll()
  // Works stage dark scrim driven by works section entry
  const worksRef = useRef(null)
  const { scrollYProgress: worksProgress } = useScroll({
    target: worksRef,
    offset: ['start end', 'start center'],
  })
  const fogBg = useTransform(
    worksProgress,
    [0, 1],
    ['rgba(8, 11, 18, 0)', 'rgba(8, 11, 18, 0.48)']
  )
  // Gradually darken the right side after leaving the hero so résumé copy stays crisp
  const scrimOpacity = useTransform(scrollY, [0, 520], [0, 0.42])
  const cueOpacity = useTransform(scrollY, [0, 160], [1, 0])
  // Bottom readability gradient behind the hero title & intro copy; fades out as you scroll
  const heroGradientOpacity = useTransform(scrollY, [0, 260], [1, 0])
  // Right-rail contrast scrim fading in as the résumé timeline enters
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800
  const railOpacity = useTransform(scrollY, [vh * 0.45, vh * 1.05], [0, 1])
  // Editorial corner frame fades out on scroll
  const heroChromeOpacity = useTransform(scrollY, [0, 280], [1, 0])

  return (
    <>
      <LoadingScreen />

      {/* Fixed 3D WebGL background */}
      <div className="scene-bg">
        <Canvas
          shadows={{ type: THREE.PCFShadowMap }}
          dpr={[1, 1.5]}
          camera={{ position: [0, 5, 19], fov: 39, near: 0.1, far: 500 }}
          gl={{
            antialias: true,
            stencil: false,
            depth: true,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
          }}
        >
          <color attach="background" args={['#0a0e16']} />
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </Canvas>
      </div>

      {/* Scroll readability scrims (pure GPU-composited opacity, no live backdrop-filter) */}
      <motion.div className="scrim" style={{ opacity: scrimOpacity }} aria-hidden="true" />
      <motion.div className="stage-fog" style={{ background: fogBg }} aria-hidden="true" />
      <motion.div className="glass-rail" style={{ opacity: railOpacity }} aria-hidden="true" />
      <motion.div
        className="hero-gradient"
        style={{ opacity: heroGradientOpacity }}
        aria-hidden="true"
      />

      {/* Hero corner frame & metadata */}
      <motion.div className="hero-chrome" style={{ opacity: heroChromeOpacity }} aria-hidden="true">
        <div className="hero-frame" />
        <span className="hero-mark tl">+</span>
        <span className="hero-mark tr">+</span>
        <span className="hero-mark bl">+</span>
        <span className="hero-mark br">+</span>
        <div className="hero-meta hm-tl">
          <span className="hm-name">Ayush Yadav</span>
          <span>AI &amp; Backend Engineer</span>
        </div>
        <div className="hero-meta hm-tr">Portfolio — 2026</div>
        <div className="hero-meta hm-bl">Python · RAG · Go · Kafka</div>
        <div className="hero-meta hm-right">Gurgaon · Open to Bangalore</div>
      </motion.div>

      {/* Scrollable foreground content */}
      <main className="content">
        <Hero lang={lang} scrollY={scrollY} cueOpacity={cueOpacity} />
        <Resume lang={lang} />
        <Works lang={lang} innerRef={worksRef} />
      </main>
    </>
  )
}
