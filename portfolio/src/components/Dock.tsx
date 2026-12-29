import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { House, Moon, PenTool, Sun } from 'lucide-react'
import { useRef, useState, type ReactNode } from 'react'
import { profile } from '../data/content'
import { useTheme } from '../hooks/useTheme'
import { scrollToTarget } from '../lib/scroll'
import { GithubIcon, LinkedinIcon } from './BrandIcons'

const SPRING = { stiffness: 350, damping: 18, mass: 0.4 }
const BASE = 40
const MAX = 62
const RANGE = 140

type DockItemProps = {
  mouseX: MotionValue<number>
  label: string
  children: ReactNode
  onClick?: () => void
  href?: string
  round?: boolean
}

function DockItem({ mouseX, label, children, onClick, href, round }: DockItemProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState(false)

  const distance = useTransform(mouseX, (x) => {
    const bounds = ref.current?.getBoundingClientRect()
    if (!bounds || !Number.isFinite(x)) return RANGE + 1
    return x - bounds.left - bounds.width / 2
  })

  const size = useSpring(useTransform(distance, [-RANGE, 0, RANGE], [BASE, MAX, BASE]), SPRING)
  const lift = useSpring(useTransform(distance, [-RANGE, 0, RANGE], [0, -10, 0]), SPRING)
  const iconScale = useSpring(useTransform(distance, [-RANGE, 0, RANGE], [1, 1.35, 1]), SPRING)

  const surface = round
    ? 'rounded-full bg-zinc-100 text-zinc-700 dark:bg-white/10 dark:text-zinc-100'
    : 'rounded-full text-zinc-900 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white'

  const content = (
    <motion.div
      ref={ref}
      style={{ width: size, height: size, y: lift }}
      className={`relative flex items-center justify-center transition-colors ${surface}`}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      whileTap={{ scale: 0.85 }}
    >
      <AnimatePresence>
        {hovered && (
          <motion.span
            role="tooltip"
            initial={{ opacity: 0, y: 6, x: '-50%', scale: 0.9 }}
            animate={{ opacity: 1, y: -2, x: '-50%', scale: 1 }}
            exit={{ opacity: 0, y: 4, x: '-50%', scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 500, damping: 28 }}
            className="pointer-events-none absolute -top-11 left-1/2 rounded-lg bg-ink px-2.5 py-1 font-mono text-[11px] font-medium whitespace-nowrap text-white shadow-lg dark:bg-white dark:text-ink"
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{ opacity: hovered ? 0.45 : 0, scale: hovered ? 1 : 0.6 }}
        transition={{ type: 'spring', stiffness: 400, damping: 24 }}
        className="bg-brand pointer-events-none absolute inset-0 rounded-full blur-md"
      />
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.8 }}
        transition={{ type: 'spring', stiffness: 400, damping: 24 }}
        className="brand-ring pointer-events-none absolute -inset-[2px] rounded-full"
      />
      <motion.span style={{ scale: iconScale }} className="relative flex items-center justify-center">
        {children}
      </motion.span>
    </motion.div>
  )

  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" aria-label={label} className="rounded-full">
        {content}
      </a>
    )
  }

  return (
    <button type="button" onClick={onClick} aria-label={label} className="cursor-pointer rounded-full">
      {content}
    </button>
  )
}

export function Dock() {
  const mouseX = useMotionValue(Infinity)
  const { theme, toggle } = useTheme()

  return (
    <motion.nav
      aria-label="Primary"
      initial={{ y: 80, opacity: 0, x: '-50%' }}
      animate={{ y: 0, opacity: 1, x: '-50%' }}
      transition={{ type: 'spring', stiffness: 260, damping: 22, delay: 0.6 }}
      onPointerMove={(e) => {
        // Magnify follows a real mouse only. A finger tap also sends a pointer
        // event but never a "leave", which left the tapped icon stuck enlarged.
        if (e.pointerType === 'mouse') mouseX.set(e.clientX)
      }}
      onPointerLeave={() => mouseX.set(Infinity)}
      onPointerUp={(e) => {
        if (e.pointerType !== 'mouse') mouseX.set(Infinity)
      }}
      className="fixed bottom-6 left-1/2 z-50 flex h-14 items-end gap-2 rounded-full border border-zinc-200/80 bg-white/80 px-3 pb-2 shadow-lg shadow-black/[0.08] backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-900/80 dark:shadow-black/50"
    >
      <DockItem mouseX={mouseX} label="Home" onClick={() => scrollToTarget(0)}>
        <House size={19} strokeWidth={1.8} />
      </DockItem>
      <DockItem mouseX={mouseX} label="Projects" onClick={() => scrollToTarget('#projects')}>
        <PenTool size={19} strokeWidth={1.8} />
      </DockItem>
      <DockItem mouseX={mouseX} label="GitHub" href={profile.github}>
        <GithubIcon size={18} />
      </DockItem>
      <DockItem mouseX={mouseX} label="LinkedIn" href={profile.linkedin}>
        <LinkedinIcon size={17} />
      </DockItem>
      <div aria-hidden="true" className="mb-1.5 h-7 w-px self-end bg-zinc-200 dark:bg-white/15" />
      <DockItem
        mouseX={mouseX}
        label={theme === 'dark' ? 'Light mode' : 'Dark mode'}
        onClick={toggle}
        round
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={theme}
            initial={{ rotate: -90, scale: 0, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={{ rotate: 90, scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className="flex"
          >
            {theme === 'dark' ? <Moon size={18} strokeWidth={1.8} /> : <Sun size={18} strokeWidth={1.8} />}
          </motion.span>
        </AnimatePresence>
      </DockItem>
    </motion.nav>
  )
}
