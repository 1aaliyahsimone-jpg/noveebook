'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { BookMarked, Mail, ArrowLeft, CheckCircle } from 'lucide-react'
import { Button, Input } from '@/components/ui'
import Link from 'next/link'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!email) { setError('Email is required'); return }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError('Enter a valid email'); return }
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1500))
    setLoading(false)
    setSent(true)
  }

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="w-full max-w-sm text-center"
      >
        <div className="flex justify-center mb-6">
          <div className="w-14 h-14 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
            <CheckCircle className="h-7 w-7 text-emerald-600 dark:text-emerald-400" />
          </div>
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-ink-900 dark:text-ink-100">Check your email</h1>
        <p className="mt-2 text-sm text-ink-500 dark:text-ink-400 leading-relaxed">
          If an account exists with <span className="font-medium text-ink-700 dark:text-ink-300">{email}</span>,
          we&apos;ve sent password reset instructions.
        </p>
        <div className="mt-8">
          <Button variant="primary" fullWidth onClick={() => setSent(false)}>
            Send again
          </Button>
        </div>
        <Link
          href="/login"
          className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-ink-500 hover:text-ink-700 dark:text-ink-400 dark:hover:text-ink-200 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to sign in
        </Link>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="w-full max-w-sm"
    >
      <div className="flex justify-center mb-8">
        <div className="w-12 h-12 rounded-[14px] bg-brand-600 flex items-center justify-center shadow-soft">
          <BookMarked className="h-6 w-6 text-white" strokeWidth={1.8} />
        </div>
      </div>

      <h1 className="text-2xl font-bold tracking-tight text-center text-ink-900 dark:text-ink-100">
        Reset your password
      </h1>
      <p className="mt-2 text-sm text-center text-ink-500 dark:text-ink-400">
        Enter your email and we&apos;ll send you a reset link
      </p>

      {error && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 p-3 rounded-[10px] bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800"
        >
          <p className="text-xs text-red-600 dark:text-red-400 text-center">{error}</p>
        </motion.div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <Input
          label="Email address"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          leftIcon={<Mail className="h-4 w-4" />}
          disabled={loading}
        />
        <Button type="submit" variant="primary" fullWidth size="lg" loading={loading}>
          {loading ? 'Sending...' : 'Send Reset Link'}
        </Button>
      </form>

      <Link
        href="/login"
        className="mt-6 flex items-center justify-center gap-1.5 text-xs font-medium text-ink-500 hover:text-ink-700 dark:text-ink-400 dark:hover:text-ink-200 transition-colors"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to sign in
      </Link>
    </motion.div>
  )
}