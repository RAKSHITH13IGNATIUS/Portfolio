import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Briefcase, ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { experience } from '../data/content'
import { scrollToCenter } from '../lib/scroll'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Experience() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="experience" className="relative z-10 mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        index="02"
        eyebrow="Experience"
        title={
          <>
            Where I’ve <span className="text-accent">built &amp; tested</span>
          </>
        }
      />

      <ol className="relative mt-14 ml-3 border-l border-zinc-200 dark:border-white/10">
        {experience.map((job, i) => {
          const isOpen = open === i
          return (
            <li key={job.role} className="relative pb-10 pl-8 last:pb-0 sm:pl-12">
              <span className="bg-brand absolute top-7 -left-[9px] flex size-[18px] items-center justify-center rounded-full shadow-[0_0_16px_-2px_rgb(225_29_72/0.5)] ring-4 ring-paper dark:ring-night">
                <span className="size-1.5 rounded-full bg-white" />
              </span>

              <Reveal delay={i * 0.08}>
                <div
                  id={`experience-card-${i}`}
                  className={`card-surface brand-hover overflow-hidden ${isOpen ? 'shadow-xl shadow-black/5' : ''}`}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-start gap-4 p-6 text-left sm:p-7"
                  >
                    <span className="hidden size-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 sm:flex dark:bg-blue-500/15 dark:text-blue-400">
                      <Briefcase size={19} strokeWidth={1.8} />
                    </span>
                    <span className="flex-1">
                      <span className="font-mono text-xs tracking-wider text-rose-600 uppercase dark:text-rose-400">
                        {job.period}
                      </span>
                      <span className="mt-1.5 block font-display text-xl font-semibold tracking-tight sm:text-2xl">
                        {job.role}
                      </span>
                      <span className="mt-1 block text-sm text-zinc-500 dark:text-zinc-400">
                        {job.company}
                        {job.location && ` · ${job.location}`}
                      </span>
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      className="mt-1 flex size-9 shrink-0 items-center justify-center rounded-full border border-zinc-200 text-zinc-500 dark:border-white/10"
                    >
                      <ChevronDown size={17} />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        onAnimationComplete={() => {
                          // Once fully open (and any other card has closed), bring it to the middle of the screen.
                          const card = document.getElementById(`experience-card-${i}`)
                          if (card && open === i) scrollToCenter(card)
                        }}
                      >
                        <div className="border-t border-zinc-100 px-6 pt-5 pb-7 sm:px-7 sm:pl-[5.25rem] dark:border-white/5">
                          <ul className="space-y-3">
                            {job.bullets.map((bullet) => (
                              <li
                                key={bullet}
                                className="relative pl-5 text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-300"
                              >
                                <span className="bg-brand absolute top-[0.6rem] left-0 size-1.5 rounded-full" />
                                {bullet}
                              </li>
                            ))}
                          </ul>
                          <div className="mt-5 flex flex-wrap gap-2">
                            {job.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-md bg-zinc-100 px-2 py-1 font-mono text-[11px] text-zinc-600 dark:bg-white/5 dark:text-zinc-400"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                          {job.links.length > 0 && (
                            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                              {job.links.map((link) => (
                                <a
                                  key={link.href}
                                  href={link.href}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="group inline-flex min-h-10 items-center gap-1 text-sm font-medium text-zinc-950 underline-offset-4 hover:underline dark:text-white"
                                >
                                  {link.label}
                                  <ArrowUpRight
                                    size={14}
                                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                  />
                                </a>
                              ))}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
