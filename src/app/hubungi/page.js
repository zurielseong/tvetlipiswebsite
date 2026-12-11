import { CONTACT } from '@/lib/site'
import Icon, { WhatsAppGlyph } from '@/components/Icon'
import { Arrow, PageHero } from '@/components/ui'

export const metadata = {
  title: 'Hubungi Kami',
  description: `Hubungi TVET Lipis melalui WhatsApp ${CONTACT.whatsappDisplay}. ${CONTACT.address}.`,
  alternates: { canonical: 'https://tvetlipis.my/hubungi/' },
}

export default function HubungiPage() {
  const cards = [
    { who: 'Guru yang bekerja', title: 'Diploma PPT Pra-Sekolah', href: CONTACT.waPPT },
    { who: 'Lepasan sekolah', title: 'Program sepenuh masa', href: CONTACT.waFullTime },
    { who: 'Lain-lain', title: 'Soalan umum', href: CONTACT.waGeneral },
  ]
  return (
    <>
      <PageHero crumb="Hubungi" eyebrow="Hubungi kami" title="Cara paling cepat: WhatsApp." lead="Pilih topik di bawah. Mesej anda akan diisi secara automatik supaya kami boleh terus membantu." />
      <section className="container-x grid gap-12 py-16 md:py-24 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <div className="divide-y divide-line border-y border-line">
            {cards.map((c, i) => (
              <a key={c.title} href={c.href} target="_blank" rel="noopener noreferrer" data-reveal style={{ '--d': `${i * 0.06}s` }} className="group flex items-center gap-5 py-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-green text-white"><WhatsAppGlyph className="h-5 w-5" /></span>
                <span className="flex-1"><span className="block text-[13px] text-ink/50">{c.who}</span><span className="block text-lg font-semibold">{c.title}</span></span>
                <Arrow className="h-5 w-5 text-ink/40 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            ))}
          </div>
          <dl data-reveal className="mt-10 space-y-6">
            {[['phone', 'WhatsApp', CONTACT.whatsappDisplay], ['pin', 'Alamat', CONTACT.address], ['train', 'Pengangkutan', CONTACT.addressNote]].map(([i, k, v]) => (
              <div key={k} className="flex gap-4">
                <Icon name={i} className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
                <div><dt className="text-[13px] text-ink/50">{k}</dt><dd className="font-medium">{v}</dd></div>
              </div>
            ))}
          </dl>
          <div data-reveal className="mt-8 flex flex-wrap gap-2">
            <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="btn-ghost px-4 py-2 text-sm">Instagram</a>
            <a href={CONTACT.tiktok} target="_blank" rel="noopener noreferrer" className="btn-ghost px-4 py-2 text-sm">TikTok</a>
            <a href={CONTACT.facebook} target="_blank" rel="noopener noreferrer" className="btn-ghost px-4 py-2 text-sm">Facebook</a>
          </div>
        </div>
        <div data-reveal className="overflow-hidden rounded-2xl border border-line">
          <iframe
            title="Peta lokasi TVET Lipis"
            src="https://www.google.com/maps?q=Lipis+Centrepoint,+Kuala+Lipis,+Pahang&output=embed"
            className="h-[420px] w-full lg:h-full lg:min-h-[560px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  )
}
