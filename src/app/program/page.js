import Link from 'next/link'
import { CONTACT, FULLTIME, PROGRAMS } from '@/lib/site'
import Icon, { WhatsAppGlyph } from '@/components/Icon'
import { Arrow, CheckList, CoursePanel, Fact, KeyTable, PageHero, SectionHead } from '@/components/ui'
import CtaBand from '@/components/CtaBand'

export const metadata = {
  title: 'Program Diploma Sepenuh Masa',
  description: 'Diploma Kemahiran Malaysia sepenuh masa 2 tahun untuk lepasan sekolah 16–30 tahun. Tidak perlu SPM, dibiayai PTPK, elaun RM400 sebulan.',
  alternates: { canonical: 'https://tvetlipis.my/program/' },
}

export default function ProgramPage() {
  return (
    <>
      <PageHero
        crumb="Sepenuh Masa"
        eyebrow="Untuk lepasan sekolah, 16–30 tahun"
        title="Diploma 2 tahun. Tidak perlu SPM."
        lead="Empat program Diploma Kemahiran Malaysia sepenuh masa, 70% amali. Yuran kursus dibiayai pinjaman PTPK dan anda terima elaun RM400 sebulan."
      >
        <a href={CONTACT.waFullTime} target="_blank" rel="noopener noreferrer" className="btn-wa"><WhatsAppGlyph className="h-4 w-4" /> Tanya tentang ambilan</a>
        <a href={CONTACT.upTvet} target="_blank" rel="noopener noreferrer" className="btn-ghost">Mohon di UP_TVET</a>
      </PageHero>

      <section className="container-x py-16 md:py-24">
        <SectionHead eyebrow="Pilih program" title="Empat program. Satu langkah seterusnya." />
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {PROGRAMS.map((p, i) => (
            <Link key={p.slug} href={`/program/${p.slug}/`} data-reveal style={{ '--d': `${(i % 2) * 0.08}s` }} className="group card lift flex flex-col overflow-hidden">
              <div className="flex h-36 items-end justify-between p-6 text-white" style={{ backgroundColor: p.tone }}>
                <span className="font-display text-3xl font-medium leading-none">{p.short}</span>
                <Icon name={p.icon} className="h-8 w-8 opacity-80" />
              </div>
              <div className="flex flex-1 flex-col p-6 md:p-7">
                <div className="flex items-center justify-between gap-3">
                  <span className={`rounded-full px-3 py-1 text-[12px] font-medium ${p.status === 'soon' ? 'bg-sand text-ink/60' : 'bg-brand-green/10 text-brand-greendark'}`}>
                    {p.status === 'soon' ? 'Akan dibuka' : 'Ambilan dibuka'}
                  </span>
                  <span className="text-[13px] text-ink/50">{p.intake}</span>
                </div>
                <h3 className="mt-4 font-display text-[1.75rem] font-medium leading-tight tracking-tight">{p.name}</h3>
                <p className="mt-2 flex-1 text-[15px] text-ink/65">{p.blurb}</p>
                <span className="link-arrow mt-6">Lihat program <Arrow /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Perbandingan ringkas */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-x">
          <SectionHead eyebrow="Bandingkan" title="Perbezaan utama, sebelah-menyebelah." />
          <div data-reveal className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-[15px]">
              <thead>
                <tr className="border-b border-ink/20 text-[13px] text-ink/55">
                  <th className="py-3 pr-6 font-medium">Program</th>
                  <th className="py-3 pr-6 font-medium">Ambilan</th>
                  <th className="py-3 pr-6 font-medium">Yuran kursus</th>
                  <th className="py-3 font-medium">Kerjaya</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {PROGRAMS.map((p) => (
                  <tr key={p.slug} className="align-top">
                    <td className="py-4 pr-6"><Link href={`/program/${p.slug}/`} className="font-semibold hover:text-brand-navy">{p.name}</Link></td>
                    <td className="py-4 pr-6 text-ink/70">{p.intake}</td>
                    <td className="py-4 pr-6"><span className="font-medium">{p.fee}</span><br /><span className="text-[13px] text-ink/55">{p.feeNote}</span></td>
                    <td className="py-4 text-ink/70">{p.careers.join(', ')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="container-x py-20 md:py-28">
        <div data-reveal className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <Fact k="Tempoh" v="2 tahun" note="Termasuk 4 bulan latihan industri" />
          <Fact k="Kaedah" v="70% amali" note="Sepenuh masa, bersemuka" />
          <Fact k="Elaun PTPK" v="RM400" note="Sebulan" />
          <Fact k="Syarat masuk" v="Tiada SPM" note="Tiada temu duga" />
        </div>
        <div className="mt-16 grid gap-12 lg:grid-cols-[.9fr_1.1fr]">
          <SectionHead eyebrow="Ringkasan" title="Apa yang anda perlu tahu." />
          <div data-reveal><KeyTable rows={FULLTIME.summary} /></div>
        </div>
      </section>

      <section id="asrama" className="scroll-mt-20 border-t border-line bg-sand/60 py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
          <div data-reveal className="grid grid-cols-2 gap-3">
            <CoursePanel tone="#06203F" icon="home" label="Asrama" big="RM150" note="Sebulan, campur utiliti" ratio="aspect-[3/4]" />
            <CoursePanel tone="#FFC400" ink icon="media" label="Multimedia" big="Percuma" note="Asrama percuma untuk pelajar Multimedia" ratio="aspect-[3/4]" className="mt-10" />
          </div>
          <div>
            <SectionHead eyebrow="Asrama" title="Datang dari jauh? Tinggal di asrama, dalam bangunan yang sama." />
            <CheckList items={FULLTIME.hostel} className="mt-8" />
            <Link href="/yuran/" className="link-arrow mt-8">Yuran asrama dan bantuan <Arrow /></Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
