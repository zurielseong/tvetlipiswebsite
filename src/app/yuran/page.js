import Link from 'next/link'
import { CONTACT, FULLTIME, PPT, PROGRAMS } from '@/lib/site'
import { WhatsAppGlyph } from '@/components/Icon'
import { Arrow, CheckList, KeyTable, PageHero, SectionHead } from '@/components/ui'
import CtaBand from '@/components/CtaBand'

export const metadata = {
  title: 'Yuran & Bantuan',
  description: `Yuran PPT Diploma Pra-Sekolah ${PPT.price}. Program sepenuh masa dibiayai PTPK dengan elaun RM400 sebulan, serta biasiswa untuk pelajar layak.`,
  alternates: { canonical: 'https://tvetlipis.my/yuran/' },
}

export default function YuranPage() {
  return (
    <>
      <PageHero
        crumb="Yuran & Bantuan"
        eyebrow="Yuran & bantuan"
        title="Berapa kos sebenar, tanpa huruf kecil."
        lead="Yuran berbeza ikut laluan. Pelajar sepenuh masa dibiayai PTPK dan hanya membayar kos pendaftaran, pentadbiran dan asrama. Calon PPT membayar satu yuran kursus."
      />

      <section className="container-x py-16 md:py-24">
        <div className="grid gap-5 lg:grid-cols-2">
          <div data-reveal className="card flex flex-col p-8 md:p-10">
            <p className="eyebrow">Lepasan sekolah, 16–30 tahun</p>
            <h2 className="mt-3 font-display text-3xl">Sepenuh Masa</h2>
            <p className="mt-6 font-display text-6xl font-medium tracking-tight">PTPK</p>
            <p className="mt-2 text-ink/65">Yuran kursus dibiayai pinjaman PTPK tanpa faedah, bayar balik 6 bulan selepas tamat. Elaun RM400 sebulan.</p>
            <div className="mt-8 flex-1">
              <p className="mb-2 text-sm font-semibold text-ink/55">Yang anda bayar sendiri</p>
              <KeyTable rows={FULLTIME.costs} />
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={CONTACT.waFullTime} target="_blank" rel="noopener noreferrer" className="btn-wa"><WhatsAppGlyph className="h-4 w-4" /> Tanya tentang PTPK</a>
              <Link href="/program/" className="btn-ghost">Lihat program</Link>
            </div>
          </div>
          <div data-reveal style={{ '--d': '.08s' }} className="card flex flex-col p-8 md:p-10">
            <p className="eyebrow">Kursus pendek untuk yang berpengalaman</p>
            <h2 className="mt-3 font-display text-3xl">PPT · Pengajaran Prasekolah</h2>
            <p className="mt-6 flex items-baseline gap-3">
              <span className="font-display text-6xl font-medium tracking-tight">{PPT.price}</span>
              <span className="text-lg text-ink/45 line-through">{PPT.priceWas}</span>
            </p>
            <p className="mt-2 text-ink/65">Satu yuran program. PTPK tidak menanggung PPT.</p>
            <div className="mt-8 flex-1"><KeyTable rows={[['Bersemuka', '5 hari (2 hari + 3 hari)'], ['Bimbingan', 'Group WhatsApp sepanjang program'], ['Sijil', 'DKM Tahap 4, dikeluarkan oleh JPK']]} /></div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={CONTACT.waPPT} target="_blank" rel="noopener noreferrer" className="btn-wa"><WhatsAppGlyph className="h-4 w-4" /> Tanya cara bayaran</a>
              <Link href="/ppt/" className="btn-ghost">Tentang PPT</Link>
            </div>
          </div>

        </div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHead eyebrow="Yuran kursus" title="Ikut program sepenuh masa." />
            <div data-reveal className="mt-8 divide-y divide-line border-y border-line">
              {PROGRAMS.map((p) => (
                <Link key={p.slug} href={`/program/${p.slug}/`} className="group flex items-center justify-between gap-6 py-5">
                  <span><span className="block font-semibold">{p.name}</span><span className="text-[13px] text-ink/55">{p.feeNote}</span></span>
                  <span className="flex items-center gap-3 whitespace-nowrap font-display text-xl">{p.fee}<Arrow className="h-4 w-4 text-ink/40 transition-transform group-hover:translate-x-1" /></span>
                </Link>
              ))}
            </div>
          </div>
          <div>
            <SectionHead eyebrow="Bantuan tambahan" title="Biasiswa untuk yang layak." />
            <CheckList items={FULLTIME.aid} className="mt-8" />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
