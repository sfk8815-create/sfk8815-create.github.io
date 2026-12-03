import { useI18n } from '../i18n'
import { useHome } from '../i18n/useHome'
import Aurora from './bits/Aurora'
import BlurText from './bits/BlurText'
import TiltedCard from './bits/TiltedCard'
import CtaButton from './CtaButton'
import { scrollToId } from '../utils/scroll'

export default function Hero() {
  const { t, locale } = useI18n()
  const h = useHome()
  const isZh = locale === 'sc' || locale === 'tc'

  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-24 sm:pt-28">
      {/* 沉浸声场背景：两层 Aurora + 网格 */}
      <div className="absolute inset-0 grid-bg opacity-60" aria-hidden="true" />
      <div className="absolute inset-0" aria-hidden="true">
        <Aurora speed={0.22} className="opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-transparent to-ink" />
      </div>

      <div className="container-content relative z-10 grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        {/* 左列：文案 */}
        <div>
          <p className="eyebrow">{h.hero.eyebrow}</p>

          <BlurText
            as="h1"
            text={h.hero.title}
            charDelay={26}
            className={`mt-6 block font-display font-bold text-textured ${
              isZh ? 'text-4xl leading-tight sm:text-5xl lg:text-[3.4rem]' : 'text-4xl leading-[1.05] sm:text-6xl'
            }`}
          />

          <p className={`mt-5 font-display text-muted ${isZh ? 'text-lg tracking-[0.2em] sm:text-xl' : 'text-lg italic sm:text-xl'}`}>
            {h.hero.motto}
          </p>

          <p className="mt-8 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
            {h.hero.sub}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <CtaButton>{h.hero.primary}</CtaButton>
            <button
              type="button"
              onClick={() => scrollToId('product')}
              className="group inline-flex items-center gap-2 rounded-2xl border border-raised px-6 py-3.5 text-sm font-medium text-muted transition hover:border-cyan/40 hover:text-textured"
            >
              {h.hero.secondary}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="transition group-hover:translate-y-0.5">
                <path d="M12 5v14m0 0l-5-5m5 5l5-5" />
              </svg>
            </button>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-faint">
            <span className="font-mono">{h.hero.meta}</span>
            <span className="h-3 w-px bg-faint/30" aria-hidden="true" />
            <a
              href="https://github.com/sfk8815-create/AcouScope"
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 transition hover:text-cyan hover:underline"
            >
              {h.hero.github} ↗
            </a>
          </div>
        </div>

        {/* 右列：产品 Logo 3D 倾斜卡片 */}
        <div className="relative mx-auto w-full max-w-sm">
          <div
            className="absolute -inset-10 rounded-full opacity-40 blur-3xl"
            style={{ background: 'radial-gradient(circle, rgba(46,155,255,0.4), transparent 70%)' }}
            aria-hidden="true"
          />
          <TiltedCard className="relative">
            <div className="relative overflow-hidden rounded-[2rem]">
              {/* 产品主视觉：无边框描边，用真实立体阴影 */}
              <img
                src="/icon_1024.png"
                alt="AcouScope 产品 Logo"
                className="block h-auto w-full rounded-[2rem]"
                style={{
                  boxShadow: '0 30px 70px -20px rgba(0,0,0,.75), 0 10px 30px -18px rgba(17,42,92,.9)',
                }}
                loading="eager"
              />
            </div>
            {/* 底部信息条 */}
            <div className="flex items-center justify-between px-4 pt-3">
              <div>
                <p className="font-display text-sm font-semibold text-textured">AcouScope · 音析</p>
                <p className="text-xs text-faint">Acoustic Analysis</p>
              </div>
              <span className="rounded-md border border-cyan/40 bg-cyan/10 px-2 py-1 font-mono text-[11px] text-cyan">
                {t.hero.version}
              </span>
            </div>
          </TiltedCard>

        </div>
      </div>
    </section>
  )
}
