'use client'

import { Moon, Sun, User, Download } from 'lucide-react'

interface SettingsViewProps {
  darkMode: boolean
  onToggleDarkMode: () => void
  userName: string
  onUserNameChange: (name: string) => void
  onExport: () => void
}

export function SettingsView({ darkMode, onToggleDarkMode, userName, onUserNameChange, onExport }: SettingsViewProps) {
  return (
    <div className="max-w-2xl space-y-6 fade-in">
      <h2 className="text-xl font-semibold text-[var(--text-primary)]">Settings</h2>
      
      <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-4 space-y-6">
        <div>
          <h3 className="text-sm font-medium text-[var(--text-primary)] mb-4 flex items-center gap-2">
            <User className="w-4 h-4" />
            Profile
          </h3>
          <div className="space-y-2">
            <label className="block text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wider">
              Display Name
            </label>
            <input
              type="text"
              value={userName}
              onChange={(e) => onUserNameChange(e.target.value)}
              className="interactive w-full h-8 px-3 bg-transparent border border-[var(--border-default)] rounded-md text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none max-w-xs"
            />
          </div>
        </div>
        
        <div className="pt-4 border-t border-[var(--border-default)]">
          <h3 className="text-sm font-medium text-[var(--text-primary)] mb-4 flex items-center gap-2">
            <Moon className="w-4 h-4" />
            Appearance
          </h3>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[var(--text-primary)]">Dark Mode</p>
              <p className="text-xs text-[var(--text-secondary)]">Toggle between light and dark themes</p>
            </div>
            <button
              onClick={onToggleDarkMode}
              className="interactive relative inline-flex h-6 w-11 items-center rounded-full bg-[var(--bg-active)] border border-[var(--border-default)]"
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-[var(--accent)] transition-transform ${
                  darkMode ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
        
        <div className="pt-4 border-t border-[var(--border-default)]">
          <h3 className="text-sm font-medium text-[var(--text-primary)] mb-4 flex items-center gap-2">
            <Download className="w-4 h-4" />
            Data
          </h3>
          <button
            onClick={onExport}
            className="interactive h-8 px-4 border border-[var(--border-default)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-hover)] text-[var(--text-primary)] font-medium text-sm rounded-md flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Export Data to JSON
          </button>
        </div>
      </div>
    </div>
  )
}