import { Inter, Outfit } from 'next/font/google'
import './globals.css'
import Providers from '@/components/Providers'
import { profile } from '@/data/portfolio'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-outfit',
  display: 'swap',
})

const description = `${profile.name} is a ${profile.role.toLowerCase()} from ${profile.location} building responsive, accessible websites with React and Next.js.`

export const metadata = {
  title: `${profile.name} | ${profile.role}`,
  description,
  openGraph: {
    title: `${profile.name} | ${profile.role}`,
    description,
    type: 'website',
  },
}

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fafaf9' },
    { media: '(prefers-color-scheme: dark)', color: '#0c0a09' },
  ],
}

// Runs before the page paints, so there is no flash of the wrong theme.
// Default is dark; a saved choice wins.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');document.documentElement.classList.toggle('dark',t?t==='dark':true)}catch(e){}})()`

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${inter.variable} ${outfit.variable} font-sans antialiased overflow-x-hidden`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
