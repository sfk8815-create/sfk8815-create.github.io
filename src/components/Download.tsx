import { Link } from 'react-router-dom'
import { PLATFORMS } from '../data/platforms'
import { useHome } from '../i18n/useHome'

const RELEASE = 'https://github.com/sfk8815-create/AcouScope/releases/tag/v0.99.20261203'

/** 下载区：当前版 core / full 并列；其他平台明示“上一版”；风险与规格集中呈现 */
export default function Download() {
  const h = useHome()
  const d = h.download
  const subs = PLATFORMS.flatMap((p) => p.subs.map((s) => ({ ...s, os: p.os })))
  const current = subs.find((s) => s.current)!
  const previous = subs.filter((s) => !s.current)

  return (
    <section id="download" className="relative scroll-mt-20 overflow-hidden py-20 sm:py-28">
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-surface/40 to-ink" />
        <div className="absolute inset-0 grid-bg opacity-30" />
      </div>

      <div className="container-content relative z-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">{d.eyebrow}</p>
          <h2 className="section-title mt-4">{d.title}</h2>
          <p className="mt-5 text-lg text-muted">{d.sub}</p>
        </div>

        {/* 当前版：core / full */}
        <div className="mx-auto mt-12 max-w-4xl rounded-3xl border border-cyan/30 bg-surface/70 p-8 shadow-2xl backdrop-blur sm:p-10">
          <p className="font-display text-xl font-semibold text-textured">{d.current}</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[
              { label: d.core, note: d.coreNote, url: current.url, primary: false },
              { label: d.full, note: d.fullNote, url: current.fullUrl!, primary: true },
            ].map((b) => (
              <a
                key={b.label}
                href={b.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex items-center justify-between gap-4 rounded-2xl border px-6 py-5 transition ${
                  b.primary ? 'border-cyan/50 bg-cyan/10 hover:bg-cyan/15' : 'border-raised bg-ink/40 hover:border-cyan/40'
                }`}
              >
                <span>
                  <span className="block font-display text-lg font-semibold text-textured">AcouScope {b.label}</span>
                  <span className="mt-1 block text-sm text-muted">{b.note}</span>
                </span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 text-cyan transition group-hover:translate-y-0.5">
                  <path d="M12 3v13m0 0l-4-4m4 4l4-4M4 21h16" />
                </svg>
              </a>
            ))}
          </div>
          <p className="mt-6 text-sm leading-relaxed text-muted">{d.firstOpen}</p>
          <p className="mt-2 text-sm leading-relaxed text-faint">
            <a href={RELEASE} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-cyan hover:underline">{d.verify}</a>
            <span className="mx-2" aria-hidden="true">·</span>
            <Link to="/help" className="underline-offset-4 hover:text-cyan hover:underline">{d.help}</Link>
          </p>
        </div>

        {/* 其他平台：上一版 */}
        <div className="mx-auto mt-8 max-w-4xl">
          <p className="eyebrow">{d.previousTitle}</p>
          <ul className="mt-4 divide-y divide-raised/60 rounded-2xl border border-raised bg-surface/50">
            {previous.map((s) => (
              <li key={s.name} className="flex items-center justify-between gap-4 px-6 py-4">
                <span className="min-w-0">
                  <span className="block text-sm font-medium text-textured">{s.os} · {s.name}</span>
                  <span className="block font-mono text-[11px] text-faint">{s.min}</span>
                </span>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="shrink-0 rounded-lg border border-raised px-3 py-1.5 text-xs font-medium text-muted transition hover:border-cyan/40 hover:text-textured">
                  {d.previousBtn}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* 技术规格 */}
        <div id="specs" className="mx-auto mt-16 max-w-4xl scroll-mt-20">
          <h3 className="font-display text-2xl font-semibold text-textured">{h.specs.title}</h3>
          <dl className="mt-6 divide-y divide-raised/60 border-y border-raised/60">
            {h.specs.rows.map((r) => (
              <div key={r.k} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
                <dt className="text-sm text-faint">{r.k}</dt>
                <dd className="text-sm leading-relaxed text-textured">{r.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
