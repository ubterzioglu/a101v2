import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Almanya 101 | Türk Expat Rehberi',
  description: 'Almanya\'da yaşayan Türk expatlar için kapsamlı dijital rehber. Banka, sigorta, doktor bulma, maaş hesaplama ve daha fazlası.',
  keywords: 'Almanya, Türk, Expat, Rehber, Banka, Sigorta, Doktor, Vatandaşlık',
  authors: [{ name: 'Almanya 101' }],
  openGraph: {
    title: 'Almanya 101 | Türk Expat Rehberi',
    description: 'Almanya\'da yaşayan Türk expatlar için kapsamlı dijital rehber.',
    type: 'website',
    locale: 'tr_TR',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
