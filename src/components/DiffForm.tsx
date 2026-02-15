'use client'

import { useState } from 'react'
import { Send, Loader2 } from 'lucide-react'

interface DiffFormProps {
  onSubmit: (diff: string, title: string) => void
  isLoading: boolean
}

export function DiffForm({ onSubmit, isLoading }: DiffFormProps) {
  const [diff, setDiff] = useState('')
  const [title, setTitle] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    
    if (!diff.trim()) {
      setError('Please paste a git diff to analyze')
      return
    }
    if (!title.trim()) {
      setError('Please provide a title for these changes')
      return
    }
    if (diff.length < 50) {
      setError('Diff content seems too short. Please paste the complete diff.')
      return
    }
    
    onSubmit(diff, title)
    setDiff('')
    setTitle('')
  }

  return (
    <form onSubmit={handleSubmit} className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-4 mb-6">
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5 uppercase tracking-wider">
            Change Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Payment Gateway Update"
            className="interactive w-full h-8 px-3 bg-transparent border border-[var(--border-default)] rounded-md text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:border-[var(--accent)] focus:outline-none"
          />
        </div>
        
        <div>
          <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5 uppercase tracking-wider">
            Git Diff
          </label>
          <textarea
            value={diff}
            onChange={(e) => setDiff(e.target.value)}
            placeholder="Paste your git diff here (e.g., diff --git a/src/...)"
            rows={6}
            className="interactive w-full px-3 py-2 bg-transparent border border-[var(--border-default)] rounded-md text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:border-[var(--accent)] focus:outline-none resize-none font-mono"
          />
          {error && (
            <p className="mt-1.5 text-xs text-[var(--color-error)]">{error}</p>
          )}
        </div>
        
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isLoading}
            className="interactive h-8 px-4 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--bg-base)] font-medium text-sm rounded-md flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Generate Summary
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  )
}