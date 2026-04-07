import type { Metadata } from 'next'
import './globals.css'
import { Toaster } from 'react-hot-toast'

export const metadata: Metadata = {
  title: 'Scalino | Καλώς ήρθατε',
  description: 'Scalino Caffe & All Day Gastro — Πάτρα. Κρατήσεις, μενού και πληροφορίες.',
  keywords: 'Scalino, εστιατόριο, καφέ, Πάτρα, κρατήσεις',
  openGraph: {
    title: 'Scalino | Πάτρα',
    description: 'Scalino Caffe & All Day Gastro — Πάτρα',
    url: 'https://scalino.gr',
    siteName: 'Scalino',
    locale: 'el_GR',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="el">
      <body>
        {children}
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              fontFamily: 'Inter, sans-serif',
              borderRadius: '12px',
              background: '#0a0a0a',
              color: '#fafafa',
            },
          }}
        />
      </body>
    </html>
  )
}
