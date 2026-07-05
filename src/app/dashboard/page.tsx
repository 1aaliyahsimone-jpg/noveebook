'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Plus, Search, Star, Clock, MoreHorizontal, BookMarked,
  Copy, Archive, Trash2, Edit3, FileText, BarChart3,
  Sparkles, BookOpen, PenTool, Image,
} from 'lucide-react'
import { Button, Input, Badge, Card, CardHeader, CardTitle, CardContent, Skeleton, SkeletonCard, DropdownMenu, EmptyState } from '@/components/ui'
import { cn } from '@/lib/utils'
import Link from 'next/link'

/* ============================================================
   TYPES
   ============================================================ */

interface DbProject {
  id: string
  user_id: string
  title: string
  description: string | null
  cover_image: string | null
  status: 'draft' | 'in_progress' | 'completed' | 'exported'
  created_at: number
  updated_at: number
}

interface Project {
  id: string
  title: string
  description: string | null
  status: DbProject['status']
  lastEdited: Date
  progress: number
  favorite: boolean
  type: 'childrens-book' | 'novel' | 'nonfiction' | 'comic'
}

/* ============================================================
   HELPERS
   ============================================================ */

const statusProgress: Record<DbProject['status'], number> = {
  draft: 10,
  in_progress: 45,
  completed: 90,
  exported: 100,
}

// Infer a project type from the title for visual variety
function inferType(title: string): Project['type'] {
  const lower = title.toLowerCase()
  if (lower.includes('kid') || lower.includes('child') || lower.includes('adventure') || lower.includes('tale')) return 'childrens-book'
  if (lower.includes('comic') || lower.includes('issue') || lower.includes('graphic')) return 'comic'
  if (lower.includes('guide') || lower.includes('how to') || lower.includes('easy') || lower.includes('book')) return 'nonfiction'
  return 'novel'
}

const projectTypeStyles = {
  'childrens-book': { label: "Children's Book", icon: BookOpen, color: 'text-brand-600 bg-brand-50 dark:bg-brand-950/30' },
  'novel': { label: 'Novel', icon: PenTool, color: 'text-violet-600 bg-violet-50 dark:bg-violet-950/30' },
  'nonfiction': { label: 'Non-Fiction', icon: FileText, color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/30' },
  'comic': { label: 'Comic', icon: Image, color: 'text-rose-600 bg-rose-50 dark:bg-rose-950/30' },
} as const

/* ============================================================
   SIDEBAR
   ============================================================ */

function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const navItems = [
    { icon: FileText, label: 'All Projects', href: '/dashboard', active: true },
    { icon: Star, label: 'Favorites', href: '/dashboard?tab=favorites' },
    { icon: Clock, label: 'Recent', href: '/dashboard?tab=recent' },
    { icon: Archive, label: 'Archived', href: '/dashboard?tab=archived' },
  ]

  return (
    <div className="min-h-screen bg-surface dark:bg-surface-dark">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-ink-950/80 backdrop-blur-xl border-b border-ink-100 dark:border-ink-800">
        <div className="flex items-center justify-between h-14 px-4 md:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-1.5 rounded-[8px] text-ink-400 hover:text-ink-600 hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors"
              aria-label="Toggle sidebar"
            >
              <div className="w-4 h-3 flex flex-col justify-between">
                <div className="h-[2px] bg-current rounded-full w-full" />
                <div className="h-[2px] bg-current rounded-full w-3/4" />
                <div className="h-[2px] bg-current rounded-full w-1/2" />
              </div>
            </button>
            <Link href="/" className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-[8px] bg-brand-600 flex items-center justify-center">
                <BookMarked className="h-4 w-4 text-white" strokeWidth={1.8} />
              </div>
              <span className="text-sm font-semibold text-ink-900 dark:text-ink-100">NoveeBook</span>
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Badge variant="success" size="sm" dot>Autosaved</Badge>
            <div className="w-7 h-7 rounded-full bg-brand-100 dark:bg-brand-800 flex items-center justify-center text-[11px] font-semibold text-brand-700 dark:text-brand-300">
              JD
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={cn(
          'fixed left-0 top-14 bottom-0 z-30 bg-white dark:bg-ink-950 border-r border-ink-100 dark:border-ink-800 transition-all duration-200 overflow-hidden',
          sidebarOpen ? 'w-56' : 'w-0 md:w-14'
        )}>
          <nav className="p-3 space-y-1 pt-4">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-3 py-2 rounded-[8px] text-sm font-medium transition-colors',
                  item.active
                    ? 'bg-brand-50 dark:bg-brand-950/30 text-brand-700 dark:text-brand-300'
                    : 'text-ink-500 hover:text-ink-700 hover:bg-ink-50 dark:text-ink-400 dark:hover:text-ink-200 dark:hover:bg-ink-800'
                )}
              >
                <item.icon className="h-4 w-4 shrink-0" />
                {sidebarOpen && <span className="truncate">{item.label}</span>}
              </Link>
            ))}
          </nav>
        </aside>

        {/* Main content */}
        <div className={cn(
          'flex-1 transition-all duration-200 min-h-[calc(100vh-3.5rem)]',
          sidebarOpen ? 'ml-56' : 'ml-0 md:ml-14'
        )}>
          <div className="p-4 md:p-8 max-w-6xl mx-auto">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ============================================================
   PROJECT CARD
   ============================================================ */

function ProjectCard({ project, onToggleFavorite, onDelete }: {
  project: Project
  onToggleFavorite: (id: string) => void
  onDelete: (id: string) => void
}) {
  const typeInfo = (projectTypeStyles as Record<string, {label: string, icon: any, color: string}>)[project.type]
  const Icon = typeInfo.icon
  const daysAgo = Math.floor((Date.now() - project.lastEdited.getTime()) / (1000 * 60 * 60 * 24))
  const timeAgo = daysAgo === 0 ? 'Today' : daysAgo === 1 ? 'Yesterday' : `${daysAgo} days ago`

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Link href={`/workspace/${project.id}`}>
        <Card variant="bordered" padding="none" hoverable className="group h-full">
          {/* Thumbnail area */}
          <div className="h-32 bg-gradient-to-br from-brand-50 to-brand-100 dark:from-ink-900 dark:to-ink-800 flex items-center justify-center rounded-t-[10px] overflow-hidden">
            <div className={cn('w-12 h-12 rounded-[12px] flex items-center justify-center', typeInfo.color)}>
              <Icon className="h-6 w-6" />
            </div>
          </div>

          <div className="p-4">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <CardTitle className="text-sm truncate">{project.title}</CardTitle>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="default" size="sm">{typeInfo.label}</Badge>
                  <span className="text-[11px] text-ink-400 dark:text-ink-500">{timeAgo}</span>
                </div>
              </div>

              {/* Context menu */}
              <DropdownMenu
                trigger={
                  <button
                    className="shrink-0 p-1 rounded-[6px] text-ink-300 hover:text-ink-600 hover:bg-ink-100 dark:hover:text-ink-300 dark:hover:bg-ink-800 opacity-0 group-hover:opacity-100 transition-all"
                    aria-label="Project options"
                    onClick={(e) => e.preventDefault()}
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                }
                align="end"
                items={[
                  { label: 'Rename', value: 'rename', icon: <Edit3 className="h-3.5 w-3.5" />, onClick: () => {} },
                  { label: 'Duplicate', value: 'duplicate', icon: <Copy className="h-3.5 w-3.5" />, onClick: () => {} },
                  { label: project.favorite ? 'Remove from Favorites' : 'Add to Favorites', value: 'favorite', icon: <Star className="h-3.5 w-3.5" />, onClick: () => onToggleFavorite(project.id), divider: true },
                  { label: 'Archive', value: 'archive', icon: <Archive className="h-3.5 w-3.5" />, onClick: () => {} },
                  { label: 'Delete', value: 'delete', icon: <Trash2 className="h-3.5 w-3.5" />, destructive: true, onClick: () => onDelete(project.id) },
                ]}
              />
            </div>

            {/* Progress bar */}
            <div className="mt-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[11px] text-ink-400 dark:text-ink-500">Progress</span>
                <span className="text-[11px] font-medium text-ink-600 dark:text-ink-300">{project.progress}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-ink-100 dark:bg-ink-800 overflow-hidden">
                <div
                  className={cn(
                    'h-full rounded-full transition-all duration-500 ease-out',
                    project.progress === 100 ? 'bg-emerald-500' : 'bg-brand-500'
                  )}
                  style={{ width: `${project.progress}%` }}
                />
              </div>
            </div>

            {/* Favorite star */}
            {project.favorite && (
              <button
                onClick={(e) => { e.preventDefault(); onToggleFavorite(project.id) }}
                className="absolute top-2 right-2 p-1 rounded-[6px] text-amber-400 hover:text-amber-500 bg-white/80 dark:bg-ink-950/80 backdrop-blur-sm"
                aria-label="Remove from favorites"
              >
                <Star className="h-3.5 w-3.5 fill-current" />
              </button>
            )}
          </div>
        </Card>
      </Link>
    </motion.div>
  )
}

/* ============================================================
   MAIN DASHBOARD PAGE
   ============================================================ */

export default function DashboardPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [showFavorites, setShowFavorites] = useState(false)

  // Fetch projects from API
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true)
        setError('')
        const res = await fetch('/api/projects')
        const json = await res.json()

        if (!json.success) {
          setError(json.error || 'Failed to load projects')
          return
        }

        const dbProjects: DbProject[] = json.data || []
        const mapped: Project[] = dbProjects.map((p) => ({
          id: p.id,
          title: p.title,
          description: p.description,
          status: p.status,
          lastEdited: new Date(p.updated_at * 1000),
          progress: statusProgress[p.status] || 10,
          favorite: false,
          type: inferType(p.title),
        }))

        setProjects(mapped)
      } catch (err) {
        setError('Unable to connect. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchProjects()
  }, [])

  const toggleFavorite = (id: string) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, favorite: !p.favorite } : p))
    )
  }

  const deleteProject = (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id))
  }

  const filteredProjects = projects.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFav = showFavorites ? p.favorite : true
    return matchesSearch && matchesFav
  })

  const favoriteProjects = projects.filter((p) => p.favorite)

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-ink-900 dark:text-ink-100">Dashboard</h1>
          <p className="text-sm text-ink-500 dark:text-ink-400 mt-1">
            {loading ? 'Loading...' : `${projects.length} project${projects.length !== 1 ? 's' : ''}`}
          </p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          {/* Search */}
          <div className="relative flex-1 sm:flex-initial">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full sm:w-56 h-9 pl-9 pr-3 rounded-[8px] border border-ink-200 dark:border-ink-700 bg-white dark:bg-ink-900 text-sm text-ink-900 dark:text-ink-100 placeholder:text-ink-400 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500 transition-all"
            />
          </div>

          <Link href="/workspace/new">
            <Button variant="primary" size="md" className="whitespace-nowrap">
              <Plus className="h-4 w-4 mr-1.5" />
              New Project
            </Button>
          </Link>
        </div>
      </div>

      {/* Loading state */}
      {loading && (
        <div className="space-y-8">
          <div>
            <div className="h-5 w-24 bg-ink-100 dark:bg-ink-800 rounded-[6px] animate-pulse mb-4" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Error state */}
      {!loading && error && (
        <div className="p-6 rounded-[10px] bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 text-center">
          <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
          <Button variant="ghost" size="sm" className="mt-3" onClick={() => window.location.reload()}>
            Try again
          </Button>
        </div>
      )}

      {/* Empty state — new user */}
      {!loading && !error && filteredProjects.length === 0 && !searchQuery && (
        <EmptyState
          icon={<Sparkles className="h-8 w-8 text-brand-400" />}
          title="Welcome to NoveeBook"
          description="Create your first book project and start your publishing journey. We'll guide you from idea to KDP-ready export."
          action={
            <Link href="/workspace/new">
              <Button variant="primary" size="lg">
                <Plus className="h-4 w-4 mr-2" />
                Create Your First Project
              </Button>
            </Link>
          }
        />
      )}

      {/* Empty search results */}
      {!loading && !error && filteredProjects.length === 0 && searchQuery && (
        <EmptyState
          icon={<Search className="h-8 w-8 text-ink-300" />}
          title="No projects found"
          description={`No projects matching "${searchQuery}". Try a different search term.`}
          action={
            <Button variant="ghost" onClick={() => setSearchQuery('')}>
              Clear search
            </Button>
          }
        />
      )}

      {/* Favorites section */}
      {!loading && !error && favoriteProjects.length > 0 && (
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-10"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Star className="h-4 w-4 text-amber-400 fill-amber-400" />
              <h2 className="text-sm font-semibold text-ink-900 dark:text-ink-100">Favorites</h2>
            </div>
            <button
              onClick={() => setShowFavorites(!showFavorites)}
              className="text-xs font-medium text-brand-600 hover:text-brand-700 dark:text-brand-400 transition-colors"
            >
              {showFavorites ? 'Show all' : 'View all'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {favoriteProjects.slice(0, 3).map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onToggleFavorite={toggleFavorite}
                onDelete={deleteProject}
              />
            ))}
          </div>
        </motion.section>
      )}

      {/* Recent projects */}
      {!loading && !error && filteredProjects.length > 0 && (
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-ink-400" />
              <h2 className="text-sm font-semibold text-ink-900 dark:text-ink-100">
                {showFavorites ? 'Favorites' : 'Recent Projects'}
              </h2>
            </div>
            <span className="text-xs text-ink-400 dark:text-ink-500">
              {filteredProjects.length} project{filteredProjects.length !== 1 ? 's' : ''}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onToggleFavorite={toggleFavorite}
                onDelete={deleteProject}
              />
            ))}
          </div>
        </motion.section>
      )}
    </DashboardLayout>
  )
}