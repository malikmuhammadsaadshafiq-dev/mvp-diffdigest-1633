'use client'

import { useState, useEffect, useMemo } from 'react'
import { DiffCard } from '@/components/DiffCard'
import { DiffForm } from '@/components/DiffForm'
import { StatsView } from '@/components/StatsView'
import { SettingsView } from '@/components/SettingsView'
import { Toast } from '@/components/Toast'
import { Search, LayoutDashboard, Settings, Home, FileText } from 'lucide-react'
import { DiffItem } from '@/types'

const initialItems: DiffItem[] = [
  {
    id: '1',
    title: 'Payment Gateway SDK Migration',
    date: '2024-03-15',
    status: 'analyzed',
    businessImpact: 'Customers can now save credit cards securely for faster checkout, expected to increase conversion by 12%',
    technicalChanges: 'Migrated from Stripe.js v3 to v4, updated PCI compliance handlers',
    breakingChange: false,
    securityImpact: true,
    severity: 'medium',
    rawDiff: 'diff --git a/src/payment/stripe.ts b/src/payment/stripe.ts'
  },
  {
    id: '2',
    title: 'User Authentication Refactor',
    date: '2024-03-14',
    status: 'analyzed',
    businessImpact: 'Login speed improved by 40%, reducing bounce rate on mobile devices',
    technicalChanges: 'Implemented JWT refresh token rotation, removed deprecated OAuth1 endpoints',
    breakingChange: true,
    securityImpact: true,
    severity: 'high',
    rawDiff: 'diff --git a/src/auth/login.ts b/src/auth/login.ts'
  },
  {
    id: '3',
    title: 'Database Query Optimization',
    date: '2024-03-13',
    status: 'analyzed',
    businessImpact: 'Dashboard load times reduced from 8 seconds to 2 seconds, improving user retention',
    technicalChanges: 'Added composite indexes on user_activity table, implemented connection pooling',
    breakingChange: false,
    securityImpact: false,
    severity: 'low',
    rawDiff: 'diff --git a/src/db/queries.ts b/src/db/queries.ts'
  },
  {
    id: '4',
    title: 'API Rate Limiting Implementation',
    date: '2024-03-12',
    status: 'analyzed',
    businessImpact: 'Prevents service outages during traffic spikes, ensuring 99.9% uptime SLA',
    technicalChanges: 'Added Redis-based rate limiter, configured 1000 req/min per user',
    breakingChange: false,
    securityImpact: true,
    severity: 'medium',
    rawDiff: 'diff --git a/src/middleware/rate-limit.ts b/src/middleware/rate-limit.ts'
  },
  {
    id: '5',
    title: 'Legacy Checkout Flow Removal',
    date: '2024-03-11',
    status: 'analyzed',
    businessImpact: 'All customers now use unified checkout experience, reducing cart abandonment by 15%',
    technicalChanges: 'Deleted deprecated checkout-v1 endpoints, migrated remaining users to v2',
    breakingChange: true,
    securityImpact: false,
    severity: 'high',
    rawDiff: 'diff --git a/src/checkout/legacy.ts b/src/checkout/legacy.ts'
  },
  {
    id: '6',
    title: 'Email Notification Service Update',
    date: '2024-03-10',
    status: 'analyzed',
    businessImpact: 'Order confirmation emails now deliver in under 30 seconds, improving customer confidence',
    technicalChanges: 'Switched from SMTP to SendGrid API, added retry logic for failed sends',
    breakingChange: false,
    securityImpact: false,
    severity: 'low',
    rawDiff: 'diff --git a/src/services/email.ts b/src/services/email.ts'
  },
  {
    id: '7',
    title: 'GDPR Data Export Feature',
    date: '2024-03-09',
    status: 'analyzed',
    businessImpact: 'Users can now download all their data in compliance with EU regulations, avoiding potential fines',
    technicalChanges: 'Added encrypted data export endpoint, implemented automated data anonymization',
    breakingChange: false,
    securityImpact: true,
    severity: 'medium',
    rawDiff: 'diff --git a/src/gdpr/export.ts b/src/gdpr/export.ts'
  },
  {
    id: '8',
    title: 'Mobile App API Versioning',
    date: '2024-03-08',
    status: 'analyzed',
    businessImpact: 'iOS and Android apps will require update to version 3.2+ to continue functioning',
    technicalChanges: 'Deprecated API v1 endpoints, enforced v2 schema validation',
    breakingChange: true,
    securityImpact: false,
    severity: 'high',
    rawDiff: 'diff --git a/src/api/mobile.ts b/src/api/mobile.ts'
  },
  {
    id: '9',
    title: 'Image Upload Security Patch',
    date: '2024-03-07',
    status: 'analyzed',
    businessImpact: 'Prevents malicious file uploads that could compromise customer data',
    technicalChanges: 'Added file type validation, implemented virus scanning via ClamAV',
    breakingChange: false,
    securityImpact: true,
    severity: 'high',
    rawDiff: 'diff --git a/src/upload/handler.ts b/src/upload/handler.ts'
  },
  {
    id: '10',
    title: 'Analytics Tracking Implementation',
    date: '2024-03-06',
    status: 'analyzed',
    businessImpact: 'Product team can now track feature usage to prioritize roadmap decisions',
    technicalChanges: 'Added Mixpanel integration, implemented privacy-compliant tracking',
    breakingChange: false,
    securityImpact: false,
    severity: 'low',
    rawDiff: 'diff --git a/src/analytics/track.ts b/src/analytics/track.ts'
  },
  {
    id: '11',
    title: 'Password Policy Enhancement',
    date: '2024-03-05',
    status: 'analyzed',
    businessImpact: 'All users must reset passwords to meet new security standards by April 1st',
    technicalChanges: 'Enforced 12-character minimum, added breach database checking via HaveIBeenPwned',
    breakingChange: true,
    securityImpact: true,
    severity: 'high',
    rawDiff: 'diff --git a/src/auth/password.ts b/src/auth/password.ts'
  },
  {
    id: '12',
    title: 'Caching Layer Introduction',
    date: '2024-03-04',
    status: 'analyzed',
    businessImpact: 'Product catalog pages load instantly, improving SEO rankings and user experience',
    technicalChanges: 'Implemented Redis caching for product queries, 5-minute TTL on listings',
    breakingChange: false,
    securityImpact: false,
    severity: 'low',
    rawDiff: 'diff --git a/src/cache/redis.ts b/src/cache/redis.ts'
  }
]

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<'home' | 'dashboard' | 'settings'>('home')
  const [items, setItems] = useState<DiffItem[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<'date' | 'severity' | 'title'>('date')
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null)
  const [darkMode, setDarkMode] = useState(false)
  const [userName, setUserName] = useState('Alex Chen')
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('diffItems')
    const savedUser = localStorage.getItem('diffUserName')
    const savedTheme = localStorage.getItem('diffTheme')
    
    if (saved) {
      try {
        setItems(JSON.parse(saved))
      } catch {
        setItems(initialItems)
      }
    } else {
      setItems(initialItems)
    }
    
    if (savedUser) setUserName(savedUser)
    if (savedTheme) {
      setDarkMode(savedTheme === 'dark')
      document.documentElement.setAttribute('data-theme', savedTheme === 'dark' ? 'dark' : 'light')
    }
    
    const timer = setTimeout(() => setLoading(false), 800)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (items.length > 0) {
      localStorage.setItem('diffItems', JSON.stringify(items))
    }
  }, [items])

  useEffect(() => {
    localStorage.setItem('diffUserName', userName)
  }, [userName])

  useEffect(() => {
    const theme = darkMode ? 'dark' : 'light'
    localStorage.setItem('diffTheme', theme)
    document.documentElement.setAttribute('data-theme', theme)
  }, [darkMode])

  const filteredAndSortedItems = useMemo(() => {
    let filtered = items.filter(item => 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.businessImpact.toLowerCase().includes(searchQuery.toLowerCase())
    )
    
    return filtered.sort((a, b) => {
      if (sortBy === 'date') return new Date(b.date).getTime() - new Date(a.date).getTime()
      if (sortBy === 'severity') {
        const severityOrder = { high: 3, medium: 2, low: 1 }
        return severityOrder[b.severity] - severityOrder[a.severity]
      }
      return a.title.localeCompare(b.title)
    })
  }, [items, searchQuery, sortBy])

  const handleDelete = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id))
    setToast({ message: 'Analysis removed successfully', type: 'success' })
    setTimeout(() => setToast(null), 3000)
  }

  const handleAnalyze = async (diffText: string, title: string) => {
    setIsAnalyzing(true)
    try {
      const systemPrompt = `You are DiffDigest, an AI that translates technical git diffs into business impact summaries for product managers. 
      Analyze the diff and return a JSON object with:
      - businessImpact: Plain English description of what this means for users/business (2-3 sentences)
      - technicalChanges: Brief technical summary (1 sentence)
      - breakingChange: boolean (true if this breaks existing functionality)
      - securityImpact: boolean (true if this affects security)
      - severity: "low", "medium", or "high" based on business risk
      
      Return ONLY the JSON, no markdown formatting.`
      
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          prompt: `Analyze this git diff and provide business context:\n\n${diffText}`,
          systemPrompt 
        })
      })
      
      if (!response.ok) throw new Error('Analysis failed')
      
      const data = await response.json()
      let parsed
      try {
        parsed = JSON.parse(data.result)
      } catch {
        parsed = {
          businessImpact: data.result || 'Analysis completed but format was unexpected',
          technicalChanges: 'See raw diff for details',
          breakingChange: diffText.includes('BREAKING') || diffText.includes('breaking'),
          securityImpact: diffText.includes('security') || diffText.includes('auth') || diffText.includes('password'),
          severity: 'medium'
        }
      }
      
      const newItem: DiffItem = {
        id: Date.now().toString(),
        title: title || 'Untitled Changes',
        date: new Date().toISOString().split('T')[0],
        status: 'analyzed',
        businessImpact: parsed.businessImpact,
        technicalChanges: parsed.technicalChanges,
        breakingChange: parsed.breakingChange,
        securityImpact: parsed.securityImpact,
        severity: parsed.severity,
        rawDiff: diffText
      }
      
      setItems(prev => [newItem, ...prev])
      setToast({ message: 'Analysis complete! Business summary generated.', type: 'success' })
    } catch (error) {
      setToast({ message: 'Analysis failed. Please try again.', type: 'error' })
    } finally {
      setIsAnalyzing(false)
    }
  }

  const clearSearch = () => setSearchQuery('')

  const exportData = () => {
    const dataStr = JSON.stringify(items, null, 2)
    navigator.clipboard.writeText(dataStr)
    setToast({ message: 'Data copied to clipboard', type: 'success' })
    setTimeout(() => setToast(null), 3000)
  }

  const stats = {
    total: items.length,
    breaking: items.filter(i => i.breakingChange).length,
    security: items.filter(i => i.securityImpact).length,
    highSeverity: items.filter(i => i.severity === 'high').length
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-64 space-y-4">
          <div className="h-8 skeleton rounded" />
          <div className="h-32 skeleton rounded" />
          <div className="h-32 skeleton rounded" />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <nav className="sticky top-0 z-50 bg-[var(--bg-overlay)] border-b border-[var(--border-default)] backdrop-blur-lg">
        <div className="max-w-[1200px] mx-auto px-4 h-12 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-[var(--accent)]" />
            <span className="font-semibold text-[var(--text-primary)]">DiffDigest</span>
          </div>
          
          <div className="flex items-center gap-1">
            <button
              onClick={() => setActiveTab('home')}
              className={`interactive px-3 py-1.5 rounded-md text-sm font-medium flex items-center gap-2 ${
                activeTab === 'home' 
                  ? 'bg-[var(--accent)]/10 text-[var(--accent)]' 
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)]'
              }`}
            >
              <Home className="w-4 h-4" />
              Home
            </button>
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`interactive px-3 py-1.5 rounded-md text-sm font-medium flex items-center gap-2 ${
                activeTab === 'dashboard' 
                  ? 'bg-[var(--accent)]/10 text-[var(--accent)]' 
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)]'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`interactive px-3 py-1.5 rounded-md text-sm font-medium flex items-center gap-2 ${
                activeTab === 'settings' 
                  ? 'bg-[var(--accent)]/10 text-[var(--accent)]' 
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)]'
              }`}
            >
              <Settings className="w-4 h-4" />
              Settings
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-[1200px] mx-auto px-4 py-6">
        {activeTab === 'home' && (
          <div className="space-y-6 fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h1 className="text-2xl font-semibold text-[var(--text-primary)] tracking-tight">Change Summaries</h1>
                <p className="text-[var(--text-secondary)] text-sm mt-1">AI-powered translation of technical commits for stakeholders</p>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-tertiary)]" />
                  <input
                    type="text"
                    placeholder="Search impacts..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="interactive h-8 pl-9 pr-8 bg-transparent border border-[var(--border-default)] rounded-md text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:border-[var(--accent)] focus:outline-none w-64"
                  />
                  {searchQuery && (
                    <button 
                      onClick={clearSearch}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
                    >
                      ×
                    </button>
                  )}
                </div>
                
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="interactive h-8 px-3 bg-transparent border border-[var(--border-default)] rounded-md text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
                >
                  <option value="date">Sort by Date</option>
                  <option value="severity">Sort by Severity</option>
                  <option value="title">Sort by Title</option>
                </select>
              </div>
            </div>

            <DiffForm onSubmit={handleAnalyze} isLoading={isAnalyzing} />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {filteredAndSortedItems.length === 0 ? (
                <div className="col-span-full py-16 text-center border border-dashed border-[var(--border-default)] rounded-lg">
                  <FileText className="w-12 h-12 mx-auto text-[var(--text-tertiary)] mb-3" />
                  <p className="text-[var(--text-secondary)] font-medium">No analyses found</p>
                  <p className="text-[var(--text-tertiary)] text-sm mt-1">Paste a git diff above to generate your first summary</p>
                </div>
              ) : (
                filteredAndSortedItems.map((item, index) => (
                  <DiffCard 
                    key={item.id} 
                    item={item} 
                    onDelete={handleDelete}
                    style={{ animationDelay: `${index * 50}ms` }}
                  />
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === 'dashboard' && (
          <StatsView stats={stats} recentItems={items.slice(0, 5)} />
        )}

        {activeTab === 'settings' && (
          <SettingsView 
            darkMode={darkMode} 
            onToggleDarkMode={() => setDarkMode(!darkMode)}
            userName={userName}
            onUserNameChange={setUserName}
            onExport={exportData}
          />
        )}
      </main>

      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}
    </div>
  )
}