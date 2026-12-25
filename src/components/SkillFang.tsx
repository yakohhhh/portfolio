import { site } from '../data'
import { useContent } from '../i18n'
import { Icon, Label, Reveal, useInView } from './ui'

/* =============================================================================
 *  SkillFang : la scène « à la une ».
 *  Le visuel reprend l'idée de skillfang.com : à gauche ce qui reste sur le
 *  poste, à droite ce que lit l'assistant. Les valeurs sont celles du jeu
 *  d'essai fictif de SkillFang (domaine .example, adresse de documentation).
 * ========================================================================== */

const i = (n: number) => ({ ['--i' as string]: n })

function MaskDemo() {
  const [ref, inView] = useInView<HTMLDivElement>(0.3)
  const d = useContent().skillfang.demo
  return (
    <div ref={ref} className={`relative ${inView ? 'is-in' : ''}`}>
      <div
        className="pointer-events-none absolute -inset-10 rounded-full opacity-60 blur-3xl"
        style={{ background: 'radial-gradient(circle at 60% 40%, rgba(47,123,255,0.45), transparent 65%)' }}
      />
      <div className="relative overflow-hidden rounded-2xl border border-[#2a3a66] bg-[#0a1124]/90 shadow-[0_40px_120px_-40px_rgba(47,123,255,0.55)] backdrop-blur">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 border-b border-[#1d2a4d] px-4 py-3.5 font-mono text-[11.5px] sm:px-5 sm:text-[12.5px]">
          <span className="text-white/45">{d.left}</span>
          <span />
          <span className="text-right text-[#74aeff]">{d.right}</span>
        </div>
        <ul className="divide-y divide-[#16213f] font-mono text-[12px] sm:text-[13.5px]">
          {d.rows.map(([label, real, alias], k) => (
            <li key={label} className="mask-row grid grid-cols-[1fr_auto_auto] items-center gap-2.5 px-4 py-3 sm:grid-cols-[84px_1fr_auto_auto] sm:gap-3 sm:px-5" style={i(k)}>
              <span className="hidden text-white/35 sm:inline">{label}</span>
              <span className="mask-real relative min-w-0 max-w-full justify-self-start truncate text-white/85">{real}</span>
              <span className="mask-arrow text-[#4f8dff]" aria-hidden="true">
                →
              </span>
              <span className="mask-alias rounded-md bg-[#173270] px-2 py-1 text-white">{alias}</span>
            </li>
          ))}
        </ul>
        <div className="mask-foot border-t border-[#1d2a4d] bg-black/30 px-4 py-3.5 font-mono text-[11.5px] text-white/60 sm:px-5 sm:text-[12.5px]">
          <p>
            <span className="text-[#74aeff]">$</span> {d.cmd}
          </p>
          <p className="mt-1 text-[#5fe08a]">✓ {d.result}</p>
        </div>
      </div>
    </div>
  )
}

export default function SkillFang() {
  const { skillfang: t } = useContent()
  return (
    <section
      id="skillfang"
      data-nav="dark"
      className="on-dark relative overflow-hidden pb-16 pt-28 md:pb-20 md:pt-40"
      style={{ background: 'radial-gradient(120% 80% at 80% 0%, #0d2150 0%, #050a18 55%, #000 100%)' }}
    >
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="container-wide relative">
        <Reveal>
          <Label index="02" dark>
            {t.eyebrow}
          </Label>
        </Reveal>

        <div className="mt-10 grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#2a3a66] bg-[#0d1a3a]/70 px-3.5 py-1.5 text-[13px] text-[#a9c6ff]">
                <span className="relative flex h-2 w-2">
                  <span className="ping absolute inline-flex h-full w-full rounded-full bg-[#4f8dff] opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#4f8dff]" />
                </span>
                {t.badge}
              </span>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="headline-xl mt-6 text-white">
                {t.title[0]}
                <span className="text-[#5b9bff]">{t.title[1]}</span>
                <span className="text-break">.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-5 font-display text-[clamp(22px,2.3vw,30px)] font-semibold leading-[1.2] tracking-[-0.03em] text-white/90">
                {t.pitch}
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-[#9aa3b8]">{t.text}</p>
            </Reveal>
            <Reveal delay={0.24}>
              <dl className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
                {t.stats.map((s) => (
                  <div key={s.value} className="flex items-center gap-4 rounded-2xl border border-[#1d2a4d] bg-[#0a1124]/70 px-4 py-3.5 sm:block sm:p-5">
                    <dt className="sr-only">{s.label}</dt>
                    <dd className="min-w-[92px] whitespace-nowrap font-display text-[clamp(24px,2.6vw,36px)] font-semibold leading-none tracking-[-0.04em] text-white sm:min-w-0">
                      {s.value}
                    </dd>
                    <dd className="text-[13.5px] leading-snug text-[#8b94aa] sm:mt-2">{s.label}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
                <a href={site.skillfang} target="_blank" rel="noopener" className="btn-primary">
                  {t.cta} <Icon name="arrowUpRight" size={16} />
                </a>
                <span className="inline-flex items-center gap-2 text-[15px] text-white/55">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#30d158]" /> {t.status}
                </span>
              </div>
            </Reveal>
          </div>

          <Reveal variant="scale" delay={0.1}>
            <MaskDemo />
            <p className="mt-4 text-center text-[13px] text-white/40">{t.note}</p>
          </Reveal>
        </div>

        {/* Ce que j'ai construit */}
        <div className="mt-20 grid gap-4 sm:grid-cols-2 lg:mt-28 lg:grid-cols-4">
          {t.pillars.map((p, k) => (
            <Reveal key={p.title} delay={k * 0.06} className="h-full">
              <div className="flex h-full flex-col rounded-[24px] border border-[#1d2a4d] bg-[#0a1124]/70 p-6">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#173270] text-[#a9c6ff]">
                  <Icon name={p.icon} size={19} />
                </span>
                <h3 className="mt-5 font-display text-[19px] font-semibold tracking-[-0.025em] text-white">{p.title}</h3>
                <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-[#8b94aa]">{p.text}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {p.tags.map((tag) => (
                    <span key={tag} className="chip bg-white/[0.06] !px-2.5 !py-0.5 !text-[12px] text-white/70">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
