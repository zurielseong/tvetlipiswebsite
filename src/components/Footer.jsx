import Link from 'next/link'
import { CONTACT, NAV, PROGRAMS } from '@/lib/site'
import { WhatsAppGlyph } from './Icon'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="bg-brand-navyink text-white/70">
      <div className="container-x grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <span className="rounded-full ring-1 ring-white/20"><Logo size={40} /></span>
            <span className="text-lg font-bold text-white">TVET Lipis</span>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed">
            Mengurus program TVET bagi Kolej Islam Antarabangsa (Kolej UIA) dan Akademi USIM. Pusat Penilaian Amali (PPA-PPT) bertauliah
            JPK. DKM dan SKM dikeluarkan oleh JPK, Kementerian Sumber Manusia.
          </p>
          <a href={CONTACT.waGeneral} target="_blank" rel="noopener noreferrer" className="btn-wa mt-6"><WhatsAppGlyph className="h-4 w-4" /> WhatsApp {CONTACT.whatsappDisplay}</a>
        </div>

        <div className="md:col-span-3">
          <h3 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-white">Program</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {PROGRAMS.map((p) => <li key={p.slug}><Link href={`/program/${p.slug}/`} className="hover:text-white">{p.name}</Link></li>)}
            <li><Link href="/ppt/" className="hover:text-white">PPT: Pengajaran Prasekolah</Link></li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h3 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-white">Maklumat</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {NAV.filter((l) => !l.sub).map((l) => <li key={l.href}><Link href={l.href} className="hover:text-white">{l.label}</Link></li>)}
            <li><a href={CONTACT.upTvet} target="_blank" rel="noopener noreferrer" className="hover:text-white">UP_TVET</a></li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h3 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-white">Ikuti</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white">Instagram</a></li>
            <li><a href={CONTACT.tiktok} target="_blank" rel="noopener noreferrer" className="hover:text-white">TikTok</a></li>
            <li><a href={CONTACT.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-white">Facebook</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-white/45 sm:flex-row sm:justify-between">
          <span>© 2026 TVET Lipis · {CONTACT.address}</span>
          <span>*Tertakluk semakan kelayakan JPK.</span>
        </div>
      </div>
    </footer>
  )
}
