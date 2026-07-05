'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  BookMarked, ArrowLeft, Check, Star, CreditCard, ArrowRight,
  Clock, Download, Circle, Loader2,
} from 'lucide-react'
import { Button, Badge, Card, CardHeader, CardTitle, CardDescription, CardContent, SectionHeader } from '@/components/ui'
import { cn } from '@/lib/utils'
import Link from 'next/link'

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    features: ['1 active project', '5 AI generations', '3 character profiles', 'Basic covers', 'Standard export'],
    current: true,
  },
  {
    name: 'Pro',
    price: '$19',
    period: '/month',
    features: ['Unlimited projects', 'Unlimited AI generations', 'Unlimited characters', 'Premium cover AI', 'Print-Ready PDF export', 'KDP metadata tools', 'Series planning', 'Priority support'],
    current: false,
  },
]

const invoices = [
  { id: 'INV-001', date: 'Jun 1, 2026', amount: '$19.00', status: 'paid' as const },
  { id: 'INV-002', date: 'May 1, 2026', amount: '$19.00', status: 'paid' as const },
  { id: 'INV-003', date: 'Apr 1, 2026', amount: '$19.00', status: 'paid' as const },
]

export default function BillingPage() {
  const [loading, setLoading] = useState<'checkout' | 'portal' | null>(null)
  const [error, setError] = useState('')

  const handleStripeAction = async (action: 'create-checkout' | 'create-portal') => {
    setLoading(action === 'create-checkout' ? 'checkout' : 'portal')
    setError('')
    try {
      const res = await fetch('/api/billing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action }),
      })
      const json = await res.json()
      if (!json.success) {
        setError(json.error || 'Something went wrong')
        return
      }
      if (json.data?.url) {
        window.location.href = json.data.url
      }
    } catch {
      setError('Unable to connect. Please try again.')
    } finally {
      setLoading(null)
    }
  }
  return (
    <div className="min-h-screen bg-surface dark:bg-surface-dark">
      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-ink-950/80 backdrop-blur-xl border-b border-ink-100 dark:border-ink-800">
        <div className="flex items-center justify-between h-14 px-4 md:px-6 max-w-5xl mx-auto">
          <div className="flex items-center gap-3">
            <Link href="/settings" className="p-1.5 rounded-[8px] text-ink-400 hover:text-ink-600 hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors">
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <Link href="/" className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-[8px] bg-brand-600 flex items-center justify-center">
                <BookMarked className="h-4 w-4 text-white" strokeWidth={1.8} />
              </div>
              <span className="text-sm font-semibold text-ink-900 dark:text-ink-100">NoveeBook</span>
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 md:px-6 py-8">
        <SectionHeader title="Billing" description="Manage your subscription and payment history" className="mb-8" />

        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar nav */}
          <nav className="md:w-48 shrink-0">
            <Link
              href="/settings"
              className="flex items-center gap-3 px-3 py-2.5 rounded-[8px] text-sm font-medium text-ink-500 hover:text-ink-700 hover:bg-ink-50 dark:text-ink-400 dark:hover:text-ink-200 dark:hover:bg-ink-800 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Settings
            </Link>
            <div className="mt-1 px-3 py-2.5 rounded-[8px] text-sm font-medium bg-brand-50 dark:bg-brand-950/30 text-brand-700 dark:text-brand-300 flex items-center gap-3">
              <CreditCard className="h-4 w-4" />
              Billing
            </div>
          </nav>

          {/* Content */}
          <div className="flex-1 min-w-0 space-y-6">
            {/* Current Plan */}
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
              <Card variant="default" padding="lg">
                <CardHeader>
                  <CardTitle>Current Plan</CardTitle>
                  <CardDescription>You are currently on the Free plan</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {plans.map((plan) => (
                      <div
                        key={plan.name}
                        className={cn(
                          'relative rounded-[12px] p-5 border transition-shadow',
                          plan.current
                            ? 'bg-white dark:bg-ink-900 border-brand-200 dark:border-brand-800 shadow-soft'
                            : 'bg-white dark:bg-ink-900/60 border-ink-200 dark:border-ink-800'
                        )}
                      >
                        {!plan.current && (
                          <div className="absolute -top-2.5 left-4">
                            <Badge variant="premium" size="sm"><Star className="h-2.5 w-2.5 mr-0.5 fill-current" />Pro</Badge>
                          </div>
                        )}
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="text-base font-semibold text-ink-900 dark:text-ink-100">{plan.name}</h3>
                          {plan.current && <Badge variant="brand" size="sm" dot>Current</Badge>}
                        </div>
                        <div className="mb-3">
                          <span className="text-2xl font-bold text-ink-900 dark:text-ink-100">{plan.price}</span>
                          <span className="text-xs text-ink-400 ml-1">{plan.period}</span>
                        </div>
                        <ul className="space-y-2 mb-4">
                          {plan.features.map((f) => (
                            <li key={f} className="flex items-start gap-2 text-xs">
                              <Check className={cn('h-3.5 w-3.5 shrink-0 mt-0.5', plan.current ? 'text-brand-500' : 'text-emerald-500')} />
                              <span className="text-ink-600 dark:text-ink-300">{f}</span>
                            </li>
                          ))}
                        </ul>
                        {plan.current ? (
                          <Button variant="outline" fullWidth size="sm" disabled>
                            Current Plan
                          </Button>
                        ) : (
                          <Button
                            variant="primary"
                            fullWidth
                            size="sm"
                            loading={loading === 'checkout'}
                            onClick={() => handleStripeAction('create-checkout')}
                          >
                            <ArrowRight className="h-3.5 w-3.5 mr-1.5" />
                            Upgrade to Pro
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Subscription Status */}
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <Card variant="default" padding="lg">
                <CardHeader>
                  <CardTitle>Subscription</CardTitle>
                  <CardDescription>Your subscription details</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between py-2 border-b border-ink-100 dark:border-ink-800">
                      <span className="text-sm text-ink-500 dark:text-ink-400">Status</span>
                      <Badge variant="success" size="md" dot>Active</Badge>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-ink-100 dark:border-ink-800">
                      <span className="text-sm text-ink-500 dark:text-ink-400">Plan</span>
                      <span className="text-sm font-medium text-ink-900 dark:text-ink-100">Free</span>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-ink-100 dark:border-ink-800">
                      <span className="text-sm text-ink-500 dark:text-ink-400">Next billing</span>
                      <span className="text-sm text-ink-600 dark:text-ink-300">N/A (Free plan)</span>
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <span className="text-sm text-ink-500 dark:text-ink-400">Payment method</span>
                      <span className="text-sm text-ink-600 dark:text-ink-300">None on file</span>
                    </div>
                  </div>
                  {error && (
                    <div className="mb-4 p-3 rounded-[10px] bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800">
                      <p className="text-xs text-red-600 dark:text-red-400">{error}</p>
                    </div>
                  )}
                  <div className="flex gap-3">
                    <Button
                      variant="primary"
                      loading={loading === 'checkout'}
                      onClick={() => handleStripeAction('create-checkout')}
                    >
                      {loading === 'checkout' ? null : <CreditCard className="h-4 w-4 mr-1.5" />}
                      Upgrade to Pro
                    </Button>
                    <Button
                      variant="outline"
                      loading={loading === 'portal'}
                      onClick={() => handleStripeAction('create-portal')}
                    >
                      Manage Subscription
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Payment History */}
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <Card variant="default" padding="lg">
                <CardHeader>
                  <CardTitle>Payment History</CardTitle>
                  <CardDescription>Recent invoices and payments</CardDescription>
                </CardHeader>
                <CardContent>
                  {invoices.length === 0 ? (
                    <div className="text-center py-8">
                      <p className="text-sm text-ink-400 dark:text-ink-500">No payment history yet</p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {invoices.map((inv) => (
                        <div
                          key={inv.id}
                          className="flex items-center justify-between py-3 px-3 rounded-[8px] hover:bg-ink-50 dark:hover:bg-ink-800/50 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-[8px] bg-ink-100 dark:bg-ink-800 flex items-center justify-center">
                              <FileIcon />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-ink-900 dark:text-ink-100">{inv.id}</p>
                              <p className="text-xs text-ink-400">{inv.date}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="text-sm font-medium text-ink-900 dark:text-ink-100">{inv.amount}</span>
                            <Badge variant="success" size="sm">Paid</Badge>
                            <button className="p-1.5 text-ink-400 hover:text-ink-600 dark:hover:text-ink-200 transition-colors" aria-label="Download invoice">
                              <Download className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

function FileIcon() {
  return (
    <svg className="h-4 w-4 text-ink-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
    </svg>
  )
}