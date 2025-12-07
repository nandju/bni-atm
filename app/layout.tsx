import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _poppins = Poppins({ 
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"]
});

export const metadata: Metadata = {
  title: 'BNI - Interface de Borne Interactive',
  description: "Écran d’accueil moderne et épuré conçu pour l'expérience client sur borne tactile.",
  generator: 'BNI-UI-System',
  icons: {
    icon: [
      {
        url: '/logo_bni.jpg',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/logo_bni.jpg',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/logo_bni.jpg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/logo_bni.jpg',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased ${_poppins.className}`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}