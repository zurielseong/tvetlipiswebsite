import Link from 'next/link'
import { COMPARE, DIPLOMA_INTRO, FULLTIME, PPT, PROGRAMS } from '@/lib/site'
import { Arrow, Faq, SectionHead } from '@/components/ui'
import Icon from '@/components/Icon'
import CtaBand from '@/components/CtaBand'

export const metadata = { alternates: { canonical: 'https://tvetlipis.my' } }

const QUICK_FT = [
  ['Perlu SPM?', 'Tidak. Cukup boleh membaca, menulis dan mengira. Tiada temu duga.'],
  ['Berapa lama?', '2 tahun: 1 tahun 8 bulan di kolej dan 4 bulan latihan industri.'],
  ['Siapa bayar yuran kursus?', 'Yuran kursus dibiayai pinjaman PTPK tanpa faedah, dibayar balik 6 bulan selepas tamat. Anda juga terima elaun RM400 sebulan.'],
]

const fullTimeOpen = PROGRAMS.filter((p) => p.status === 'open').length

export default function HomePage() {
  return (
    <>
      {/* 1. Hero: pilih laluan dahulu */}
      <section className="relative overflow-hidden bg-brand-navyink text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[.07]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)', backgroundSize: '22px 22px' }} />
        <div className="container-x relative grid gap-10 pb-10 pt-12 md:pt-20 lg:grid-cols-[1.1fr_.9fr] lg:items-center lg:gap-16">
          <div>
            <p className="eyebrow rise !text-brand-yellow">Diploma Kemahiran Malaysia · Sijil JPK</p>
            <h1 className="h-display rise mt-5" style={{ '--d': '.08s' }}>
              Satu diploma. <span className="relative inline-block italic text-brand-yellow">Dua cara<svg className="scribble absolute -bottom-2 left-0 h-3 w-full text-brand-red" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true"><path d="M3 8c40-6 90-7 194-2" stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round" /></svg></span> untuk mendapatkannya.
            </h1>
            <p className="rise mt-6 max-w-xl text-[17px] leading-relaxed text-white/75 md:text-lg" style={{ '--d': '.18s' }}>
              Belajar sepenuh masa selama 2 tahun, atau jadikan pengalaman kerja anda diploma melalui PPT. Kedua-duanya membawa kepada Diploma Kemahiran Malaysia (DKM) yang dikeluarkan oleh JPK.
            </p>
          </div>
          <figure className="photo rise relative overflow-hidden rounded-2xl" style={{ '--d': '.22s' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/pasukan-tvet-lipis.jpg" alt="Pasukan TVET Lipis" className="aspect-[4/3] w-full object-cover" loading="eager" decoding="async" />
            <figcaption className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1.5 text-[12px] font-semibold text-ink backdrop-blur">Pasukan TVET Lipis</figcaption>
          </figure>
        </div>

        <div className="container-x relative pb-16 md:pb-24">
          <p className="rise text-sm font-semibold text-white/60" style={{ '--d': '.28s' }}>Anda yang mana satu?</p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <PathTile
              href="/program/"
              tone="bg-white text-ink"
              tag="Sepenuh Masa"
              who="Saya baru tamat sekolah, umur 16 hingga 30 tahun"
              text="Diploma kemahiran 2 tahun. Tidak perlu SPM, tiada temu duga, yuran dibiayai PTPK."
              facts={[['2 tahun', '70% amali'], [`${PROGRAMS.length} kursus`, `${fullTimeOpen} dibuka`], ['RM400', 'elaun sebulan']]}
              cta={`Lihat ${PROGRAMS.length} kursus sepenuh masa`}
              d=".32s"
            />
            <PathTile
              href="/ppt/"
              tone="bg-brand-yellow text-ink"
              tag="PPT"
              badge="Kursus pendek"
              who="Saya sudah bekerja dan ada pengalaman dalam bidang"
              text="Pengalaman kerja anda dinilai dan diiktiraf sebagai diploma. Tidak perlu belajar semula 2 tahun."
              facts={[['5 hari', 'bersemuka'], [PPT.price, `asal ${PPT.priceWas}`], ['Tiada', 'peperiksaan bertulis']]}
              cta="Lihat kursus PPT"
              d=".4s"
            />
          </div>
        </div>
      </section>

      {/* 2. Perbandingan */}
      <section id="banding" className="container-x py-20 md:py-28">
        <SectionHead eyebrow="Bandingkan" title="Sepenuh Masa atau PPT?" lead="Perbezaan utama, dalam satu jadual. Pilih yang sesuai dengan keadaan anda sekarang." />
        <div data-reveal className="mt-12">
          <div className="sticky top-16 z-20 grid grid-cols-2 gap-4 border-b border-ink/15 bg-paper/95 py-4 backdrop-blur md:grid-cols-[200px_1fr_1fr] md:gap-8">
            <span className="hidden md:block" />
            <CompareHead title="Sepenuh Masa" sub="Diploma 2 tahun" href="/program/" dot="bg-brand-navy" />
            <CompareHead title="PPT" sub="Kursus pendek untuk yang berpengalaman" href="/ppt/" dot="bg-brand-yellow" />
          </div>
          <dl>
            {COMPARE.map(([k, a, b]) => (
              <div key={k} className="grid grid-cols-2 gap-x-4 gap-y-2 border-b border-line py-5 md:grid-cols-[200px_1fr_1fr] md:gap-8">
                <dt className="col-span-2 text-[13px] font-semibold uppercase tracking-[0.08em] text-ink/50 md:col-span-1 md:pt-0.5">{k}</dt>
                <dd className="text-[15px] leading-relaxed">{a}</dd>
                <dd className="text-[15px] leading-relaxed">{b}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 3. Tentang diploma kami */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
            <SectionHead
              eyebrow="Diploma kami"
              title="Diiktiraf, bertauliah dan ada pembiayaan."
              lead="Sebelum memilih, ini yang anda perlu tahu tentang sijil yang anda akan terima dan siapa di belakangnya."
            />
            <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
              {DIPLOMA_INTRO.map((d, i) => (
                <div key={d.title} data-reveal style={{ '--d': `${i * 0.06}s` }} className="bg-white p-6 md:p-7">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-sky text-brand-navy"><Icon name={d.icon} className="h-5 w-5" /></span>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight">{d.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink/65">{d.text}</p>
                </div>
              ))}
            </div>
          </div>
          <div data-reveal className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-sand px-6 py-5">
            <p className="text-[15px]"><span className="font-semibold">Biasiswa juga ada:</span> penuh untuk IC Pahang B40, separa untuk negeri lain, dan RM5,000 untuk pelajar Sabah/Sarawak.</p>
            <Link href="/yuran/" className="link-arrow">Yuran & bantuan <Arrow /></Link>
          </div>
        </div>
      </section>

      {/* 4. Kursus ikut laluan */}
      <section className="container-x py-20 md:py-28">
        <SectionHead eyebrow="Kursus" title="Kursus yang kami tawarkan." />

        <div className="mt-12 flex items-baseline justify-between gap-4 border-b border-ink/15 pb-3" data-reveal>
          <h3 className="flex items-center gap-2.5 text-xl font-semibold tracking-tight"><span className="h-2.5 w-2.5 rounded-full bg-brand-navy" /> Sepenuh Masa <span className="text-ink/45 font-normal">· 2 tahun</span></h3>
          <Link href="/program/" className="link-arrow text-sm">Bandingkan kursus <Arrow /></Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROGRAMS.map((p, i) => (
            <CourseCard
              key={p.slug}
              href={`/program/${p.slug}/`}
              tone={p.tone}
              icon={p.icon}
              label={p.short}
              name={p.name}
              text={p.blurb}
              meta={p.status === 'soon' ? 'Yuran akan diumumkan' : `${p.fee}, ${p.feeNote.replace('Dibiayai', 'dibiayai')}`}
              status={p.status === 'soon' ? `Akan dibuka · ${p.intake}` : p.intake.startsWith('Kelas semasa') ? 'Boleh masuk hingga hujung Nov 2026' : `Ambilan ${p.intake}`}
              soon={p.status === 'soon'}
              d={`${i * 0.06}s`}
            />
          ))}
        </div>

        <div className="mt-16 flex items-baseline justify-between gap-4 border-b border-ink/15 pb-3" data-reveal>
          <h3 className="flex items-center gap-2.5 text-xl font-semibold tracking-tight"><span className="h-2.5 w-2.5 rounded-full bg-brand-yellow" /> PPT <span className="text-ink/45 font-normal">· kursus pendek</span></h3>
          <Link href="/ppt/" className="link-arrow text-sm">Apa itu PPT? <Arrow /></Link>
        </div>
        <Link href="/ppt/" data-reveal className="group card lift mt-6 grid overflow-hidden md:grid-cols-[280px_1fr]">
          <div className="flex flex-col justify-between bg-brand-yellow p-6 text-ink">
            <Icon name="diploma" className="h-8 w-8" />
            <p className="mt-10 font-display text-3xl font-medium leading-none">DKM<br />Tahap 4</p>
          </div>
          <div className="flex flex-col p-6 md:p-8">
            <p className="text-[13px] text-ink/55">Untuk guru tadika dan prasekolah yang sedang bekerja</p>
            <h4 className="mt-2 font-display text-[1.9rem] font-medium leading-tight tracking-tight">Pengajaran Prasekolah</h4>
            <p className="mt-2 max-w-2xl text-ink/65">{PPT.whatIs.split('. ')[1]}.</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-line pt-5 text-sm">
              <span><b className="text-lg">{PPT.price}</b> <span className="text-ink/55">asal {PPT.priceWas}</span></span>
              <span><b className="text-lg">5 hari</b> <span className="text-ink/55">bersemuka</span></span>
              <span className="rounded-full bg-brand-green/10 px-3 py-1 text-[12px] font-medium text-brand-greendark">Batch dibuka bila cukup 4 calon</span>
              <span className="link-arrow ml-auto">Lihat kursus <Arrow /></span>
            </div>
          </div>
        </Link>
      </section>

      {/* 5. Pelajar dari luar: asrama */}
      <section className="bg-brand-navyink py-20 text-white md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
          <figure data-reveal className="photo relative overflow-hidden rounded-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/pasukan-tvet-lipis.jpg" alt="Pasukan TVET Lipis di hadapan Dewan Jubli Perak Sultan Haji Ahmad Shah" className="aspect-[4/3] w-full object-cover" style={{ objectPosition: 'center 80%' }} loading="lazy" decoding="async" />
          </figure>
          <div>
            <SectionHead
              light
              eyebrow="Datang dari jauh?"
              title="Asrama ada dalam bangunan yang sama dengan kolej."
              lead="Pelajar sepenuh masa tinggal di asrama kami. Anda tidak perlu cari rumah sewa atau kenderaan untuk ke kelas."
            />
            <ul data-reveal className="mt-8 grid gap-x-6 gap-y-4 sm:grid-cols-2">
              {[...FULLTIME.hostel.slice(1, 4), 'RM150 sebulan + utiliti', 'Percuma untuk pelajar Multimedia', 'Biasiswa Sabah/Sarawak RM5,000, termasuk tiket penerbangan dan asrama percuma'].map((h) => (
                <li key={h} className="flex gap-3 border-t border-white/15 pt-3 text-[15px] text-white/85">
                  <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-brand-yellow" />{h}
                </li>
              ))}
            </ul>
            <div data-reveal className="mt-8 flex flex-wrap gap-3">
              <Link href="/program/#asrama" className="btn-light">Tentang asrama</Link>
              <Link href="/tentang/" className="btn border border-white/25 text-white hover:border-white/60">Kenali kami</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Soalan lazim ikut laluan */}
      <section className="container-x py-20 md:py-28">
        <SectionHead eyebrow="Soalan lazim" title="Jawapan ringkas sebelum anda WhatsApp." />
        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          <div data-reveal>
            <p className="mb-2 text-sm font-semibold text-ink/55">Sepenuh Masa</p>
            <Faq items={QUICK_FT} />
            <Link href="/program/" className="link-arrow mt-5">Lihat kursus sepenuh masa <Arrow /></Link>
          </div>
          <div data-reveal style={{ '--d': '.1s' }}>
            <p className="mb-2 text-sm font-semibold text-ink/55">PPT</p>
            <Faq items={PPT.faqs.slice(0, 4)} />
            <Link href="/ppt/#soalan" className="link-arrow mt-5">Semua soalan PPT <Arrow /></Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}

function PathTile({ href, tone, tag, badge, who, text, facts, cta, d }) {
  return (
    <Link href={href} className={`group rise lift flex flex-col rounded-2xl p-6 md:p-8 ${tone}`} style={{ '--d': d }}>
      <div className="flex items-center gap-3">
        <span className="font-display text-[2.4rem] font-medium leading-none tracking-tight md:text-5xl">{tag}</span>
        {badge && <span className="rounded-full bg-ink px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-brand-yellow">{badge}</span>}
      </div>
      <p className="mt-4 text-[17px] font-semibold">{who}</p>
      <p className="mt-1.5 text-ink/70">{text}</p>
      <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-ink/15 pt-5">
        {facts.map(([k, v]) => (
          <div key={v}><dt className="text-xl font-semibold tracking-tight">{k}</dt><dd className="text-[13px] text-ink/60">{v}</dd></div>
        ))}
      </dl>
      <span className="mt-6 inline-flex items-center justify-between gap-3 rounded-full bg-ink px-5 py-3 text-[15px] font-semibold text-white">
        {cta}
        <Arrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </Link>
  )
}

function CompareHead({ title, sub, href, dot }) {
  return (
    <div>
      <p className="flex items-center gap-2 font-display text-2xl font-medium tracking-tight md:text-3xl"><span className={`h-2.5 w-2.5 rounded-full ${dot}`} />{title}</p>
      <p className="mt-0.5 hidden text-[13px] text-ink/55 sm:block">{sub}</p>
      <Link href={href} className="link-arrow mt-2 text-sm">Lihat kursus <Arrow /></Link>
    </div>
  )
}

function CourseCard({ href, tone, icon, label, name, text, meta, status, soon, d }) {
  return (
    <Link href={href} data-reveal style={{ '--d': d }} className="group card lift flex flex-col overflow-hidden">
      <div className="flex h-28 items-end justify-between p-5 text-white" style={{ backgroundColor: tone }}>
        <span className="font-display text-2xl font-medium leading-none">{label}</span>
        <Icon name={icon} className="h-7 w-7 opacity-80" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h4 className="text-[17px] font-semibold leading-snug tracking-tight">{name}</h4>
        <p className="mt-2 text-sm leading-relaxed text-ink/65">{text}</p>
        <p className="mt-4 text-[13px] text-ink/55">{meta}</p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <span className={`rounded-full px-2.5 py-1 text-[12px] font-medium ${soon ? 'bg-sand text-ink/60' : 'bg-brand-green/10 text-brand-greendark'}`}>{status}</span>
          <Arrow className="h-4 w-4 text-ink/40 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-brand-navy" />
        </div>
      </div>
    </Link>
  )
}
