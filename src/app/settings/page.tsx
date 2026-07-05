'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  BookMarked, User, Shield, Moon, Sun, CheckCircle, ArrowLeft,
  ChevronRight, Mail, Save, Eye, EyeOff, Loader2,
} from 'lucide-react'
import { Button, Input, Badge, Card, CardHeader, CardTitle, CardDescription, CardContent, SectionHeader } from '@/components/ui'
import { cn } from '@/lib/utils'
import Link from 'next/link'

/* ============================================================
   SETTINGS LAYOUT
   ============================================================ */

type SettingsTab = 'profile' | 'account'

const tabs: { id: SettingsTab; label: string; icon: typeof User }[] = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'account', label: 'Account', icon: Shield },
]

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>('profile')
  const [darkMode, setDarkMode] = useState(false)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  // Profile form
  const [name, setName] = useState('Jane Doe')
  const [email, setEmail] = useState('jane@example.com')

  // Password form
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [passwordError, setPasswordError] = useState('')
  const [passwordSuccess, setPasswordSuccess] = useState(false)

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
    document.documentElement.classList.toggle('dark')
  }

  const handleSaveProfile = async () => {
    setSaving(true)
    setSaved(false)
    await new Promise((r) => setTimeout(r, 1000))
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setPasswordError('')
    setPasswordSuccess(false)

    if (!currentPassword) { setPasswordError('Current password is required'); return }
    if (!newPassword || newPassword.length < 8) { setPasswordError('New password must be at least 8 characters'); return }
    if (newPassword !== confirmPassword) { setPasswordError('Passwords do not match'); return }

    setSaving(true)
    await new Promise((r) => setTimeout(r, 1500))
    setSaving(false)
    setPasswordSuccess(true)
    setCurrentPassword('')
    setNewPassword('')
    setConfirmPassword('')
  }

  return (
    <div className="min-h-screen bg-surface dark:bg-surface-dark">
      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-ink-950/80 backdrop-blur-xl border-b border-ink-100 dark:border-ink-800">
        <div className="flex items-center justify-between h-14 px-4 md:px-6 max-w-5xl mx-auto">
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="p-1.5 rounded-[8px] text-ink-400 hover:text-ink-600 hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors">
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <Link href="/" className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-[8px] bg-brand-600 flex items-center justify-center">
                <BookMarked className="h-4 w-4 text-white" strokeWidth={1.8} />
              </div>
              <span className="text-sm font-semibold text-ink-900 dark:text-ink-100">NoveeBook</span>
            </Link>
          </div>
          <div className="w-7 h-7 rounded-full bg-brand-100 dark:bg-brand-800 flex items-center justify-center text-[11px] font-semibold text-brand-700 dark:text-brand-300">
            JD
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 md:px-6 py-8">
        <SectionHeader title="Settings" description="Manage your account and preferences" className="mb-8" />

        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar tabs */}
          <nav className="md:w-48 shrink-0 space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'w-full flex items-center gap-3 px-3 py-2.5 rounded-[8px] text-sm font-medium transition-colors text-left',
                  activeTab === tab.id
                    ? 'bg-brand-50 dark:bg-brand-950/30 text-brand-700 dark:text-brand-300'
                    : 'text-ink-500 hover:text-ink-700 hover:bg-ink-50 dark:text-ink-400 dark:hover:text-ink-200 dark:hover:bg-ink-800'
                )}
              >
                <tab.icon className="h-4 w-4 shrink-0" />
                {tab.label}
              </button>
            ))}
            <Link
              href="/settings/billing"
              className={cn(
                'w-full flex items-center gap-3 px-3 py-2.5 rounded-[8px] text-sm font-medium transition-colors',
                'text-ink-500 hover:text-ink-700 hover:bg-ink-50 dark:text-ink-400 dark:hover:text-ink-200 dark:hover:bg-ink-800'
              )}
            >
              <ChevronRight className="h-4 w-4 shrink-0" />
              Billing
            </Link>
          </nav>

          {/* Content */}
          <div className="flex-1 min-w-0 space-y-6">
            {activeTab === 'profile' && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                {/* Profile card */}
                <Card variant="default" padding="lg">
                  <CardHeader>
                    <CardTitle>Profile</CardTitle>
                    <CardDescription>Your name and email are used across NoveeBook</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-14 h-14 rounded-full bg-brand-100 dark:bg-brand-800 flex items-center justify-center text-lg font-semibold text-brand-700 dark:text-brand-300">
                        JD
                      </div>
                      <Button variant="ghost" size="sm">Change avatar</Button>
                    </div>
                    <Input label="Full name" value={name} onChange={(e) => setName(e.target.value)} />
                    <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} leftIcon={<Mail className="h-4 w-4" />} />
                    <div className="flex items-center justify-between pt-2">
                      {saved && (
                        <span className="text-xs text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                          <CheckCircle className="h-3.5 w-3.5" /> Saved
                        </span>
                      )}
                      <div className="ml-auto">
                        <Button variant="primary" loading={saving} onClick={handleSaveProfile}>
                          {saving ? 'Saving...' : 'Save Changes'}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Theme card */}
                <Card variant="default" padding="lg">
                  <CardHeader>
                    <CardTitle>Appearance</CardTitle>
                    <CardDescription>Choose your preferred theme</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {darkMode ? <Moon className="h-5 w-5 text-ink-600" /> : <Sun className="h-5 w-5 text-ink-600" />}
                        <div>
                          <p className="text-sm font-medium text-ink-900 dark:text-ink-100">Dark mode</p>
                          <p className="text-xs text-ink-500">Switch between light and dark appearance</p>
                        </div>
                      </div>
                      <button
                        onClick={toggleDarkMode}
                        className={cn(
                          'relative w-11 h-6 rounded-full transition-colors duration-200',
                          darkMode ? 'bg-brand-600' : 'bg-ink-200 dark:bg-ink-700'
                        )}
                        aria-label="Toggle dark mode"
                      >
                        <div className={cn(
                          'absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-soft transition-transform duration-200',
                          darkMode && 'translate-x-5'
                        )} />
                      </button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {activeTab === 'account' && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                {/* Email verification */}
                <Card variant="default" padding="lg">
                  <CardHeader>
                    <CardTitle>Email Verification</CardTitle>
                    <CardDescription>Manage your email verification status</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="h-5 w-5 text-emerald-500" />
                        <div>
                          <p className="text-sm font-medium text-ink-900 dark:text-ink-100">jane@example.com</p>
                          <Badge variant="success" size="sm" dot>Verified</Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Change password */}
                <Card variant="default" padding="lg">
                  <CardHeader>
                    <CardTitle>Change Password</CardTitle>
                    <CardDescription>Update your account password</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleChangePassword} className="space-y-4">
                      {passwordError && (
                        <div className="p-3 rounded-[10px] bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800">
                          <p className="text-xs text-red-600 dark:text-red-400">{passwordError}</p>
                        </div>
                      )}
                      {passwordSuccess && (
                        <div className="p-3 rounded-[10px] bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
                          <p className="text-xs text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                            <CheckCircle className="h-3.5 w-3.5" /> Password updated successfully
                          </p>
                        </div>
                      )}
                      <Input
                        label="Current password"
                        type={showPassword ? 'text' : 'password'}
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                      />
                      <div className="relative">
                        <Input
                          label="New password"
                          type={showPassword ? 'text' : 'password'}
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          helpText="At least 8 characters"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3.5 top-[38px] text-ink-400 hover:text-ink-600 transition-colors"
                          aria-label={showPassword ? 'Hide' : 'Show'}
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                      <Input
                        label="Confirm new password"
                        type={showPassword ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                      />
                      <Button type="submit" variant="primary" loading={saving}>
                        {saving ? 'Updating...' : 'Update Password'}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}