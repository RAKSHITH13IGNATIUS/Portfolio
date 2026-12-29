import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { projectFilters, projects, type Project, type ProjectCategory } from '../data/content'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { scrollByDelta, scrollToTarget } from '../lib/scroll'
import { ProjectCard } from './ProjectCard'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

type Filter = 'all' | ProjectCategory

type FilterTabsProps = {
  value: Filter
  onChange: (value: Filter) => void
}

function FilterTabs({ value, onChange }: FilterTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Filter projects"
      className="no-scrollbar inline-flex max-w-full gap-1 overflow-x-auto rounded-full border border-zinc-200 bg-white/80 p-1 backdrop-blur dark:border-white/10 dark:bg-white/5"
    >
      {projectFilters.map((filter) => {
        const active = value === filter.id
        return (
          <button
            key={filter.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(filter.id)}
            className={`relative shrink-0 cursor-pointer rounded-full px-3 py-2 text-xs whitespace-nowrap sm:px-4 font-semibold transition-colors sm:text-sm ${
              active ? 'text-white' : 'text-zinc-600 hover:text-ink dark:text-zinc-400 dark:hover:text-white'
            }`}
          >
            {active && (
              <motion.span
                layoutId="project-filter-pill"
                className="bg-brand absolute inset-0 rounded-full shadow-md shadow-rose-900/20"
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              />
            )}
            <span className="relative">{filter.label}</span>
          </button>
        )
      })}
    </div>
  )
}

type LayoutProps = {
  items: Project[]
  filter: Filter
  onFilter: (value: Filter) => void
  onExplain: (project: Project) => void
}

function HorizontalProjects({ items, filter, onFilter, onExplain }: LayoutProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const distance = useMotionValue(0)
  const [active, setActive] = useState(0)
  const count = items.length

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const progress = useSpring(scrollYProgress, { stiffness: 170, damping: 32, mass: 0.35 })
  const x = useTransform([progress, distance], ([p, d]: number[]) => -p * d)
  const barScale = useTransform(progress, [0, 1], [1 / Math.max(count, 1), 1])

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setActive(Math.min(count - 1, Math.max(0, Math.round(v * (count - 1)))))
  })

  useLayoutEffect(() => {
    const track = trackRef.current
    if (!track) return
    const measure = () => distance.set(Math.max(0, track.offsetWidth - window.innerWidth))
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(track)
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [count, distance])

  // The track is driven by vertical page scroll. Sideways input (trackpad swipe, Shift+wheel,
  // tilt wheel) is turned into the same scroll, so swiping right-to-left moves through projects too.
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return
      const rect = section.getBoundingClientRect()
      const pinned = rect.top <= 1 && rect.bottom >= window.innerHeight - 1
      if (!pinned) return
      const atStart = rect.top >= -1 && e.deltaX < 0
      const atEnd = rect.bottom <= window.innerHeight + 1 && e.deltaX > 0
      if (atStart || atEnd) return
      e.preventDefault()
      e.stopPropagation()
      // Convert sideways pixels to the vertical scroll that moves the cards by the same amount.
      const verticalRange = section.offsetHeight - window.innerHeight
      const ratio = distance.get() > 0 ? verticalRange / distance.get() : 1
      scrollByDelta(e.deltaX * ratio)
    }
    section.addEventListener('wheel', onWheel, { passive: false, capture: true })
    return () => section.removeEventListener('wheel', onWheel, { capture: true })
  }, [distance])

  const handleFilter = (value: Filter) => {
    onFilter(value)
    const top = sectionRef.current?.getBoundingClientRect().top ?? 0
    if (top < 0) scrollToTarget('#projects')
  }

  return (
    <section
      id="projects"
      ref={sectionRef}
      style={{ height: `${100 + count * 55}vh` }}
      className="relative z-10"
    >
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-end justify-between gap-6 px-6 pt-16">
          <div>
            <p className="mb-3 flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-zinc-500 uppercase dark:text-zinc-400">
              <span className="text-accent font-semibold">03</span>
              <span className="h-px w-8 bg-gradient-to-r from-blue-500/70 to-rose-500/70" />
              <span className="text-blue-700/80 dark:text-blue-300/80">Selected Work</span>
            </p>
            <h2 className="text-4xl leading-none font-bold lg:text-5xl">
              Projects that <span className="text-accent">earn their keep</span>
            </h2>
          </div>
          <FilterTabs value={filter} onChange={handleFilter} />
        </div>

        <div className="mx-auto mt-7 flex w-full max-w-6xl items-center gap-4 px-6">
          <span className="font-mono text-xs text-zinc-500 tabular-nums dark:text-zinc-400">
            {String(active + 1).padStart(2, '0')}
          </span>
          <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-zinc-200 dark:bg-white/10">
            <motion.div
              style={{ scaleX: barScale }}
              className="h-full origin-left rounded-full bg-gradient-to-r from-blue-500 to-rose-500"
            />
          </div>
          <span className="font-mono text-xs text-zinc-500 tabular-nums dark:text-zinc-400">
            {String(count).padStart(2, '0')}
          </span>
        </div>

        <div className="flex flex-1 items-center pb-24">
          <motion.div
            ref={trackRef}
            style={{ x }}
            className="flex w-max gap-6 pr-[8vw] pl-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))] will-change-transform"
          >
            {items.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={i}
                count={count}
                progress={progress}
                variant="track"
                onExplain={onExplain}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function StackedProjects({ items, filter, onFilter, onExplain }: LayoutProps) {
  return (
    <section id="projects" className="relative z-10 mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        index="03"
        eyebrow="Selected Work"
        title={
          <>
            Projects that <span className="text-accent">earn their keep</span>
          </>
        }
      />
      <Reveal className="mt-8">
        <FilterTabs value={filter} onChange={onFilter} />
      </Reveal>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {items.map((project, i) => (
          <Reveal key={project.id} delay={(i % 2) * 0.08} className="h-full">
            <ProjectCard
              project={project}
              index={i}
              count={items.length}
              variant="grid"
              onExplain={onExplain}
            />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export function Projects({ onExplain }: { onExplain: (project: Project) => void }) {
  const [filter, setFilter] = useState<Filter>('all')
  const isDesktop = useMediaQuery('(min-width: 768px)')
  const reduceMotion = useReducedMotion()
  const items = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => p.categories.includes(filter))),
    [filter],
  )

  const props = { items, filter, onFilter: setFilter, onExplain }
  return isDesktop && !reduceMotion ? <HorizontalProjects {...props} /> : <StackedProjects {...props} />
}
