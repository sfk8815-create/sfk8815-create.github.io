import { PALETTE } from '../charts/chartCore'
import { useHome } from '../i18n/useHome'

// 三种音高引擎：一句定位 + 适用录音（不写参数量、不比准确度）
export default function PitchEngines() {
  const p = useHome().engines

  return (
    <section id="engines" className="relative scroll-mt-20 py-16 sm:py-24">
      <div className="container-content">
        <div className="max-w-2xl">
          <p className="eyebrow">{p.eyebrow}</p>
          <h2 className="section-title mt-4">{p.title}</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">{p.sub}</p>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-raised bg-raised/60 lg:grid-cols-3">
          {p.items.map((e, i) => {
            const accent = [PALETTE.data2, PALETTE.data3, PALETTE.hero][i % 3]
            return (
              <div key={e.name} className="flex flex-col bg-surface/80 p-8 backdrop-blur">
                <span className="h-1 w-10 rounded-full" style={{ background: accent }} aria-hidden="true" />
                <span className="mt-6 font-display text-3xl font-bold tracking-tight text-textured">{e.name}</span>
                <span className="mt-2 text-sm font-medium" style={{ color: accent }}>{e.kind}</span>
                <p className="mt-6 text-sm leading-relaxed text-muted">{e.fit}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
