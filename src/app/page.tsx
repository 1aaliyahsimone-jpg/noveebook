'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import {
  Sparkles, PenTool, User, Image as ImageIcon, BookOpen, FileText, BarChart3,
  Layers, ArrowRight, Check, Star, Menu, X, BookMarked,
} from 'lucide-react'
import { Button, Badge, Card, CardTitle } from '@/components/ui'
import { cn } from '@/lib/utils'
import Link from 'next/link'

/* ============================================================
   ANIMATION HELPERS
   ============================================================ */

function FadeInUp({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function StaggerItem({ children, index = 0 }: { children: React.ReactNode; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </motion.div>
  )
}

/* ============================================================
   FEATURE DATA
   ============================================================ */

const features = [
  { icon: PenTool, title: 'Story Generator', description: 'AI-powered story outlines and chapter breakdowns. Go from blank page to structured draft in minutes.' },
  { icon: User, title: 'Character Creator', description: 'Build rich character profiles with backstories, traits, and visual references. Keep your cast consistent.' },
  { icon: ImageIcon, title: 'Cover Builder', description: 'Design professional KDP covers with AI-generated art, smart templates, and precise trim calculations.' },
  { icon: BookOpen, title: 'Interior Pages', description: 'Format your book interior with elegant typography, illustrated spreads, and page-by-page preview.' },
  { icon: FileText, title: 'PDF Export', description: 'One-click KDP-ready PDF export. Print-Ready PDF with proper bleeds, margins, and color profiles.' },
  { icon: BarChart3, title: 'KDP Metadata', description: 'Smart keyword research, category suggestions, and listing optimization to help readers find your book.' },
  { icon: Layers, title: 'Series Planner', description: 'Map out entire series with consistent branding, cross-book references, and release scheduling.' },
]

const plans = [
  {
    name: 'Free', price: '$0', period: 'forever',
    description: 'Perfect for exploring NoveeBook and starting your first project.',
    features: ['1 active project', '5 AI story generations', '3 character profiles', 'Basic covers', 'Standard export quality'],
    cta: 'Get Started Free', variant: 'outline' as const,
  },
  {
    name: 'Pro', price: '$19', period: '/month',
    description: 'Unlock unlimited publishing power for serious authors and creators.',
    features: ['Unlimited projects', 'Unlimited AI generations', 'Unlimited characters', 'Premium cover AI', 'Print-Ready PDF export', 'KDP metadata tools', 'Series planning', 'Priority support'],
    cta: 'Start Pro Trial', variant: 'primary' as const, popular: true,
  },
]

/* ============================================================
   NAVBAR
   ============================================================ */

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={cn(
      'fixed top-0 inset-x-0 z-50 transition-all duration-300',
      scrolled
        ? 'bg-white/80 dark:bg-ink-950/80 backdrop-blur-xl border-b border-ink-100/50 dark:border-ink-800/50'
        : 'bg-transparent'
    )}>
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-[10px] bg-brand-600 flex items-center justify-center shadow-soft group-hover:shadow-card transition-shadow">
            <BookMarked className="h-4.5 w-4.5 text-white" strokeWidth={1.8} />
          </div>
          <span className="text-base font-semibold tracking-tight text-ink-900 dark:text-ink-100">NoveeBook</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm font-medium text-ink-500 hover:text-ink-900 dark:text-ink-400 dark:hover:text-ink-100 transition-colors">Features</a>
          <a href="#pricing" className="text-sm font-medium text-ink-500 hover:text-ink-900 dark:text-ink-400 dark:hover:text-ink-100 transition-colors">Pricing</a>
          <div className="flex items-center gap-3">
            <Link href="/login"><Button variant="ghost" size="sm">Log In</Button></Link>
            <Link href="/signup"><Button variant="primary" size="sm">Get Started</Button></Link>
          </div>
        </div>

        <button className="md:hidden p-2 text-ink-600 dark:text-ink-300" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white dark:bg-ink-950 border-t border-ink-100 dark:border-ink-800 overflow-hidden"
          >
            <div className="px-6 py-4 space-y-3">
              <a href="#features" className="block text-sm font-medium text-ink-600 dark:text-ink-300 py-2" onClick={() => setMobileOpen(false)}>Features</a>
              <a href="#pricing" className="block text-sm font-medium text-ink-600 dark:text-ink-300 py-2" onClick={() => setMobileOpen(false)}>Pricing</a>
              <div className="pt-2 flex flex-col gap-2">
                <Link href="/login"><Button variant="ghost" fullWidth>Log In</Button></Link>
                <Link href="/signup"><Button variant="primary" fullWidth>Get Started</Button></Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

/* ============================================================
   HERO
   ============================================================ */

function HeroSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 120])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <section ref={ref} className="relative min-h-[90vh] flex items-center pt-24 pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-brand-50/60 via-white to-white dark:from-brand-950/30 dark:via-ink-950 dark:to-ink-950 pointer-events-none" />
      <div className="absolute top-1/4 right-[-10%] w-[400px] h-[400px] rounded-full bg-brand-200/20 dark:bg-brand-800/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-[-5%] w-[300px] h-[300px] rounded-full bg-amber-200/20 dark:bg-amber-900/10 blur-[100px] pointer-events-none" />

      <motion.div style={{ y, opacity }} className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
            <Badge variant="brand" size="lg" dot className="mb-6">AI-Powered Publishing Studio</Badge>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-ink-900 dark:text-ink-100 leading-[1.08]">
            From idea to{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-brand-400">
              published book
            </span>
            <br />
            in one workspace
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-6 text-lg sm:text-xl text-ink-500 dark:text-ink-400 max-w-xl mx-auto leading-relaxed">
            NoveeBook gives independent authors everything they need — story AI, character tools, cover design, interior formatting, and KDP export — all beautifully integrated.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/signup"><Button variant="primary" size="xl" className="min-w-[180px]">Start Creating Free<ArrowRight className="h-5 w-5 ml-1" /></Button></Link>
            <a href="#features"><Button variant="ghost" size="xl"><Sparkles className="h-5 w-5 mr-2" />See Features</Button></a>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-16 flex flex-col items-center gap-3">
            <div className="flex -space-x-2">
              {['#2f5d50', '#4fa28a', '#7bbfa8', '#acd7c8', '#2a5a4d'].map((color, i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white dark:border-ink-950 ring-1 ring-ink-200/30 dark:ring-ink-700/30" style={{ backgroundColor: color }} />
              ))}
            </div>
            <p className="text-sm text-ink-400 dark:text-ink-500">Trusted by independent authors publishing on Amazon KDP</p>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }} className="mt-20 relative mx-auto max-w-4xl">
          <div className="relative rounded-2xl bg-white dark:bg-ink-900 shadow-elevated border border-ink-100 dark:border-ink-800 overflow-hidden">
            <div className="h-10 bg-ink-50 dark:bg-ink-800/60 border-b border-ink-100 dark:border-ink-800 flex items-center px-4 gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-amber-400" />
              <div className="w-3 h-3 rounded-full bg-emerald-400" />
              <div className="ml-4 text-[11px] text-ink-400 font-medium">NoveeBook — My Fantasy Novel</div>
            </div>
            <div className="p-8 md:p-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-2 h-2 rounded-full bg-brand-500" />
                <span className="text-xs font-medium text-ink-400 uppercase tracking-wider">Chapter 1 • The Awakening</span>
              </div>
              <div className="space-y-4">
                <div className="h-4 bg-ink-100 dark:bg-ink-800 rounded-[4px] w-3/4" />
                <div className="h-4 bg-ink-100 dark:bg-ink-800 rounded-[4px] w-full" />
                <div className="h-4 bg-ink-100 dark:bg-ink-800 rounded-[4px] w-5/6" />
                <div className="h-4 bg-ink-100 dark:bg-ink-800 rounded-[4px] w-2/3" />
                <div className="h-4 bg-ink-100 dark:bg-ink-800 rounded-[4px] w-4/5" />
              </div>
              <div className="mt-6 flex items-center gap-4">
                <div className="flex items-center gap-2 text-xs text-ink-400"><PenTool className="h-3.5 w-3.5" /> AI Assisted</div>
                <div className="flex items-center gap-2 text-xs text-ink-400"><Check className="h-3.5 w-3.5" /> 1,240 words</div>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-3 -right-3 bg-brand-600 text-white text-xs font-semibold px-3 py-1.5 rounded-[8px] shadow-elevated">KDP Ready ✓</div>
        </motion.div>
      </motion.div>
    </section>
  )
}

/* ============================================================
   FEATURES GRID
   ============================================================ */

const featureGradients = [
  'from-brand-500 to-brand-700',
  'from-brand-400 to-brand-600',
  'from-emerald-500 to-brand-700',
  'from-brand-500 to-brand-800',
  'from-teal-500 to-brand-600',
  'from-brand-400 to-emerald-600',
  'from-brand-500 to-ink-700',
]

function FeaturesSection() {
  return (
    <section id="features" className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <FadeInUp>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="brand" size="lg" className="mb-4">Everything you need</Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-ink-900 dark:text-ink-100">Your entire publishing workflow</h2>
            <p className="mt-4 text-lg text-ink-500 dark:text-ink-400">Seven integrated tools that work together — from the first spark of an idea to the final KDP upload.</p>
          </div>
        </FadeInUp>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {features.map((feature, i) => (
            <StaggerItem key={feature.title} index={i}>
              <Card variant="bordered" padding="lg" hoverable className="h-full group transition-shadow duration-300">
                <div className={cn('w-10 h-10 rounded-[10px] flex items-center justify-center mb-4 bg-gradient-to-br shadow-soft text-white', featureGradients[i])}>
                  <feature.icon className="h-5 w-5" strokeWidth={1.8} />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
                <p className="mt-2 text-sm text-ink-500 dark:text-ink-400 leading-relaxed">{feature.description}</p>
              </Card>
            </StaggerItem>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   HOW IT WORKS
   ============================================================ */

const steps = [
  { number: '01', title: 'Write with AI', description: 'Describe your idea and NoveeBook generates outlines, chapters, and character profiles. Refine and edit naturally.', color: 'bg-brand-500' },
  { number: '02', title: 'Design & Format', description: 'Build your cover with AI art, format interiors with beautiful typography, and preview every page.', color: 'bg-brand-400' },
  { number: '03', title: 'Export & Publish', description: 'Generate a KDP-ready Print-Ready PDF with correct bleeds, margins, and color profiles. Upload and publish.', color: 'bg-brand-600' },
]

function HowItWorks() {
  return (
    <section className="relative py-24 md:py-32 bg-brand-50/40 dark:bg-ink-900/40">
      <div className="max-w-6xl mx-auto px-6">
        <FadeInUp>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="brand" size="lg" className="mb-4">How it works</Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-ink-900 dark:text-ink-100">Three steps to publish</h2>
            <p className="mt-4 text-lg text-ink-500 dark:text-ink-400">From a blank page to a published book on Amazon KDP — in dramatically less time.</p>
          </div>
        </FadeInUp>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {steps.map((step, i) => (
            <FadeInUp key={step.title} delay={i * 0.15}>
              <div className="text-center">
                <div className={cn('w-14 h-14 rounded-[14px] flex items-center justify-center mx-auto mb-5 text-white text-sm font-bold shadow-soft', step.color)}>
                  {step.number}
                </div>
                <h3 className="text-lg font-semibold text-ink-900 dark:text-ink-100 mb-3">{step.title}</h3>
                <p className="text-sm text-ink-500 dark:text-ink-400 leading-relaxed max-w-xs mx-auto">{step.description}</p>
              </div>
            </FadeInUp>
          ))}
        </div>

        <div className="hidden md:block absolute top-[45%] left-[20%] right-[20%] h-px bg-gradient-to-r from-transparent via-ink-200 dark:via-ink-700 to-transparent pointer-events-none" />
      </div>
    </section>
  )
}

/* ============================================================
   PRICING
   ============================================================ */

function PricingSection() {
  const [annual, setAnnual] = useState(false)

  return (
    <section id="pricing" className="relative py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-6">
        <FadeInUp>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Badge variant="brand" size="lg" className="mb-4">Simple pricing</Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-ink-900 dark:text-ink-100">Start free, upgrade when you&apos;re ready</h2>
            <p className="mt-4 text-lg text-ink-500 dark:text-ink-400">No hidden fees. No credit card required to start.</p>
          </div>
        </FadeInUp>

        <FadeInUp delay={0.1}>
          <div className="flex items-center justify-center gap-3 mb-12">
            <span className={cn('text-sm font-medium', !annual ? 'text-ink-900 dark:text-ink-100' : 'text-ink-400')}>Monthly</span>
            <button onClick={() => setAnnual(!annual)}
              className={cn('relative w-12 h-6 rounded-full transition-colors duration-200', annual ? 'bg-brand-600' : 'bg-ink-200 dark:bg-ink-700')}
              aria-label="Toggle billing period">
              <div className={cn('absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-soft transition-transform duration-200', annual && 'translate-x-6')} />
            </button>
            <span className={cn('text-sm font-medium', annual ? 'text-ink-900 dark:text-ink-100' : 'text-ink-400')}>
              Annual <Badge variant="brand" size="sm" className="ml-2">Save 20%</Badge>
            </span>
          </div>
        </FadeInUp>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {plans.map((plan, i) => (
            <FadeInUp key={plan.name} delay={0.15 + i * 0.1}>
              <div className={cn(
                'relative rounded-[16px] p-8 border transition-shadow duration-300',
                plan.popular
                  ? 'bg-white dark:bg-ink-900 border-brand-200 dark:border-brand-800 shadow-elevated'
                  : 'bg-white dark:bg-ink-900/60 border-ink-200 dark:border-ink-800 shadow-soft'
              )}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge variant="premium" size="md"><Star className="h-3 w-3 mr-1 fill-current" />Most Popular</Badge>
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-ink-900 dark:text-ink-100">{plan.name}</h3>
                  <p className="text-sm text-ink-500 dark:text-ink-400 mt-1">{plan.description}</p>
                </div>
                <div className="mb-6">
                  <span className="text-3xl font-bold text-ink-900 dark:text-ink-100">{annual ? '$15' : plan.price}</span>
                  <span className="text-sm text-ink-400 ml-1.5">{annual ? '/month, billed annually' : plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <Check className={cn('h-4 w-4 shrink-0 mt-0.5', plan.popular ? 'text-brand-600' : 'text-ink-400')} />
                      <span className="text-ink-600 dark:text-ink-300">{f}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/signup"><Button variant={plan.variant} fullWidth size="lg">{plan.cta}</Button></Link>
              </div>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   CTA SECTION
   ============================================================ */

function CtaSection() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-600 via-brand-700 to-ink-900" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(255,255,255,0.1)_0%,_transparent_60%)] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <FadeInUp>
          <Badge variant="premium" size="lg" className="mb-4 bg-white/10 text-white backdrop-blur-sm border-white/20">Start publishing today</Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">Your book is waiting to be written</h2>
          <p className="mt-4 text-lg text-white/70 max-w-lg mx-auto">Join thousands of independent authors who publish on Amazon KDP with NoveeBook. No credit card required.</p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/signup"><Button variant="secondary" size="xl" className="bg-white text-ink-900 hover:bg-white/90 min-w-[200px]">Start Creating Free<ArrowRight className="h-5 w-5 ml-1" /></Button></Link>
            <a href="#features"><Button variant="ghost" size="xl" className="text-white hover:bg-white/10"><Sparkles className="h-5 w-5 mr-2" />Take the Tour</Button></a>
          </div>
        </FadeInUp>
      </div>
    </section>
  )
}

/* ============================================================
   FOOTER
   ============================================================ */

function FooterSection() {
  return (
    <footer className="bg-ink-950 text-ink-400 py-12 border-t border-ink-800/50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-[8px] bg-brand-600 flex items-center justify-center">
              <BookMarked className="h-4 w-4 text-white" strokeWidth={1.8} />
            </div>
            <span className="text-sm font-semibold text-white">NoveeBook</span>
          </div>
          <nav className="flex items-center gap-6 text-sm">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </nav>
          <p className="text-xs text-ink-500">&copy; {new Date().getFullYear()} NoveeBook. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

/* ============================================================
   PAGE
   ============================================================ */

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <HowItWorks />
        <PricingSection />
        <CtaSection />
      </main>
      <FooterSection />
    </>
  )
}