import Link from 'next/link'
import Icon from './Icon'

export function Arrow({ className = 'h-4 w-4' }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  )
}

export function SectionHead({ eyebrow, title, lead, center = false, light = false, className = '' }) {
  return (
    <div data-reveal className={`${center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${className}`}>
      {eyebrow && <p className={`eyebrow ${light ? '!text-brand-yellow' : ''}`}>{eyebrow}</p>}
      <h2 className={`h2 mt-3 ${light ? 'text-white' : ''}`}>{title}</h2>
      {lead && <p className={`lead mt-4 ${light ? '!text-white/75' : ''}`}>{lead}</p>}
    </div>
  )
}

/* Bingkai foto. Tanpa `src`, ia menunjukkan tempat foto sebenar akan diletakkan. */
export function Photo({ src, alt = '', label, className = '', ratio = 'aspect-[4/5]', priority = false, position = 'center' }) {
  return (
    <figure className={`photo relative overflow-hidden rounded-2xl ${ratio} ${className}`}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: position }} loading={priority ? 'eager' : 'lazy'} decoding="async" />
      ) : (
        <div className="photo-ph absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center" role="img" aria-label={alt || label}>
          <svg className="h-7 w-7 text-ink/35" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
            <path d="M4 8h3l2-2.5h6L17 8h3v11H4z" /><circle cx="12" cy="13" r="3.5" />
          </svg>
          <span className="max-w-[16rem] text-[12px] font-medium uppercase tracking-[0.12em] text-ink/45">Foto sebenar</span>
          {label && <span className="max-w-[16rem] text-sm text-ink/55">{label}</span>}
        </div>
      )}
    </figure>
  )
}

export function PageHero({ crumb, eyebrow, title, lead, children, aside }) {
  return (
    <section className="border-b border-line">
      <div className={`container-x grid gap-10 pb-14 pt-10 md:pb-20 md:pt-14 ${aside ? 'lg:grid-cols-[1.15fr_.85fr] lg:items-end' : ''}`}>
        <div>
          <nav className="rise text-[13px] text-ink/50" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-ink">Utama</Link> <span className="mx-1.5">/</span> <span className="text-ink/80">{crumb}</span>
          </nav>
          {eyebrow && <p className="eyebrow rise mt-8" style={{ '--d': '.05s' }}>{eyebrow}</p>}
          <h1 className="h-display rise mt-3 max-w-3xl" style={{ '--d': '.1s' }}>{title}</h1>
          {lead && <p className="lead rise mt-5 max-w-2xl" style={{ '--d': '.2s' }}>{lead}</p>}
          {children && <div className="rise mt-8 flex flex-wrap gap-3" style={{ '--d': '.3s' }}>{children}</div>}
        </div>
        {aside && <div className="rise" style={{ '--d': '.25s' }}>{aside}</div>}
      </div>
    </section>
  )
}

/* Sub-navigasi melekit ala halaman produk Apple */
export function SubNav({ title, items, cta }) {
  return (
    <div className="sticky top-16 z-30 border-b border-line bg-paper/85 backdrop-blur-md">
      <div className="container-x flex h-12 items-center gap-6">
        <span className="hidden shrink-0 text-sm font-semibold md:block">{title}</span>
        <nav className="-mx-1 flex flex-1 gap-1 overflow-x-auto text-[13px] text-ink/65 [scrollbar-width:none] md:justify-end">
          {items.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="whitespace-nowrap rounded-full px-3 py-1.5 hover:bg-sand hover:text-ink">{label}</a>
          ))}
        </nav>
        {cta}
      </div>
    </div>
  )
}

export function Faq({ items }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map(([q, a]) => (
        <details key={q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-[17px] font-semibold">
            {q}
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line text-ink/60 transition-transform duration-300 group-open:rotate-45">+</span>
          </summary>
          <p className="mt-3 max-w-2xl leading-relaxed text-ink/70">{a}</p>
        </details>
      ))}
    </div>
  )
}

export function KeyTable({ rows }) {
  return (
    <dl className="divide-y divide-line border-y border-line">
      {rows.map(([k, v]) => (
        <div key={k} className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-[200px_1fr] sm:gap-6">
          <dt className="text-sm text-ink/55">{k}</dt>
          <dd className="text-[15px] font-medium">{v}</dd>
        </div>
      ))}
    </dl>
  )
}

export function CheckList({ items, className = '' }) {
  return (
    <ul className={`space-y-3 ${className}`}>
      {items.map((t) => (
        <li key={t} className="flex gap-3 text-[15px] leading-relaxed">
          <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-brand-green" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  )
}

export function Fact({ k, v, note }) {
  return (
    <div className="border-t border-ink/15 pt-4">
      <p className="text-[13px] text-ink/55">{k}</p>
      <p className="mt-1 font-display text-3xl font-medium tracking-tight">{v}</p>
      {note && <p className="mt-1 text-sm text-ink/60">{note}</p>}
    </div>
  )
}

/* Panel warna untuk program, digunakan sementara tiada foto sebenar. */
export function CoursePanel({ tone = '#063E87', icon = 'diploma', label, big, note, ratio = 'aspect-[4/3] lg:aspect-[4/5]', ink = false, className = '' }) {
  return (
    <div className={`relative flex flex-col justify-between overflow-hidden rounded-2xl p-7 md:p-9 ${ratio} ${ink ? 'text-ink' : 'text-white'} ${className}`} style={{ backgroundColor: tone }}>
      <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border-[28px] border-current opacity-[.08]" />
      <div className="flex items-start justify-between gap-4">
        <span className="text-[13px] font-semibold uppercase tracking-[0.14em] opacity-75">{label}</span>
        <Icon name={icon} className="h-9 w-9 opacity-85" />
      </div>
      <div>
        <p className="font-display text-[clamp(2.6rem,5vw,4rem)] font-medium leading-[.95] tracking-tight">{big}</p>
        {note && <p className="mt-3 max-w-xs text-[15px] opacity-80">{note}</p>}
      </div>
    </div>
  )
}
