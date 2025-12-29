"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { gsap } from "gsap"
import { useGSAP } from "./gsap-provider"
import { SectionHeader } from "./section-header"
import { AlertCircle, Zap, Target, Workflow, Box, Activity, ChevronRight } from "lucide-react"

export function SystemSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const specsRef = useRef<HTMLDivElement>(null)
  const visualRef = useRef<HTMLDivElement>(null)
  const { isReady } = useGSAP()
  const [activeRing, setActiveRing] = useState(0)

  useEffect(() => {
    if (!isReady || !sectionRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1, scrollTrigger: { trigger: sectionRef.current, start: "top 70%" } },
      )

      const specs = specsRef.current?.querySelectorAll(".spec-row")
      specs?.forEach((spec, index) => {
        gsap.fromTo(
          spec,
          { opacity: 0, x: -20 },
          {
            opacity: 1,
            x: 0,
            duration: 0.5,
            delay: 0.3 + index * 0.1,
            scrollTrigger: { trigger: specsRef.current, start: "top 80%" },
          },
        )
      })

      gsap.fromTo(
        ".system-product-image",
        { opacity: 0, scale: 0.9, rotateY: -10 },
        {
          opacity: 1,
          scale: 1,
          rotateY: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".system-product-image", start: "top 80%" },
        },
      )
    }, sectionRef)

    const interval = setInterval(() => {
      setActiveRing((prev) => (prev + 1) % 4)
    }, 1500)

    return () => {
      ctx.revert()
      clearInterval(interval)
    }
  }, [isReady])

  const specs = [
    { key: "Technology", value: "AACTS-Axial Ion Mobility Spectrometry", icon: Zap },
    { key: "Sensitivity", value: "Nanogram to picogram range", icon: Target },
    { key: "Sampling Method", value: "Non-invasive air sampling", icon: Workflow },
    { key: "Operational Use", value: "Storage, handling, transport staging", icon: Box },
  ]

  const metrics = [
    { label: "Detection Speed", value: "1-3 min", description: "Rapid Analysis" },
    { label: "Accuracy Rate", value: "99.7%", description: "Precision Testing" },
  { label: "Time", value: "20 sec/scan", description: "Minimal Requirement" }
  ]

  return (
    <section ref={sectionRef} id="system" className="py-24 lg:py-32 bg-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px section-line" />
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #0a1628 1px, transparent 0)`,
            backgroundSize: "48px 48px",
          }}
        />
          <div className="absolute -top-10 left-15 w-[360px] h-[360px] lg:w-[520px] lg:h-[520px] opacity-[0.03]">
                  <Image
                    src="https://ik.imagekit.io/d9wt8plt0/c7bae004-d48f-4415-be24-c11e6743d09d.png"
                    alt=""
                    width={520}
                    height={520}
                    className="w-full h-full object-contain"
                  />
                </div>
            
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div ref={contentRef}>
              <SectionHeader title="AACTS 3000 Analyzer" />

              <p className="text-lg leading-relaxed text-[#0a1628]/60 mb-10 font-display">
                The AACTS 3000 Analyzer employs Axial Ion Mobility Spectrometry (AIMS) for sensitive detection of
                stabilizer vapors and chemical degradation indicators in air samples.
              </p>

              <div ref={specsRef} className="bg-[#f1f4f8] overflow-hidden border border-[#0a1628]/5">
                <div className="bg-[#0a1628] px-6 py-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Activity className="w-5 h-5 text-[#c8102e]" />
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider font-display">
                      Technical Specifications
                    </h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#c8102e] animate-pulse" />
                    <span className="text-xs text-white/50 uppercase tracking-wider font-display">Active</span>
                  </div>
                </div>
                <div className="p-2">
                  {specs.map((spec, index) => (
                    <div
                      key={index}
                      className="spec-row flex items-center gap-5 p-4 hover:bg-white transition-colors duration-300 group"
                    >
                      <div className="w-10 h-10 bg-[#0a1628]/5 flex items-center justify-center flex-shrink-0 group-hover:bg-[#c8102e]/10 transition-colors">
                        <spec.icon className="w-4 h-4 text-[#0a1628] group-hover:text-[#c8102e] transition-colors" />
                      </div>
                      <div className="flex-1">
                        <span className="text-[10px] font-medium text-[#0a1628]/30 uppercase tracking-widest block mb-1 font-display">
                          {spec.key}
                        </span>
                        <span className="text-[#0a1628] font-semibold text-sm font-display">{spec.value}</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-[#0a1628]/20 group-hover:text-[#c8102e] transition-colors" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 mt-6">
                {metrics.map((metric, i) => (
                  <div key={i} className="bg-[#0a1628] p-4 text-center border-l-2 border-[#c8102e]">
                    <div className="text-[#c8102e] font-bold font-mono text-xl mb-1">{metric.value}</div>
                    <div className="text-white/80 text-[10px] uppercase tracking-wider font-medium font-display">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div ref={visualRef} className="relative">
              <div className="system-product-image relative overflow-hidden border border-[#0a1628]/10 bg-gradient-to-br from-slate-100 to-slate-200 p-6 lg:p-10">
                <Image
                  src="https://ik.imagekit.io/d9wt8plt0/product.png"
                  alt="AACTS 3000 Analyzer - Advanced Chemical Threat Detection System"
                  width={600}
                  height={500}
                  className="w-full h-auto object-contain"
                />
                <div className="absolute top-4 right-4 bg-[#0a1628] text-white px-3 py-1.5">
                  <span className="text-xs font-bold uppercase tracking-wider font-display">AACTS 3000</span>
                </div>
              </div>

              {/* Note card */}
              <div className="mt-4 bg-[#f1f4f8] border border-[#0a1628]/10 p-5 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-[#c8102e]" />
                <div className="flex items-start gap-3 pl-3">
                  <AlertCircle className="h-4 w-4 text-[#c8102e] flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-[#0a1628] font-semibold mb-1 text-sm font-display">Important Classification</h4>
                    <p className="text-[#0a1628]/50 text-sm leading-relaxed font-display">
                      Presented as a condition-monitoring system, not an explosive detection device.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
