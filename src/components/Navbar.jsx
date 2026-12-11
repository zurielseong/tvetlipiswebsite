'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { NAV, PROGRAMS, PPT } from '@/lib/site'
import { waFor } from '@/lib/wa'
import Logo from './Logo'
import { WhatsAppGlyph } from './Icon'
import { Arrow } from './ui'

export default function Navbar() {
  const pathname = usePathname() || '/'
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' }, [open])

  const isActive = (href) => pathname.startsWith(href)

  return (
    <header className={`sticky top-0 z-40 transition-colors duration-300 ${scrolled || open ? 'border-b border-line bg-paper/90 backdrop-blur-md' : 'border-b border-transparent bg-paper'}`}>
      <div className="container-x flex h-16 items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-2.5" aria-label="TVET Lipis, laman utama">
          <Logo size={36} />
          <span className="leading-tight">
            <span className="block text-[15px] font-bold tracking-tight">TVET Lipis</span>
            <span className="block text-[11px] text-ink/55">Kuala Lipis, Pahang</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 text-[14px] lg:flex" aria-label="Utama">
          {NAV.map((l) =>
            l.href === '/program/' ? (
              <div key={l.href} className="group relative">
                <Link href={l.href} className={`flex items-center gap-1 rounded-full px-3.5 py-2 hover:bg-sand ${isActive(l.href) ? 'font-semibold' : 'text-ink/75'}`}>
                  {l.label}
                  <svg className="h-3 w-3 transition-transform group-hover:rotate-180" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true"><path d="M3 4.5l3 3 3-3" /></svg>
                </Link>
                <div className="invisible absolute left-1/2 top-full w-[420px] -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <div className="card p-2 shadow-[0_24px_60px_-30px_rgba(14,27,46,.45)]">
                    <p className="px-3 pb-1 pt-2 text-[12px] text-ink/50">Diploma 2 tahun · lepasan sekolah 16–30 tahun</p>
                    {PROGRAMS.map((p) => (
                      <Link key={p.slug} href={`/program/${p.slug}/`} className="flex items-center justify-between gap-4 rounded-xl px-3 py-2.5 hover:bg-sand">
                        <span>
                          <span className="block font-semibold">{p.name}</span>
                          <span className="block text-[12px] text-ink/55">{p.status === 'soon' ? `Akan dibuka · ${p.intake}` : `Ambilan: ${p.intake}`}</span>
                        </span>
                        <Arrow className="h-3.5 w-3.5 shrink-0 text-ink/40" />
                      </Link>
                    ))}
                    <Link href="/program/" className="mt-1 block rounded-xl bg-sand px-3 py-2.5 text-[13px] font-semibold">Bandingkan semua program →</Link>
                  </div>
                </div>
              </div>
            ) : (
              <Link key={l.href} href={l.href} className={`rounded-full px-3.5 py-2 hover:bg-sand ${isActive(l.href) ? 'font-semibold' : 'text-ink/75'}`}>
                {l.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          <a href={waFor(pathname)} target="_blank" rel="noopener noreferrer" className="btn-wa hidden px-4 py-2.5 text-[14px] sm:inline-flex">
            <WhatsAppGlyph className="h-4 w-4" /> WhatsApp kami
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
          >
            <span className="relative block h-3 w-4">
              <span className={`absolute left-0 h-[1.5px] w-4 bg-ink transition-all duration-300 ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 h-[1.5px] w-4 bg-ink transition-all duration-300 ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
            </span>
          </button>
        </div>
      </div>

      {/* Menu telefon: dua laluan dulu, kemudian pautan lain */}
      <div id="mobile-menu" className={`fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-paper transition-[opacity,visibility] duration-300 lg:hidden ${open ? 'visible opacity-100' : 'invisible opacity-0'}`}>
        <div className="container-x space-y-3 py-6">
          <p className="text-[13px] text-ink/55">Pilih yang paling tepat dengan anda</p>
          <Link href="/ppt/" className="card block p-5">
            <span className="eyebrow">Saya guru tadika yang bekerja</span>
            <span className="mt-2 flex items-center justify-between font-display text-2xl">Diploma PPT <Arrow className="h-5 w-5" /></span>
            <span className="mt-1 block text-sm text-ink/60">DKM Tahap 4 · 5 hari bersemuka · {PPT.price}</span>
          </Link>
          <Link href="/program/" className="card block p-5">
            <span className="eyebrow">Saya lepasan sekolah</span>
            <span className="mt-2 flex items-center justify-between font-display text-2xl">Diploma Sepenuh Masa <Arrow className="h-5 w-5" /></span>
            <span className="mt-1 block text-sm text-ink/60">4 program · 2 tahun · tidak perlu SPM</span>
          </Link>
          <ul className="space-y-0.5 pt-1">
            {PROGRAMS.map((p) => (
              <li key={p.slug}><Link href={`/program/${p.slug}/`} className="flex items-center justify-between rounded-xl px-2 py-2.5 text-[15px] text-ink/80 hover:bg-sand">{p.name}<Arrow className="h-3.5 w-3.5 text-ink/35" /></Link></li>
            ))}
          </ul>
          <div className="border-t border-line pt-3">
            {NAV.filter((l) => !l.sub).map((l) => (
              <Link key={l.href} href={l.href} className="block py-3 text-lg font-semibold">{l.label}</Link>
            ))}
          </div>
          <a href={waFor(pathname)} target="_blank" rel="noopener noreferrer" className="btn-wa w-full"><WhatsAppGlyph className="h-5 w-5" /> WhatsApp 010-808 6630</a>
        </div>
      </div>
    </header>
  )
}
