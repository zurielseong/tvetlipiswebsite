'use client'
import { usePathname } from 'next/navigation'
import { waFor } from '@/lib/wa'
import { WhatsAppGlyph } from './Icon'

export default function WhatsAppFAB() {
  const pathname = usePathname() || '/'
  return (
    <a
      href={waFor(pathname)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Tanya kami di WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-brand-green text-white shadow-[0_12px_30px_-10px_rgba(31,157,85,.7)] transition-transform duration-300 hover:scale-105 sm:hidden"
    >
      <WhatsAppGlyph className="h-7 w-7" />
    </a>
  )
}
