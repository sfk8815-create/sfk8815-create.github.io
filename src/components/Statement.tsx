import type { Pillar } from '../i18n/home'
import BlurText from './bits/BlurText'

/** 品牌陈述区块：一句立论 + 一段说明 + 少量标签。align 控制左右交替。 */
export default function Statement({ id, pillar, align = 'left' }: { id?: string; pillar: Pillar; align?: 'left' | 'right' }) {
  const right = align === 'right'
  return (
    <section id={id} className="relative scroll-mt-20 py-20 sm:py-28">
      <div className="container-content">
        <div className={`grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end ${right ? 'lg:[&>*:first-child]:order-2' : ''}`}>
          <div>
            <p className="eyebrow">{pillar.eyebrow}</p>
            <BlurText
              as="h2"
              text={pillar.title}
              charDelay={22}
              className="mt-5 font-display font-semibold leading-[1.15] text-textured"
              style={{ fontSize: 'clamp(2rem, 4.6vw, 3.6rem)' }}
            />
          </div>
          <div className="lg:pb-2">
            <p className="max-w-xl text-lg leading-relaxed text-muted">{pillar.body}</p>
            <div className="mt-7 flex flex-wrap gap-2.5">
              {pillar.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-raised bg-surface/60 px-3.5 py-1.5 font-mono text-[11px] tracking-wide text-muted">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
