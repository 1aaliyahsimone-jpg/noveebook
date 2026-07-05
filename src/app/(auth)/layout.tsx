import { BookMarked } from 'lucide-react'
import Link from 'next/link'

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-surface dark:bg-surface-dark">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-5">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-[10px] bg-brand-600 flex items-center justify-center shadow-soft group-hover:shadow-card transition-shadow">
            <BookMarked className="h-4.5 w-4.5 text-white" strokeWidth={1.8} />
          </div>
          <span className="text-base font-semibold tracking-tight text-ink-900 dark:text-ink-100">
            NoveeBook
          </span>
        </Link>
      </header>

      {/* Content */}
      <main className="flex-1 flex items-center justify-center px-4 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="text-center py-6">
        <p className="text-xs text-ink-400 dark:text-ink-500">
          &copy; {new Date().getFullYear()} NoveeBook. All rights reserved.
        </p>
      </footer>
    </div>
  )
}