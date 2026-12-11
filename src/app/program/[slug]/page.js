import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CONTACT, FULLTIME, PROGRAMS, waLink } from '@/lib/site'
import { WhatsAppGlyph } from '@/components/Icon'
import { Arrow, CheckList, Fact, KeyTable, PageHero, Photo, SectionHead, SubNav } from '@/components/ui'
import CtaBand from '@/components/CtaBand'

export const dynamicParams = false
export function generateStaticParams() {
  return PROGRAMS.map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }) {
  const p = PROGRAMS.find((x) => x.slug === params.slug)
  if (!p) return {}
  return {
    title: `Diploma ${p.name}`,
    description: `${p.name}: Diploma Kemahiran Malaysia sepenuh masa 2 tahun di Kuala Lipis. ${p.blurb} Ambilan: ${p.intake}.`,
    alternates: { canonical: `https://tvetlipis.my/program/${p.slug}/` },
  }
}

export default function CoursePage({ params }) {
  const p = PROGRAMS.find((x) => x.slug === params.slug)
  if (!p) notFound()
  const soon = p.status === 'soon'
  const wa = waLink(soon ? `Saya nak daftar minat program ${p.name}` : `Saya berminat program ${p.name} (sepenuh masa)`)
  const others = PROGRAMS.filter((x) => x.slug !== p.slug)
  const costs = p.slug === 'pembangunan-multimedia-kreatif'
    ? FULLTIME.costs.map(([k, v]) => (k === 'Asrama' ? [k, 'Percuma untuk program ini'] : [k, v]))
    : FULLTIME.costs

  return (
    <>
      <PageHero
        crumb={p.short}
        eyebrow={soon ? `Akan dibuka · ${p.intake}` : `Ambilan dibuka · ${p.intake}`}
        title={p.name}
        lead={`${p.blurb} Diploma Kemahiran Malaysia sepenuh masa, 2 tahun, 70% amali.`}
        aside={<Photo label={`Pelajar ${p.short} di kelas amali`} ratio="aspect-[4/3] lg:aspect-[4/5]" priority />}
      >
        <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-wa"><WhatsAppGlyph className="h-4 w-4" /> {soon ? 'Daftar minat' : 'Tanya tentang ambilan'}</a>
        {!soon && <a href={CONTACT.upTvet} target="_blank" rel="noopener noreferrer" className="btn-ghost">Mohon di UP_TVET</a>}
      </PageHero>

      <SubNav
        title={p.short}
        items={[['gambaran', 'Gambaran'], ['kerjaya', 'Kerjaya'], ['syarat', 'Syarat'], ['yuran', 'Yuran'], ['mohon', 'Cara memohon']]}
        cta={<a href={wa} target="_blank" rel="noopener noreferrer" className="btn-wa hidden px-4 py-1.5 text-[13px] md:inline-flex">{soon ? 'Daftar minat' : 'Mohon'}</a>}
      />

      <section id="gambaran" className="container-x scroll-mt-32 py-16 md:py-24">
        <div data-reveal className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <Fact k="Yuran kursus" v={p.fee} note={p.feeNote} />
          <Fact k="Tempoh" v="2 tahun" note="1 tahun 8 bulan + 4 bulan latihan industri" />
          <Fact k="Kaedah" v="70% amali" note="Sepenuh masa, bersemuka" />
          <Fact k="Sijil" v="DKM" note="Dikeluarkan oleh JPK" />
        </div>
      </section>

      <section id="kerjaya" className="scroll-mt-32 bg-white py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHead eyebrow="Selepas tamat" title="Ke mana diploma ini boleh bawa anda." />
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {p.careers.map((c, i) => (
                <li key={c} data-reveal style={{ '--d': `${i * 0.05}s` }} className="flex items-center justify-between py-4 text-lg">
                  {c} <span className="text-[13px] text-ink/40">{String(i + 1).padStart(2, '0')}</span>
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal><Photo label={`Graduan ${p.short} di tempat kerja`} ratio="aspect-[4/3]" /></div>
        </div>
      </section>

      <section id="syarat" className="container-x scroll-mt-32 py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr]">
          <SectionHead eyebrow="Siapa boleh mohon" title="Syarat yang ringkas." lead="Program ini untuk lepasan sekolah dan belia. Tidak perlu SPM dan tiada temu duga." />
          <div data-reveal><KeyTable rows={FULLTIME.summary.filter(([k]) => ['Untuk siapa', 'Syarat', 'Tempoh', 'Mod', 'Sijil'].includes(k))} /></div>
        </div>
      </section>

      <section id="yuran" className="scroll-mt-32 border-y border-line bg-sand/60 py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHead eyebrow="Yuran" title="Apa yang dibiayai, apa yang anda bayar." lead={soon ? 'Yuran kursus program ini akan diumumkan. Kos lain di bawah adalah sama seperti program sepenuh masa yang lain.' : `Yuran kursus ${p.fee}, ${p.feeNote.replace('Dibiayai', 'dibiayai')}. PTPK ialah pinjaman tanpa faedah yang dibayar balik 6 bulan selepas tamat, dengan elaun RM400 sebulan.`} />
            <div data-reveal className="mt-8"><KeyTable rows={costs} /></div>
          </div>
          <div data-reveal style={{ '--d': '.08s' }} className="card self-start p-8">
            <h3 className="h3">Bantuan yang ada</h3>
            <CheckList items={FULLTIME.aid} className="mt-5" />
            <Link href="/yuran/" className="link-arrow mt-8">Semua yuran & bantuan <Arrow /></Link>
          </div>
        </div>
      </section>

      <section id="mohon" className="container-x scroll-mt-32 py-20 md:py-28">
        <SectionHead eyebrow="Cara memohon" title="Dua cara untuk mula." />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <a href={wa} target="_blank" rel="noopener noreferrer" data-reveal className="group card lift p-7">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-green text-white"><WhatsAppGlyph className="h-5 w-5" /></span>
            <h3 className="mt-5 font-display text-2xl">WhatsApp {CONTACT.whatsappDisplay}</h3>
            <p className="mt-1 text-ink/65">Cara paling cepat. Kami bantu semak dan isi permohonan.</p>
            <span className="link-arrow mt-5">Mula di WhatsApp <Arrow /></span>
          </a>
          <a href={CONTACT.upTvet} target="_blank" rel="noopener noreferrer" data-reveal style={{ '--d': '.08s' }} className="group card lift p-7">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-navy font-bold text-white">UP</span>
            <h3 className="mt-5 font-display text-2xl">UP_TVET</h3>
            <p className="mt-1 text-ink/65">Mohon sendiri melalui portal kerajaan mohon.tvet.gov.my.</p>
            <span className="link-arrow mt-5">Buka UP_TVET <Arrow /></span>
          </a>
        </div>

        <div className="mt-20">
          <p className="text-sm font-semibold text-ink/55">Program sepenuh masa lain</p>
          <div className="mt-3 divide-y divide-line border-y border-line">
            {others.map((o) => (
              <Link key={o.slug} href={`/program/${o.slug}/`} className="group flex items-center justify-between py-5">
                <span className="font-display text-xl">{o.name}</span>
                <span className="link-arrow text-sm">{o.status === 'soon' ? 'Akan dibuka' : 'Ambilan dibuka'} <Arrow /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
