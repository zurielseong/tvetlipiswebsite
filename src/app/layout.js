import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppFAB from '@/components/WhatsAppFAB'
import JsonLd from '@/components/JsonLd'
import MotionInit from '@/components/MotionInit'
import { Newsreader, Hanken_Grotesk } from 'next/font/google'

const display = Newsreader({ subsets: ['latin'], style: ['normal', 'italic'], axes: ['opsz'], variable: '--font-display', display: 'swap', adjustFontFallback: false })
const sans = Hanken_Grotesk({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })

export const metadata = {
  metadataBase: new URL('https://tvetlipis.my'),
  title: { default: 'TVET Lipis | Diploma Kemahiran Malaysia: Sepenuh Masa & PPT', template: '%s | TVET Lipis' },
  description:
    'Diploma Kemahiran Malaysia (DKM), sijil JPK. Sepenuh masa: diploma 2 tahun untuk umur 16–30, dibiayai PTPK, elaun RM400 sebulan. PPT: kursus pendek untuk guru tadika yang berpengalaman, 5 hari bersemuka, RM3,800.',
  keywords: ['PPT prasekolah', 'DKM Tahap 4 Pengajaran Prasekolah', 'diploma guru tadika', 'Pengiktirafan Pencapaian Terdahulu', 'TVET Lipis', 'Kuala Lipis', 'JPK', 'P851-002-4:2025'],
  openGraph: {
    type: 'website',
    locale: 'ms_MY',
    url: 'https://tvetlipis.my',
    siteName: 'TVET Lipis',
    title: 'Pengalaman anda → Diploma | TVET Lipis',
    description: 'PPT Diploma Pra-Sekolah (DKM Tahap 4). 5 hari bersemuka, bimbingan WhatsApp, penilaian amali oleh JPK.',
    images: [{ url: '/og-image.svg', width: 1200, height: 630 }],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: 'https://tvetlipis.my' },
}

export const viewport = { themeColor: '#063E87' }

export default function RootLayout({ children }) {
  return (
    <html lang="ms" className={`${display.variable} ${sans.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <JsonLd />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppFAB />
        <MotionInit />
      </body>
    </html>
  )
}
