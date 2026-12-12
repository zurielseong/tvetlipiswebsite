import Link from 'next/link'
import { ABOUT, CONTACT } from '@/lib/site'
import { Arrow, PageHero, Photo, SectionHead } from '@/components/ui'
import CtaBand from '@/components/CtaBand'

export const metadata = {
  title: 'Tentang Kami',
  description: ABOUT.intro,
  alternates: { canonical: 'https://tvetlipis.my/tentang/' },
}

export default function TentangPage() {
  return (
    <>
      <PageHero crumb="Tentang" eyebrow="Tentang TVET Lipis" title="Kami bantu anda dapatkan Diploma Kemahiran Malaysia." lead={ABOUT.intro} />

      <section className="container-x py-16 md:py-24">
        <div data-reveal><Photo src="/images/pasukan-tvet-lipis.jpg" alt="Pasukan TVET Lipis di hadapan Dewan Jubli Perak Sultan Haji Ahmad Shah, Kuala Lipis" ratio="aspect-[16/9]" position="center 85%" /></div>
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {ABOUT.points.map((p, i) => (
            <div key={p.title} data-reveal style={{ '--d': `${i * 0.08}s` }} className="border-t border-ink/15 pt-5">
              <h2 className="font-display text-2xl">{p.title}</h2>
              <p className="mt-2 text-ink/65">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHead eyebrow="Lokasi" title="Mudah dicapai, dengan asrama untuk pelajar dari jauh." lead={`${CONTACT.address}. ${CONTACT.addressNote}.`} />
            <a href={CONTACT.maps} target="_blank" rel="noopener noreferrer" className="link-arrow mt-6" data-reveal>Buka di Google Maps <Arrow /></a>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Link href="/ppt/" data-reveal className="group card lift p-6">
              <p className="eyebrow">Guru yang bekerja</p>
              <p className="mt-3 font-display text-2xl">Diploma PPT</p>
              <p className="mt-1 text-sm text-ink/60">DKM Tahap 4 Pengajaran Prasekolah.</p>
              <span className="link-arrow mt-5 text-sm">Lihat <Arrow /></span>
            </Link>
            <Link href="/program/" data-reveal style={{ '--d': '.08s' }} className="group card lift p-6">
              <p className="eyebrow">Lepasan sekolah</p>
              <p className="mt-3 font-display text-2xl">Sepenuh Masa</p>
              <p className="mt-1 text-sm text-ink/60">4 program, 2 tahun, dibiayai PTPK.</p>
              <span className="link-arrow mt-5 text-sm">Lihat <Arrow /></span>
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
