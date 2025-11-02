import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Sustainability Social Agent',
  description: 'AI-powered sustainability content discovery and sharing',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
