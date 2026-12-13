import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { LanguageProvider } from '@/lib/i18n'
import './globals.css'

export const metadata: Metadata = {
  title: 'IKEM Technologies — переработка углеводородных отходов',
  description:
    'IKEM Technologies: термокаталитическая деструкция с маслорастворимым катализатором, модернизация мини-НПЗ и мобильная переработка нефтешламов и отработанных масел в коммерческие нефтепродукты.',
  manifest: '/manifest.json',
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light',
  themeColor: '#BDEDF0',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru" className="bg-background">
      <body className="antialiased">
        <LanguageProvider>{children}</LanguageProvider>
        {process.env.VERCEL === '1' && <Analytics />}
      </body>
    </html>
  )
}
