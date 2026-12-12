import { CONTACT } from '@/lib/site'
import { WhatsAppGlyph } from './Icon'

export default function CtaBand() {
  return (
    <section className="bg-brand-navy text-white">
      <div className="container-x grid gap-8 py-16 md:grid-cols-[1.3fr_1fr] md:items-center md:py-20">
        <div data-reveal>
          <h2 className="h2">Masih ada soalan? Tanya terus kepada kami.</h2>
          <p className="mt-3 text-white/70">Kami jawab di WhatsApp. Pilih topik dan mesej anda akan diisi secara automatik.</p>
        </div>
        <div data-reveal className="flex flex-col gap-3 sm:flex-row md:justify-end">
          <a href={CONTACT.waFullTime} target="_blank" rel="noopener noreferrer" className="btn-light"><WhatsAppGlyph className="h-4 w-4 text-brand-green" /> Tanya sepenuh masa</a>
          <a href={CONTACT.waPPT} target="_blank" rel="noopener noreferrer" className="btn-light"><WhatsAppGlyph className="h-4 w-4 text-brand-green" /> Tanya tentang PPT</a>
        </div>
      </div>
    </section>
  )
}
