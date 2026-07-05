'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { BookMarked, Mail, CheckCircle, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui'
import Link from 'next/link'

type Status = 'pending' | 'success' | 'error'

export default function VerifyEmailPage() {
  const [status, setStatus] = useState<Status>('pending')

  const handleResend = async () => {
    await new Promise((r) => setTimeout(r, 1000))
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="w-full max-w-sm text-center"
    >
      <div className="flex justify-center mb-8">
        <div className="w-12 h-12 rounded-[14px] bg-brand-600 flex items-center justify-center shadow-soft">
          <BookMarked className="h-6 w-6 text-white" strokeWidth={1.8} />
        </div>
      </div>

      {status === 'pending' && (
        <>
          <div className="flex justify-center mb-6">
            <div className="w-14 h-14 rounded-full bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center">
              <Mail className="h-7 w-7 text-brand-600 dark:text-brand-400" />
            </div>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-ink-900 dark:text-ink-100">Check your inbox</h1>
          <p className="mt-2 text-sm text-ink-500 dark:text-ink-400 leading-relaxed max-w-xs mx-auto">
            We&apos;ve sent a verification email. Click the link in the email to verify your account.
          </p>
          <div className="mt-8 space-y-3">
            <Button variant="primary" fullWidth onClick={handleResend}>
              Resend verification email
            </Button>
            <Button variant="ghost" fullWidth onClick={() => setStatus('success')}>
              I&apos;ve verified my email
            </Button>
          </div>
          <p className="mt-6 text-xs text-ink-400 dark:text-ink-500">
            Didn&apos;t receive it? Check your spam folder.
          </p>
        </>
      )}

      {status === 'success' && (
        <>
          <div className="flex justify-center mb-6">
            <div className="w-14 h-14 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
              <CheckCircle className="h-7 w-7 text-emerald-600 dark:text-emerald-400" />
            </div>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-ink-900 dark:text-ink-100">Email verified!</h1>
          <p className="mt-2 text-sm text-ink-500 dark:text-ink-400">
            Your email has been verified. You can now start publishing.
          </p>
          <div className="mt-8">
            <Link href="/dashboard">
              <Button variant="primary" fullWidth>Go to Dashboard</Button>
            </Link>
          </div>
        </>
      )}

      {status === 'error' && (
        <>
          <div className="flex justify-center mb-6">
            <div className="w-14 h-14 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
              <Mail className="h-7 w-7 text-red-600 dark:text-red-400" />
            </div>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-ink-900 dark:text-ink-100">Verification failed</h1>
          <p className="mt-2 text-sm text-ink-500 dark:text-ink-400">
            This link is invalid or has expired. Request a new verification email.
          </p>
          <div className="mt-8 space-y-3">
            <Button variant="primary" fullWidth onClick={handleResend}>
              Resend verification
            </Button>
            <Link href="/login">
              <Button variant="ghost" fullWidth>Back to sign in</Button>
            </Link>
          </div>
        </>
      )}

      <Link
        href="/login"
        className="mt-6 inline-flex items-center justify-center gap-1.5 text-xs font-medium text-ink-500 hover:text-ink-700 dark:text-ink-400 dark:hover:text-ink-200 transition-colors"
      >
        Back to sign in
      </Link>
    </motion.div>
  )
}