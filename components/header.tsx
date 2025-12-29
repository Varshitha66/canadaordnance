"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, ChevronRight } from "lucide-react"
import { gsap } from "gsap"
import { useGSAP } from "./gsap-provider"

const navItems = [
  { label: "About", href: "#about" },
  { label: "The Challenge", href: "#challenge" },
  { label: "Safety Assessment", href: "#storage-safety" },
  { label: "Transportation", href: "#transportation" },
  { label: "Monitoring", href: "#periodic-monitoring" },
  { label: "Technology", href: "#system" },
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("")
  const headerRef = useRef<HTMLElement>(null)
  const navRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const { isReady } = useGSAP()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)

      if (progressRef.current) {
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
        const progress = (window.scrollY / scrollHeight) * 100
        progressRef.current.style.width = `${progress}%`
      }

      const sections = navItems.map((item) => item.href.replace("#", ""))
      for (const sectionId of sections.reverse()) {
        const section = document.getElementById(sectionId)
        if (section) {
          const rect = section.getBoundingClientRect()
          if (rect.top <= 150) {
            setActiveSection(sectionId)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (!isReady || !navRef.current) return

    gsap.fromTo(
      navRef.current.querySelectorAll("a"),
      { opacity: 0, y: -10 },
      { opacity: 1, y: 0, duration: 0.4, stagger: 0.05, ease: "power2.out", delay: 0.2 },
    )
  }, [isReady])

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/98 backdrop-blur-sm shadow-sm" : "bg-white"
      }`}
    >
      {/* Top accent line */}
      <div className="h-0.5 bg-gradient-to-r from-[#0a1628] via-[#b91c1c] to-[#0a1628]" />

      <div className="h-0.5 bg-transparent relative">
        <div
          ref={progressRef}
          className="absolute top-0 left-0 h-full bg-[#b91c1c] transition-all duration-100"
          style={{ width: "0%" }}
        />
      </div>

      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex h-20 items-center justify-between">
          {/* Logo / Company Name */}
          <Link href="/" className="flex items-center gap-3 group cursor-pointer">
            <img
              src="https://ik.imagekit.io/d9wt8plt0/cos-removebg-preview.png"
              alt="Canada Ordnance Safety"
              className="h-40 w-auto transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav ref={navRef} className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-2 text-sm font-medium font-display transition-all duration-300 relative cursor-pointer link-underline ${
                  activeSection === item.href.replace("#", "")
                    ? "text-[#b91c1c]"
                    : "text-slate-600 hover:text-[#0a1628]"
                }`}
              >
                {item.label}
                {activeSection === item.href.replace("#", "") && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#b91c1c] rounded-full" />
                )}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center">
            <Button
              asChild
              className="bg-[#0a1628] hover:bg-[#b91c1c] text-white px-6 py-2.5 rounded-none transition-all duration-300 font-medium font-display hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Link href="#contact" className="flex items-center gap-2">
                Contact
                <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-[#0a1628] cursor-pointer hover:bg-slate-100 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-100 py-4">
            <nav className="flex flex-col">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium font-display transition-colors py-3 px-4 cursor-pointer ${
                    activeSection === item.href.replace("#", "")
                      ? "text-[#b91c1c] bg-red-50"
                      : "text-slate-600 hover:text-[#0a1628] hover:bg-slate-50"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-4 mt-2 border-t border-slate-100 px-4">
                <Button
                  asChild
                  className="w-full bg-[#0a1628] hover:bg-[#b91c1c] text-white rounded-none font-display cursor-pointer"
                >
                  <Link href="#contact" onClick={() => setMobileMenuOpen(false)}>
                    Contact
                  </Link>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
