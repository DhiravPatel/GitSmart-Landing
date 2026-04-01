import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
})

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"],
  variable: '--font-jetbrains-mono'
})

export const metadata: Metadata = {
  title: 'Git Smart - AI-Powered Git Automation',
  description: 'Commit. Push. Done. AI-powered Git automation in one command. Automate your entire Git workflow with intelligent commit messages.',
  generator: 'v0.app',
  keywords: ['git', 'cli', 'automation', 'ai', 'commit', 'developer tools', 'productivity'],
  authors: [{ name: 'Git Smart' }],
  openGraph: {
    title: 'Git Smart - AI-Powered Git Automation',
    description: 'Commit. Push. Done. AI-powered Git automation in one command.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Git Smart - AI-Powered Git Automation',
    description: 'Commit. Push. Done. AI-powered Git automation in one command.',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#0D9688',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
