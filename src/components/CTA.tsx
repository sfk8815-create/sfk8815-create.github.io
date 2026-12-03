import { useHome } from '../i18n/useHome'
import Aurora from './bits/Aurora'
import CtaButton from './CtaButton'

export default function CTA() {
  const c = useHome().closing

  return (
    <section id="cta" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0" aria-hidden="true">
        <Aurora speed={0.25} className="opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/70 to-ink" />
      </div>

      <div className="container-content relative z-10 text-center">
        <h2 className="mx-auto max-w-3xl font-display font-bold text-textured" style={{ fontSize: 'clamp(2.4rem, 6vw, 4.4rem)' }}>
          {c.title}
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-muted">{c.sub}</p>

        <div className="mt-12 flex justify-center">
          <CtaButton href="#download">{c.button}</CtaButton>
        </div>
      </div>
    </section>
  )
}
