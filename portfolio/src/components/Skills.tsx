import { motion } from 'framer-motion'
import {
  ChartColumn,
  Bot,
  Bug,
  ClipboardCheck,
  Code,
  Database,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import type { MouseEvent } from 'react'
import { skills, type SkillGroup } from '../data/content'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const icons: Record<SkillGroup['icon'], LucideIcon> = {
  automation: Bot,
  testing: Bug,
  process: ClipboardCheck,
  languages: Code,
  tools: Wrench,
  web: Database,
  analytics: ChartColumn,
}

const spans = [
  'md:col-span-3',
  'md:col-span-3',
  'md:col-span-3',
  'md:col-span-3',
  'md:col-span-2',
  'md:col-span-2',
  'md:col-span-2',
]

function trackPointer(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
}

export function Skills() {
  return (
    <section id="skills" className="relative z-10 mx-auto max-w-6xl px-6 pt-12 pb-28">
      <SectionHeading
        index="01"
        eyebrow="Toolkit"
        title={
          <>
            Tools I use to <span className="text-accent">ship with confidence</span>
          </>
        }
        description="From the first test case to the CI gate that blocks a bad build, plus the web stack and analytics to measure what matters."
      />

      <div className="mt-14 grid gap-4 md:grid-cols-6">
        {skills.map((group, i) => {
          const Icon = icons[group.icon]
          return (
            <Reveal key={group.title} delay={i * 0.05} className={spans[i]}>
              <div
                onMouseMove={trackPointer}
                className="card-surface spotlight brand-hover group h-full p-6"
              >
                <div className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400">
                  <Icon
                    size={14}
                    strokeWidth={2}
                    className="text-blue-600 transition-colors group-hover:text-rose-600 dark:text-blue-400 dark:group-hover:text-rose-400"
                  />
                  <h3 className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase">{group.title}</h3>
                  <span className="ml-auto font-mono text-[11px] text-zinc-400">
                    {String(group.items.length).padStart(2, '0')}
                  </span>
                </div>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <motion.li
                      key={item}
                      whileHover={{ y: -3 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                      className="cursor-default rounded-xl border border-blue-500/15 bg-blue-500/[0.06] px-3.5 py-2 text-[15px] font-semibold text-ink transition-colors hover:border-rose-400/50 hover:bg-rose-500/[0.07] dark:border-blue-400/20 dark:bg-blue-400/10 dark:text-white dark:hover:border-rose-400/50"
                    >
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
