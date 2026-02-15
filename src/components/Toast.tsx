'use client'

import { CheckCircle, XCircle, X } from 'lucide-react'
import { useEffect } from 'react'

interface ToastProps {
  message: string
  type: 'success' | 'error'
  onClose: () => void
}

export function Toast({ message, type, onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div className="fixed bottom-4 right-4 z-50 fade-in">
      <div className={`flex items-center gap-3 px-4 py-3 rounded-lg border shadow-lg ${
        type === 'success' 
          ? 'bg-[var(--color-success)]/10 border-[var(--color-success)]/20 text-[var(--color-success)]' 
          : 'bg-[var(--color-error)]/10 border-[var(--color-error)]/20 text-[var(--color-error)]'
      }`}>
        {type === 'success' ? <CheckCircle className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
        <span className="text-sm font-medium">{message}</span>
        <button 
          onClick={onClose}
          className="interactive ml-2 hover:opacity-70"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}