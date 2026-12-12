import Link from 'next/link'
import { CONTACT, FULLTIME, PPT, PROGRAMS } from '@/lib/site'
import { Arrow, Faq, Photo, SectionHead } from '@/components/ui'
import CtaBand from '@/components/CtaBand'

export const metadata = { alternates: { canonical: 'https://tvetlipis.my' } }

const PATHS = [
  {
    href: '/ppt/',
    who: 'Saya guru tadika yang sedang bekerja',
    title: 'Diploma PPT Pra-Sekolah',
    text: 'Tukar pengalaman mengajar anda kepada DKM Tahap 4. Tidak perlu belajar semula 2 tahun.',
    facts: [['5 hari', 'bersemuka'], [PPT.price, `asal ${PPT.priceWas}`], ['Tiada', 'peperiksaan bertulis']],
    photo: 'Guru tadika semasa sesi PPT di Kuala Lipis',
  },
  {
    href: '/program/',
    who: 'Saya baru tamat sekolah (16–30 tahun)',
    title: 'Diploma Sepenuh Masa',
    text: 'Empat program diploma kemahiran 2 tahun. Tidak perlu SPM, tiada temu duga.',
    facts: [['2 tahun', '70% amali'], ['PTPK', 'pinjaman tanpa faedah'], ['RM400', 'elaun sebulan']],
    photo: 'Pelajar sepenuh masa di kelas amali',
  },
]

const QUICK_FT = [
  ['Perlu SPM?', 'Tidak. Cukup boleh membaca, menulis dan mengira. Tiada temu duga.'],
  ['Berapa lama?', '2 tahun: 1 tahun 8 bulan di kolej dan 4 bulan latihan industri.'],
  ['Siapa bayar yuran kursus?', 'Yuran kursus dibiayai pinjaman PTPK tanpa faedah, dibayar balik 6 bulan selepas tamat. Anda juga terima elaun RM400 sebulan.'],
]

export default function HomePage() {
  return (
    <>
      {/* 1. Hero: siapa kami + pilih laluan */}
      <section className="container-x pb-16 pt-10 md:pb-24 md:pt-16">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
          <div>
            <p className="eyebrow rise">Diploma Kemahiran Malaysia · JPK</p>
            <h1 className="h-display rise mt-4" style={{ '--d': '.08s' }}>
              Diploma yang diiktiraf, <span className="relative inline-block italic text-brand-navy">dekat<svg className="scribble absolute -bottom-2 left-0 h-3 w-full text-brand-yellow" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true"><path d="M3 8c40-6 90-7 194-2" stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round" /></svg></span> dengan rumah.
            </h1>
          </div>
          <p className="lead rise lg:pb-3" style={{ '--d': '.18s' }}>
            TVET Lipis di Kuala Lipis mengurus program kemahiran bagi Kolej UIA dan Akademi USIM. Ada dua laluan ke diploma. Pilih yang sesuai dengan anda.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {PATHS.map((p, i) => (
            <Link key={p.href} href={p.href} className="group card lift rise flex flex-col overflow-hidden" style={{ '--d': `${0.25 + i * 0.1}s` }}>
              <Photo label={p.photo} ratio="aspect-[16/8]" className="rounded-none" />
              <div className="flex flex-1 flex-col p-6 md:p-8">
                <p className="eyebrow">{p.who}</p>
                <h2 className="mt-3 font-display text-[2rem] font-medium leading-tight tracking-tight">{p.title}</h2>
                <p className="mt-2 text-ink/70">{p.text}</p>
                <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-line pt-5">
                  {p.facts.map(([k, v]) => (
                    <div key={v}><dt className="text-xl font-semibold tracking-tight">{k}</dt><dd className="text-[13px] text-ink/55">{v}</dd></div>
                  ))}
                </dl>
                <span className="link-arrow mt-6">Lihat laluan ini <Arrow /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 2. Jalur kepercayaan */}
      <section className="border-y border-line bg-sand/60">
        <div className="container-x grid gap-6 py-8 text-sm sm:grid-cols-3">
          {[
            ['Sijil dikeluarkan JPK', 'Kementerian Sumber Manusia'],
            ['Pusat Penilaian Amali', 'PPA-PPT bertauliah JPK'],
            ['Rakan institusi', 'Kolej UIA dan Akademi USIM'],
          ].map(([a, b]) => (
            <div key={a} data-reveal className="flex items-start gap-3">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand-red" />
              <p><span className="font-semibold">{a}</span><br /><span className="text-ink/60">{b}</span></p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Semua program, satu pandangan */}
      <section className="container-x py-20 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow="Program" title="Semua program dalam satu pandangan." />
          <Link href="/yuran/" className="link-arrow" data-reveal>Yuran & bantuan <Arrow /></Link>
        </div>
        <div className="mt-10 divide-y divide-line border-y border-line">
          <ProgramRow href="/ppt/" tag="Guru yang bekerja" name={PPT.short} meta={`DKM Tahap 4 · 5 hari bersemuka · ${PPT.price}`} status="Batch dibuka bila cukup 4 calon" />
          {PROGRAMS.map((p) => (
            <ProgramRow
              key={p.slug}
              href={`/program/${p.slug}/`}
              tag="Lepasan sekolah"
              name={p.name}
              meta={`2 tahun sepenuh masa · ${p.fee === 'Akan diumumkan' ? 'yuran akan diumumkan' : `yuran ${p.fee}, ${p.feeNote.replace('Dibiayai', 'dibiayai')}`}`}
              status={p.status === 'soon' ? `Akan dibuka · ${p.intake}` : p.intake.startsWith('Kelas semasa') ? 'Masih boleh masuk, hingga hujung Nov 2026' : `Ambilan: ${p.intake}`}
              soon={p.status === 'soon'}
            />
          ))}
        </div>
      </section>

      {/* 4. Unsur manusia: kenali kami */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
          <div data-reveal className="grid grid-cols-6 gap-3">
            <Photo src="/images/pasukan-tvet-lipis.jpg" alt="Pasukan TVET Lipis di hadapan Dewan Jubli Perak Sultan Haji Ahmad Shah, Kuala Lipis" ratio="aspect-[4/3]" className="col-span-6" />
            <Photo label="Kelas amali" ratio="aspect-square" className="col-span-3" />
            <Photo label="Asrama dalam bangunan kolej" ratio="aspect-square" className="col-span-3" />
          </div>
          <div>
            <SectionHead
              eyebrow="Tentang kami"
              title="Orang sebenar, di tengah bandar Kuala Lipis."
              lead={`Kami berada di ${CONTACT.address.split(',').slice(0, 2).join(',')}, berdekatan Stesen KTM. Pelajar sepenuh masa tinggal di asrama dalam bangunan yang sama dengan kolej.`}
            />
            <ul data-reveal className="mt-8 grid gap-4 sm:grid-cols-2">
              {FULLTIME.hostel.slice(0, 4).map((h) => (
                <li key={h} className="border-t border-line pt-3 text-[15px]">{h}</li>
              ))}
            </ul>
            <div data-reveal className="mt-8 flex flex-wrap gap-3">
              <Link href="/tentang/" className="btn-ghost">Kenali TVET Lipis</Link>
              <a href={CONTACT.maps} target="_blank" rel="noopener noreferrer" className="btn-ghost">Lihat peta</a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Soalan lazim ikut laluan */}
      <section className="container-x py-20 md:py-28">
        <SectionHead eyebrow="Soalan lazim" title="Jawapan ringkas sebelum anda WhatsApp." />
        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          <div data-reveal>
            <p className="mb-2 text-sm font-semibold text-ink/55">Diploma PPT (guru bekerja)</p>
            <Faq items={PPT.faqs.slice(0, 4)} />
            <Link href="/ppt/#soalan" className="link-arrow mt-5">Semua soalan PPT <Arrow /></Link>
          </div>
          <div data-reveal style={{ '--d': '.1s' }}>
            <p className="mb-2 text-sm font-semibold text-ink/55">Diploma sepenuh masa (lepasan sekolah)</p>
            <Faq items={QUICK_FT} />
            <Link href="/program/" className="link-arrow mt-5">Lihat program sepenuh masa <Arrow /></Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}

function ProgramRow({ href, tag, name, meta, status, soon }) {
  return (
    <Link href={href} data-reveal className="group grid items-center gap-2 py-6 transition-colors hover:bg-white md:grid-cols-[180px_1fr_auto] md:gap-8 md:px-4">
      <span className="text-[13px] text-ink/50">{tag}</span>
      <span>
        <span className="block font-display text-2xl font-medium tracking-tight md:text-[1.75rem]">{name}</span>
        <span className="mt-1 block text-sm text-ink/60">{meta}</span>
      </span>
      <span className="flex items-center gap-4">
        <span className={`rounded-full px-3 py-1 text-[12px] font-medium ${soon ? 'bg-sand text-ink/60' : 'bg-brand-green/10 text-brand-greendark'}`}>{status}</span>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line transition-colors duration-300 group-hover:border-brand-navy group-hover:bg-brand-navy group-hover:text-white"><Arrow /></span>
      </span>
    </Link>
  )
}
