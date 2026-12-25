import { useContent } from '../i18n'
import { Reveal, SectionHeading } from './ui'

/* « Sur l'établi » : prototypes, projets d'équipe et outils en cours, sans lien. */
const TONE = {
  build: { dot: 'bg-build', text: 'text-build-light', border: 'border-[#2f7bff]/30' },
  break: { dot: 'bg-break', text: 'text-[#ff7a8c]', border: 'border-[#ff3d5a]/30' },
  secure: { dot: 'bg-gradient-to-r from-build to-break', text: 'text-[#c79bff]', border: 'border-[#a35bff]/30' },
}

export default function Workbench() {
  const { workbench: t } = useContent()
  return (
    <section id="etabli" data-nav="dark" className="on-dark relative bg-black pb-28 pt-12 md:pb-40 md:pt-20">
      <div className="container-wide">
        <SectionHeading
          dark
          index="04"
          eyebrow={t.eyebrow}
          title={
            <>
              {t.title[0]}
              <span className="text-mute">{t.title[1]}</span>
            </>
          }
          subtitle={t.subtitle}
        />
        <ul className="border-t border-line-dark">
          {t.items.map((it, k) => {
            const tone = TONE[it.tag as keyof typeof TONE]
            return (
              <Reveal as="li" key={it.title} delay={k * 0.05} className="border-b border-line-dark">
                <div className="grid gap-x-10 gap-y-3 py-7 md:grid-cols-[150px_1fr_auto] md:items-baseline md:py-8">
                  <span
                    className={`label inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1 !text-[11px] ${tone.border} ${tone.text}`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${tone.dot}`} />
                    {it.status}
                  </span>
                  <div className="max-w-2xl">
                    <h3 className="font-display text-[clamp(21px,2vw,26px)] font-semibold tracking-[-0.03em] text-white">
                      {it.title}
                    </h3>
                    <p className="mt-2 text-[15.5px] leading-relaxed text-[#a7a7ae]">{it.text}</p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 md:max-w-[260px] md:justify-end">
                    {it.stack.map((s) => (
                      <span key={s} className="chip bg-white/[0.06] !px-2.5 !py-0.5 !text-[12px] text-white/65">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
