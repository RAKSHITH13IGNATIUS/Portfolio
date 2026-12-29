import { motion, useMotionValue, useTransform, type MotionValue } from 'framer-motion'
import { ArrowUpRight, Award, Sparkles } from 'lucide-react'
import type { Project, ProjectStatus } from '../data/content'
import { GithubIcon } from './BrandIcons'

const chip = 'bg-white/95 text-zinc-900 ring-white/40 dark:bg-zinc-950/80 dark:text-zinc-100 dark:ring-white/10'

const statusStyles: Record<ProjectStatus, { badge: string; dot: string }> = {
  Completed: { badge: chip, dot: 'bg-blue-500' },
  Working: { badge: chip, dot: 'bg-rose-500 animate-pulse' },
  'Seed-Funded': { badge: chip, dot: 'bg-brand' },
}

type ProjectCardProps = {
  project: Project
  index: number
  count: number
  progress?: MotionValue<number>
  variant: 'track' | 'grid'
  onExplain: (project: Project) => void
}

export function ProjectCard({ project, index, count, progress, variant, onExplain }: ProjectCardProps) {
  const idle = useMotionValue(0)
  const source = progress ?? idle
  const center = count > 1 ? index / (count - 1) : 0
  const numberX = useTransform(source, (p) => (progress ? (p - center) * -220 : 0))
  const previewX = useTransform(source, (p) => (progress ? (p - center) * -70 : 0))
  const status = statusStyles[project.status]
  const number = String(index + 1).padStart(2, '0')

  return (
    <article
      role="button"
      tabIndex={0}
      aria-label={`Explain ${project.title}`}
      onClick={() => onExplain(project)}
      onKeyDown={(e) => {
        if (e.target !== e.currentTarget) return
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onExplain(project)
        }
      }}
      className={`card-surface brand-hover group flex cursor-pointer flex-col overflow-hidden ${
        variant === 'track' ? 'h-[min(33rem,calc(100vh-15.5rem))] w-[min(78vw,34rem)] shrink-0' : 'h-full'
      }`}
    >
      <div className={`relative shrink-0 overflow-hidden ${variant === 'track' ? 'h-[38%] min-h-28' : 'h-44'}`}>
        <motion.div
          aria-hidden="true"
          style={{
            x: previewX,
            backgroundImage: `radial-gradient(circle at 12% 18%, rgb(37 99 235 / 0.5), transparent 46%), radial-gradient(circle at 88% 92%, rgb(225 29 72 / 0.5), transparent 50%), linear-gradient(125deg, ${project.hue[0]}, ${project.hue[1]})`,
          }}
          className="absolute inset-y-0 -inset-x-20"
        >
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                'linear-gradient(rgb(255 255 255 / 0.25) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.25) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />
        </motion.div>

        <motion.span
          aria-hidden="true"
          style={{ x: numberX }}
          className="absolute -right-2 -bottom-10 font-display text-[10rem] leading-none font-bold tracking-[-0.06em] text-white/25 transition-colors duration-500 group-hover:text-white/40"
        >
          {number}
        </motion.span>

        <div className="relative flex flex-wrap items-start gap-2 p-5">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px] font-medium ring-1 ${status.badge}`}
          >
            <span className={`size-1.5 rounded-full ${status.dot}`} />
            {project.status}
          </span>
          {project.award && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-2.5 py-1 font-mono text-[11px] font-medium text-white ring-1 ring-white/30 backdrop-blur">
              <Award size={12} />
              {project.award}
            </span>
          )}
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col p-6">
        <p className="font-mono text-[11px] tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
          {project.year} · {project.subtitle}
        </p>
        <h3 className="mt-2 text-2xl leading-tight font-bold">{project.title}</h3>
        <p
          className={`mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 ${variant === 'track' ? 'line-clamp-3' : ''}`}
        >
          {project.description}
        </p>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.map((tech) => (
            <li
              key={tech}
              className="rounded-md bg-zinc-100 px-2 py-1 font-mono text-[11px] text-zinc-600 dark:bg-white/5 dark:text-zinc-400"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-3 pt-5">
          <motion.button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onExplain(project)
            }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
            className="btn-secondary btn-secondary-crimson inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
          >
            <Sparkles size={14} /> Ask AI to Explain
          </motion.button>
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="group/link inline-flex min-h-10 items-center gap-1 text-xs font-semibold text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
            >
              {link.label === 'GitHub' && <GithubIcon size={14} />}
              {link.label}
              {link.label !== 'GitHub' && (
                <ArrowUpRight
                  size={13}
                  className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                />
              )}
            </a>
          ))}
        </div>
      </div>
    </article>
  )
}
