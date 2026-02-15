'use client'

import { DiffItem } from '@/types'
import { FileText, AlertTriangle, Shield, Activity } from 'lucide-react'

interface StatsViewProps {
  stats: {
    total: number
    breaking: number
    security: number
    highSeverity: number
  }
  recentItems: DiffItem[]
}

export function StatsView({ stats, recentItems }: StatsViewProps) {
  const completionRate = stats.total > 0 ? Math.round(((stats.total - stats.breaking) / stats.total) * 100) : 0
  
  return (
    <div className="space-y-6 fade-in">
      <h2 className="text-xl font-semibold text-[var(--text-primary)]">Dashboard Overview</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wider">Total Analyses</span>
            <FileText className="w-4 h-4 text-[var(--accent)]" />
          </div>
          <p className="text-2xl font-semibold text-[var(--text-primary)]">{stats.total}</p>
        </div>
        
        <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wider">Breaking Changes</span>
            <AlertTriangle className="w-4 h-4 text-[var(--color-warning)]" />
          </div>
          <p className="text-2xl font-semibold text-[var(--text-primary)]">{stats.breaking}</p>
        </div>
        
        <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wider">Security Items</span>
            <Shield className="w-4 h-4 text-[var(--color-error)]" />
          </div>
          <p className="text-2xl font-semibold text-[var(--text-primary)]">{stats.security}</p>
        </div>
        
        <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wider">Safe Changes</span>
            <Activity className="w-4 h-4 text-[var(--color-success)]" />
          </div>
          <p className="text-2xl font-semibold text-[var(--text-primary)]">{completionRate}%</p>
          <p className="text-xs text-[var(--text-tertiary)] mt-1">Non-breaking rate</p>
        </div>
      </div>
      
      <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-4">
        <h3 className="text-sm font-medium text-[var(--text-primary)] mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {recentItems.length === 0 ? (
            <p className="text-sm text-[var(--text-secondary)] text-center py-8">No recent activity to display</p>
          ) : (
            recentItems.map((item) => (
              <div key={item.id} className="flex items-center justify-between py-2 border-b border-[var(--border-default)] last:border-0">
                <div>
                  <p className="text-sm font-medium text-[var(--text-primary)]">{item.title}</p>
                  <p className="text-xs text-[var(--text-secondary)]">{item.date}</p>
                </div>
                <span className={`text-xs px-2 py-1 rounded ${
                  item.severity === 'high' ? 'bg-[var(--color-error)]/20 text-[var(--color-error)]' :
                  item.severity === 'medium' ? 'bg-[var(--color-warning)]/20 text-[var(--color-warning)]' :
                  'bg-[var(--color-success)]/20 text-[var(--color-success)]'
                }`}>
                  {item.severity}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}