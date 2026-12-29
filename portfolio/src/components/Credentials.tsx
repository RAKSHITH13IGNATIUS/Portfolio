import { motion } from 'framer-motion'
import { ArrowUpRight, Award, GraduationCap, Trophy } from 'lucide-react'
import { achievements, certifications, education } from '../data/content'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

function CardTitle({ icon: Icon, children }: { icon: typeof Trophy; children: string }) {
  return (
    <h3 className="flex items-center gap-3 text-lg font-semibold">
      <span className="flex size-9 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
        <Icon size={18} strokeWidth={1.8} />
      </span>
      {children}
    </h3>
  )
}

export function Credentials() {
  return (
    <section id="credentials" className="relative z-10 mx-auto max-w-6xl px-6 pt-10 pb-28">
      <SectionHeading
        index="05"
        eyebrow="Recognition"
        title={
          <>
            Achievements, education <span className="text-accent">&amp; certifications</span>
          </>
        }
      />

      <div className="mt-14 grid gap-4 md:grid-cols-4">
        <Reveal className="md:col-span-2 md:row-span-2">
          <div className="card-surface brand-hover h-full p-7">
            <CardTitle icon={Trophy}>Achievements &amp; Leadership</CardTitle>
            <ul className="mt-6 divide-y divide-zinc-100 dark:divide-white/5">
              {achievements.map((item) => (
                <li key={item.title} className="flex items-baseline gap-3 py-3">
                  <span className="bg-brand mt-1.5 size-1.5 shrink-0 self-start rounded-full" />
                  <div className="flex-1">
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center gap-1 py-1.5 font-medium hover:text-zinc-950 dark:hover:text-white"
                      >
                        {item.title}
                        <ArrowUpRight
                          size={13}
                          className="text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </a>
                    ) : (
                      <span className="font-medium">{item.title}</span>
                    )}
                    <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal className="md:col-span-2" delay={0.08}>
          <div className="card-surface brand-hover h-full p-7">
            <CardTitle icon={GraduationCap}>Education</CardTitle>
            <ol className="mt-6 space-y-5">
              {education.map((item) => (
                <li key={item.school} className="flex gap-4">
                  <span className="w-24 shrink-0 font-mono text-xs text-rose-600 dark:text-rose-400">
                    {item.period}
                  </span>
                  <div>
                    <p className="font-medium">{item.school}</p>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>

        <Reveal className="md:col-span-2" delay={0.14}>
          <div className="card-surface brand-hover h-full p-7">
            <CardTitle icon={Award}>Certifications</CardTitle>
            <ul className="mt-6 flex flex-wrap gap-2">
              {certifications.map((cert) => {
                const content = (
                  <>
                    <span className="font-medium text-ink dark:text-zinc-100">{cert.title}</span>
                    <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                      {cert.issuer}
                      {cert.year && ` · ${cert.year}`}
                    </span>
                  </>
                )
                const className =
                  'flex flex-col rounded-2xl border border-zinc-200 bg-white px-4 py-2.5 text-sm transition-colors hover:border-rose-400/60 dark:border-white/10 dark:bg-white/5 dark:hover:border-rose-400/50'
                return (
                  <motion.li
                    key={cert.title}
                    whileHover={{ y: -3 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 16 }}
                  >
                    {cert.href ? (
                      <a href={cert.href} target="_blank" rel="noreferrer" className={className}>
                        {content}
                      </a>
                    ) : (
                      <div className={className}>{content}</div>
                    )}
                  </motion.li>
                )
              })}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
