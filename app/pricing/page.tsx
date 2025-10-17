"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronRight, Menu, X, Mail, Twitter, Instagram, Linkedin } from "lucide-react"

export default function PricingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  return (
    <main className="min-h-screen bg-white text-black">
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-white/90 border-b border-gray-200 shadow-sm">
        <div className="w-full px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between max-w-7xl mx-auto">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="https://jgqdkgzx48jzkhoi.public.blob.vercel-storage.com/ravedev-blue-logo"
              alt="Ravedev Logo"
              width={40}
              height={40}
              className="h-10 w-auto"
            />
            <span className="font-bold text-xl sm:text-2xl text-black">RAVEDEV</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            <Link href="/" className="text-sm font-medium hover:text-blue-600 transition-colors">
              HOME
            </Link>
            <Link href="/about" className="text-sm font-medium hover:text-blue-600 transition-colors">
              ABOUT
            </Link>
            <Link href="/pricing" className="text-sm font-medium text-blue-600">
              PRICING
            </Link>
            <Link href="/services" className="text-sm font-medium hover:text-blue-600 transition-colors">
              SERVICES
            </Link>
            <Link href="/projects" className="text-sm font-medium hover:text-blue-600 transition-colors">
              PROJECTS
            </Link>
            <Link href="/blog" className="text-sm font-medium hover:text-blue-600 transition-colors">
              BLOG
            </Link>
            <Link href="/contact" className="text-sm font-medium hover:text-blue-600 transition-colors">
              CONTACT
            </Link>
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/contact">
              <Button className="hidden md:flex bg-black text-white hover:bg-blue-600">
                <Mail className="mr-2 h-4 w-4" /> Get Started
              </Button>
            </Link>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-black hover:text-blue-600"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && isMobile && (
          <div className="md:hidden bg-white border-t border-gray-200 py-4">
            <div className="px-4 flex flex-col space-y-4">
              <Link
                href="/"
                className="text-sm font-medium hover:text-blue-600 transition-colors py-2 border-b border-gray-100"
                onClick={() => setIsMenuOpen(false)}
              >
                HOME
              </Link>
              <Link
                href="/about"
                className="text-sm font-medium hover:text-blue-600 transition-colors py-2 border-b border-gray-100"
                onClick={() => setIsMenuOpen(false)}
              >
                ABOUT
              </Link>
              <Link
                href="/pricing"
                className="text-sm font-medium text-blue-600 py-2 border-b border-gray-100"
                onClick={() => setIsMenuOpen(false)}
              >
                PRICING
              </Link>
              <Link
                href="/services"
                className="text-sm font-medium hover:text-blue-600 transition-colors py-2 border-b border-gray-100"
                onClick={() => setIsMenuOpen(false)}
              >
                SERVICES
              </Link>
              <Link
                href="/projects"
                className="text-sm font-medium hover:text-blue-600 transition-colors py-2 border-b border-gray-100"
                onClick={() => setIsMenuOpen(false)}
              >
                PROJECTS
              </Link>
              <Link
                href="/blog"
                className="text-sm font-medium hover:text-blue-600 transition-colors py-2 border-b border-gray-100"
                onClick={() => setIsMenuOpen(false)}
              >
                BLOG
              </Link>
              <Link
                href="/contact"
                className="text-sm font-medium hover:text-blue-600 transition-colors py-2 border-b border-gray-100"
                onClick={() => setIsMenuOpen(false)}
              >
                CONTACT
              </Link>
            </div>
          </div>
        )}
      </header>

      <section id="pricing" className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="w-full max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-black">Web Care Packages</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
              Comprehensive website maintenance and support packages to keep your digital presence running smoothly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* Standard Plan */}
            <Card className="bg-white border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6 sm:p-8">
                <div className="mb-6">
                  <h3 className="text-xl sm:text-2xl font-bold mb-2 text-black">Standard Plan</h3>
                  <div className="h-1 w-12 bg-blue-600 rounded-full" />
                </div>
                <div className="mb-6">
                  <span className="text-3xl sm:text-4xl font-bold text-black">₦500,000</span>
                  <span className="text-gray-600 text-sm sm:text-base">/year</span>
                </div>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-3">
                    <ChevronRight className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm sm:text-base">Domain & hosting renewal</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ChevronRight className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm sm:text-base">Monthly website maintenance</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ChevronRight className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm sm:text-base">Minor text & image edits (5/month)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ChevronRight className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm sm:text-base">Uptime monitoring</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ChevronRight className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm sm:text-base">WhatsApp support</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ChevronRight className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm sm:text-base">48-hour response time</span>
                  </li>
                </ul>
                <Link
                  href={`https://wa.me/+2348168522189?text=${encodeURIComponent("I am contacting you from your website, I am interested in the Standard Plan package, how long will it take to design this website?")}`}
                >
                  <Button className="w-full bg-black text-white hover:bg-blue-600">Get Started</Button>
                </Link>
              </CardContent>
            </Card>

            {/* Pro Plan */}
            <Card className="bg-white border-2 border-blue-600 hover:shadow-lg transition-all duration-300 transform md:scale-105">
              <div className="bg-blue-600 text-white text-center text-sm font-bold py-2">MOST POPULAR</div>
              <CardContent className="p-6 sm:p-8">
                <div className="mb-6">
                  <h3 className="text-xl sm:text-2xl font-bold mb-2 text-black">Pro Plan</h3>
                  <div className="h-1 w-12 bg-blue-600 rounded-full" />
                </div>
                <div className="mb-6">
                  <span className="text-3xl sm:text-4xl font-bold text-black">₦800,000</span>
                  <span className="text-gray-600 text-sm sm:text-base">/year</span>
                </div>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-3">
                    <ChevronRight className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm sm:text-base">Everything in Standard Plan</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ChevronRight className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm sm:text-base">3 major feature integrations yearly</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ChevronRight className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm sm:text-base">6 priority content updates monthly</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ChevronRight className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm sm:text-base">SEO monitoring & basic reports</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ChevronRight className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm sm:text-base">Priority WhatsApp support</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ChevronRight className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm sm:text-base">Google Meet video calls (2/month)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ChevronRight className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm sm:text-base">Instant response time</span>
                  </li>
                </ul>
                <Link
                  href={`https://wa.me/+2348168522189?text=${encodeURIComponent("I am contacting you from your website, I am interested in the Pro Plan package, how long will it take to design this website?")}`}
                >
                  <Button className="w-full bg-blue-600 text-white hover:bg-blue-700">Get Started</Button>
                </Link>
              </CardContent>
            </Card>

            {/* Premium Plan */}
            <Card className="bg-white border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6 sm:p-8">
                <div className="mb-6">
                  <h3 className="text-xl sm:text-2xl font-bold mb-2 text-black">Premium Plan</h3>
                  <div className="h-1 w-12 bg-blue-600 rounded-full" />
                </div>
                <div className="mb-6">
                  <span className="text-3xl sm:text-4xl font-bold text-black">₦1,300,000</span>
                  <span className="text-gray-600 text-sm sm:text-base">/year</span>
                </div>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-3">
                    <ChevronRight className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm sm:text-base">Everything in Pro Plan</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ChevronRight className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm sm:text-base">Unlimited content updates</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ChevronRight className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm sm:text-base">Advanced SEO optimization</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ChevronRight className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm sm:text-base">Monthly performance reports</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ChevronRight className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm sm:text-base">Dedicated account manager</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ChevronRight className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm sm:text-base">24/7 priority support</span>
                  </li>
                </ul>
                <Link
                  href={`https://wa.me/+2348168522189?text=${encodeURIComponent("I am contacting you from your website, I am interested in the Premium Plan package, how long will it take to design this website?")}`}
                >
                  <Button className="w-full bg-black text-white hover:bg-blue-600">Get Started</Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 sm:mt-16 text-center">
            <p className="text-gray-600 mb-4 text-sm sm:text-base">
              Need a custom plan? Contact us for a tailored solution.
            </p>
            <Link
              href={`https://wa.me/+2348168522189?text=${encodeURIComponent("I am contacting you from your website, I am interested in a Custom Plan package, how long will it take to design this website?")}`}
            >
              <Button
                variant="outline"
                className="border-black text-black hover:bg-blue-600 hover:text-white hover:border-blue-600 bg-transparent"
              >
                Contact for Custom Plan
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            <div className="space-y-4">
              <h3 className="text-lg sm:text-xl font-bold">RAVEDEV</h3>
              <p className="text-gray-400 text-sm">
                Digital agency crafting exceptional digital experiences for businesses.
              </p>
              <div className="flex gap-4">
                <Link
                  href="https://twitter.com/theravedev"
                  target="_blank"
                  className="text-gray-400 hover:text-blue-400"
                >
                  <Twitter className="h-4 w-4 sm:h-5 sm:w-5" />
                </Link>
                <Link
                  href="https://instagram.com/theravedev"
                  target="_blank"
                  className="text-gray-400 hover:text-blue-400"
                >
                  <Instagram className="h-4 w-4 sm:h-5 sm:w-5" />
                </Link>
                <Link
                  href="https://linkedin.com/company/ravedev"
                  target="_blank"
                  className="text-gray-400 hover:text-blue-400"
                >
                  <Linkedin className="h-4 w-4 sm:h-5 sm:w-5" />
                </Link>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-sm sm:text-base">Quick Links</h4>
              <div className="space-y-2">
                <Link href="/" className="block text-gray-400 hover:text-white text-sm">
                  Home
                </Link>
                <Link href="/about" className="block text-gray-400 hover:text-white text-sm">
                  About
                </Link>
                <Link href="/services" className="block text-gray-400 hover:text-white text-sm">
                  Services
                </Link>
                <Link href="/projects" className="block text-gray-400 hover:text-white text-sm">
                  Projects
                </Link>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-sm sm:text-base">Services</h4>
              <div className="space-y-2">
                <span className="block text-gray-400 text-sm">Web Development</span>
                <span className="block text-gray-400 text-sm">E-commerce Solutions</span>
                <span className="block text-gray-400 text-sm">Backend Development</span>
                <span className="block text-gray-400 text-sm">Cloud Solutions</span>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-sm sm:text-base">Contact</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <Mail className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                  <span className="break-all">teamravedev@gmail.com</span>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-6 sm:mt-8 pt-6 sm:pt-8 text-center text-gray-400 text-xs sm:text-sm">
            <p>&copy; {new Date().getFullYear()} Ravedev. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
