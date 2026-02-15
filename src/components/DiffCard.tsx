'use client'

import { DiffItem } from '@/types'
import { AlertTriangle, Shield, Trash2, Calendar } from 'lucide-react'

interface DiffCardProps {
  item: DiffItem
  onDelete: (id: string) => void
  style?: React.CSSProperties
}

export function DiffCard({ item, onDelete, style }: DiffCardProps) {
  return (
    <div 
      className="interactive group bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-4 hover:border-[var(--border-strong)] hover:bg-[var(--bg-hover)] fade-in"
      style={style}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-[var(--text-primary)] text-sm truncate pr-2">
            {item.title}
          </h3>
          <div className="flex items-center gap-2 mt-1">
            <Calendar className="w-3 h-3 text-[var(--text-tertiary)]" />
            <span className="text-xs text-[var(--text-secondary)]">{item.date}</span>
            {item.breakingChange && (
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-xs font-medium bg-[var(--color-warning)]/20 text-[var(--color-warning)]">
                <AlertTriangle className="w-3 h-3" />
                Breaking
              </span>
            )}
            {item.securityImpact && (
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-xs font-medium bg-[var(--color-error)]/20 text-[var(--color-error)]">
                <Shield className="w-3 h-3" />
                Security
              </span>
            )}
          </div>
        </div>
        <button
          onClick={() => onDelete(item.id)}
          className="interactive p-1.5 text-[var(--text-tertiary)] hover:text-[var(--color-error)] hover:bg-[var(--bg-active)] rounded-md opacity-0 group-hover:opacity-100 transition-opacity"
          aria-label="Delete analysis"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
      
      <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-3 line-clamp-3">
        {item.businessImpact}
      </p>
      
      <div className="flex items-center justify-between pt-3 border-t border-[var(--border-default)]">
        <span className={`text-xs font-medium px-2 py-1 rounded ${
          item.severity === 'high' ? 'bg-[var(--color-error)]/20 text-[var(--color-error)]' :
          item.severity === 'medium' ? 'bg-[var(--color-warning)]/20 text-[var(--color-warning)]' :
          'bg-[var(--color-success)]/20 text-[var(--color-success)]'
        }`}>
          {item.severity.charAt(0).toUpperCase() + item.severity.slice(1)} Priority
        </span>
        <span className="text-xs text-[var(--text-tertiary)]">
          {item.technicalChanges.slice(0, 40)}...
        </span>
      </div>
    </div>
  )
}