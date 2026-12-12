import { CONTACT, PPT } from '@/lib/site'
import Icon, { WhatsAppGlyph } from '@/components/Icon'
import { Arrow, CheckList, CoursePanel, Faq, Fact, KeyTable, PageHero, SectionHead, SubNav } from '@/components/ui'
import CtaBand from '@/components/CtaBand'

export const metadata = {
  title: 'Diploma PPT Pra-Sekolah (DKM Tahap 4)',
  description: `Guru tadika tanpa diploma? DKM Tahap 4 Pengajaran Prasekolah melalui PPT. 5 hari bersemuka di Kuala Lipis, tiada peperiksaan bertulis. ${PPT.price}.`,
  alternates: { canonical: 'https://tvetlipis.my/ppt/' },
}

export default function PptPage() {
  return (
    <>
      <PageHero
        crumb="PPT"
        eyebrow="PPT · Kursus pendek untuk yang berpengalaman"
        title="Pengalaman kerja anda, diiktiraf sebagai diploma."
        lead={PPT.whatIs}
        aside={<CoursePanel tone="#FFC400" ink icon="diploma" label="PPT" big={<>DKM<br />Tahap 4</>} note="Pengajaran Prasekolah. Sijil dikeluarkan oleh JPK." />}
      >
        <a href={CONTACT.waPPT} target="_blank" rel="noopener noreferrer" className="btn-wa"><WhatsAppGlyph className="h-4 w-4" /> Semak kelayakan saya</a>
        <a href="#langkah" className="btn-ghost">Lihat 6 langkah</a>
      </PageHero>

      <SubNav
        title="PPT"
        items={[['gambaran', 'Gambaran'], ['kenapa', 'Kenapa sekarang'], ['langkah', 'Langkah'], ['unit', 'Unit kompetensi'], ['yuran', 'Yuran'], ['soalan', 'Soalan']]}
        cta={<a href={CONTACT.waPPT} target="_blank" rel="noopener noreferrer" className="btn-wa hidden px-4 py-1.5 text-[13px] md:inline-flex">Daftar</a>}
      />

      {/* Kursus PPT yang ditawarkan + fakta utama */}
      <section id="gambaran" className="container-x scroll-mt-32 py-16 md:py-24">
        <div data-reveal className="mb-14">
          <p className="text-sm font-semibold text-ink/55">Kursus PPT yang kami tawarkan</p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-white p-5 md:p-6">
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-yellow text-ink"><Icon name="diploma" className="h-6 w-6" /></span>
              <div>
                <p className="text-lg font-semibold tracking-tight">Pengajaran Prasekolah, DKM Tahap 4</p>
                <p className="text-sm text-ink/60">Untuk guru tadika dan prasekolah yang sedang bekerja · {PPT.price}</p>
              </div>
            </div>
            <span className="rounded-full bg-brand-green/10 px-3 py-1 text-[12px] font-medium text-brand-greendark">Batch dibuka bila cukup 4 calon</span>
          </div>
        </div>
        <div data-reveal className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <Fact k="Sijil" v="DKM Tahap 4" note="Dikeluarkan oleh JPK" />
          <Fact k="Bersemuka" v="5 hari" note="2 sesi: 2 hari + 3 hari" />
          <Fact k="Peperiksaan bertulis" v="Tiada" note="Penilaian amali, lisan dan laporan" />
          <Fact k="Yuran" v={PPT.price} note={`Harga asal ${PPT.priceWas}`} />
        </div>
        <div className="mt-16 grid gap-12 lg:grid-cols-[.9fr_1.1fr]">
          <SectionHead eyebrow="Ringkasan" title="Semua butiran program." lead={`Kod NOSS ${PPT.noss}.`} />
          <div data-reveal><KeyTable rows={PPT.summary} /></div>
        </div>
      </section>

      {/* Kenapa sekarang */}
      <section id="kenapa" className="scroll-mt-32 bg-brand-navyink py-20 text-white md:py-28">
        <div className="container-x">
          <SectionHead light eyebrow="Kenapa sekarang" title="Diploma kini dituntut untuk guru prasekolah." />
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {PPT.whyNow.map((w, i) => (
              <div key={w.stat} data-reveal style={{ '--d': `${i * 0.08}s` }} className="border-t border-white/20 pt-5">
                <p className="font-display text-4xl font-medium tracking-tight text-brand-yellow">{w.stat}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-white/75">{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Langkah */}
      <section id="langkah" className="container-x scroll-mt-32 py-20 md:py-28">
        <SectionHead eyebrow="Bagaimana ia berjalan" title="Enam langkah, dari daftar hingga sijil." />
        <ol className="mt-12 grid gap-x-10 md:grid-cols-2">
          {PPT.steps.map((s, i) => (
            <li key={s.title} data-reveal style={{ '--d': `${(i % 2) * 0.08}s` }} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-line py-7">
              <span className="font-display text-3xl text-brand-navy">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-ink/50">{s.tag}</p>
                <h3 className="h3 mt-1">{s.title}</h3>
                <ul className="mt-2 space-y-1.5 text-[15px] leading-relaxed text-ink/70">{s.items.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Kelebihan + foto */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div className="lg:sticky lg:top-36">
            <SectionHead eyebrow="Kelebihan" title="Direka untuk guru yang tidak boleh cuti lama." />
          </div>
          <div className="grid gap-x-8 sm:grid-cols-2">
            {PPT.benefits.map((b, i) => (
              <div key={b.title} data-reveal style={{ '--d': `${(i % 2) * 0.08}s` }} className="border-t border-line py-6">
                <Icon name={b.icon} className="h-6 w-6 text-brand-red" />
                <h3 className="h3 mt-4">{b.title}</h3>
                <p className="mt-1.5 text-[15px] text-ink/65">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Unit */}
      <section id="unit" className="container-x scroll-mt-32 py-20 md:py-28">
        <SectionHead eyebrow="Unit kompetensi" title="Lima unit yang anda sudah buat setiap hari." lead={PPT.assessment} />
        <div className="mt-10 divide-y divide-line border-y border-line">
          {PPT.units.map(([code, title, detail]) => (
            <div key={code} data-reveal className="grid gap-2 py-6 md:grid-cols-[90px_1fr_1.2fr] md:gap-8">
              <span className="font-mono text-sm text-brand-red">{code}</span>
              <h3 className="h3">{title}</h3>
              <p className="text-[15px] text-ink/65">{detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Yuran + dokumen */}
      <section id="yuran" className="scroll-mt-32 border-y border-line bg-sand/60 py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div data-reveal className="card p-8 md:p-10">
            <p className="eyebrow">Yuran program</p>
            <p className="mt-4 flex items-baseline gap-3">
              <span className="font-display text-6xl font-medium tracking-tight">{PPT.price}</span>
              <span className="text-lg text-ink/45 line-through">{PPT.priceWas}</span>
            </p>
            <p className="mt-3 text-ink/65">PTPK tidak menanggung program PPT. Tanya kami tentang cara bayaran.</p>
            <a href={CONTACT.waPPT} target="_blank" rel="noopener noreferrer" className="btn-wa mt-8 w-full sm:w-auto"><WhatsAppGlyph className="h-4 w-4" /> Semak kelayakan saya</a>
          </div>
          <div data-reveal style={{ '--d': '.08s' }}>
            <h3 className="h3">Dokumen yang perlu disediakan</h3>
            <CheckList items={PPT.documents} className="mt-5" />
            <a href="/yuran/" className="link-arrow mt-8">Bandingkan dengan yuran sepenuh masa <Arrow /></a>
          </div>
        </div>
      </section>

      <section id="soalan" className="container-x scroll-mt-32 py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <SectionHead eyebrow="Soalan lazim" title="Soalan yang selalu ditanya." />
          <div data-reveal><Faq items={PPT.faqs} /></div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
