import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' })
const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  weight: ['500', '600', '700'],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.rehatuncer.com'),
  title: 'Reha Tuncer',
  description: 'Applied economist working on data, AI, and web tools in Luxembourg.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/favicon-consul.svg', type: 'image/svg+xml', media: '(prefers-color-scheme: light)' },
      { url: '/favicon-justinian.svg', type: 'image/svg+xml', media: '(prefers-color-scheme: dark)' },
      { url: '/favicon-consul-128.png', sizes: '128x128', media: '(prefers-color-scheme: light)' },
      { url: '/favicon-128.png', sizes: '128x128', media: '(prefers-color-scheme: dark)' },
    ],
    apple: '/favicon-256.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        <meta name="color-scheme" content="light dark" />
        {/* Apply saved/system theme and color-scheme before first paint to avoid flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");var m=document.querySelector('meta[name="color-scheme"]');if(t==="dark"||t==="light"){if(m)m.setAttribute("content",t);document.documentElement.classList.toggle("dark",t==="dark");}else{if(m)m.setAttribute("content","light dark");document.documentElement.classList.toggle("dark",window.matchMedia("(prefers-color-scheme: dark)").matches);}}catch(e){}})();`,
          }}
        />
      </head>
      <body className={`${inter.variable} ${playfair.variable} font-sans`}>
        <ThemeProvider>
          <Navbar />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
