import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'DiffDigest - AI Git Diff Translator',
  description: 'Convert technical git diffs into plain English business summaries',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen">
        <div className="aurora-bg" />
        {children}
      </body>
    </html>
  )
}