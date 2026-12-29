import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { experience, profile, projects, skills } from '../data/content'
import { scrollToTarget } from '../lib/scroll'

const ease = [0.22, 1, 0.36, 1] as const

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.9, ease, delay: 0.1 + i * 0.09 } }),
}

type Line = {
  k?: string
  v: string
  tone?: 'ok' | 'dim' | 'err'
  href?: string
  go?: string
}

const short = (s: string) => s.split(/[\s(]/)[0].toLowerCase()

const commands: Record<string, { hint: string; run: () => Line[] }> = {
  whoami: {
    hint: 'who I am',
    run: () => [
      { k: 'role', v: 'QA Engineer · AI Automation' },
      { k: 'base', v: profile.location },
      { k: 'now', v: 'Freelance AI Automation · BigHaat' },
      { k: 'built', v: 'Arambha LMS · handwritingaone.com' },
      { k: 'honours', v: 'NASSCOM Top Performer · 2026' },
      { v: '✓ open to work & collaboration', tone: 'ok' },
    ],
  },
  skills: {
    hint: 'what I use',
    run: () => [
      ...skills.map((g) => ({ k: g.icon, v: g.items.slice(0, 4).join(' · ') })),
    ],
  },
  experience: {
    hint: 'where I worked',
    run: () => [
      ...experience.map((e) => ({ k: short(e.company), v: e.role })),
      { v: '→ open full experience', tone: 'ok', go: '#experience' },
    ],
  },
  projects: {
    hint: 'what I built',
    run: () => [
      ...projects.map((p) => ({ k: p.year, v: p.title })),
      { v: '→ browse all projects', tone: 'ok', go: '#projects' },
    ],
  },
  contact: {
    hint: 'reach me',
    run: () => [
      { k: 'email', v: profile.email, href: `mailto:${profile.email}` },
      { k: 'phone', v: profile.phone, href: profile.phoneHref },
      { k: 'linkedin', v: 'in/rakshith-ignatius', href: profile.linkedin },
      { k: 'github', v: 'RAKSHITH13IGNATIUS', href: profile.github },
    ],
  },
}

const chips = Object.keys(commands)

function runCommand(raw: string): Line[] {
  const cmd = raw.trim().toLowerCase()
  if (cmd === 'help' || cmd === '') {
    return [...chips.map((c): Line => ({ k: c, v: commands[c].hint })), { v: 'tap a command above, or type one', tone: 'dim' }]
  }
  if (commands[cmd]) return commands[cmd].run()
  if (cmd.includes('hire')) {
    return [
      { v: '✓ permission granted. great choice.', tone: 'ok' },
      ...commands.contact.run(),
    ]
  }
  return [
    { v: `command not found: ${cmd.slice(0, 24)}`, tone: 'err' },
    { v: "type 'help' to see what I can do", tone: 'dim' },
  ]
}

function TestTerminal() {
  const reduceMotion = useReducedMotion()
  const [cmd, setCmd] = useState('')
  const [typed, setTyped] = useState('')
  const [lines, setLines] = useState<Line[]>([])
  const [busy, setBusy] = useState(true)
  const [draft, setDraft] = useState('')
  const [run, setRun] = useState(0)
  const timer = useRef<number | undefined>(undefined)

  // Mouse-only tilt and spotlight: touch screens get the flat card.
  const box = useRef<HTMLDivElement>(null)
  const rx = useSpring(0, { stiffness: 200, damping: 20 })
  const ry = useSpring(0, { stiffness: 200, damping: 20 })

  const execute = (command: string) => {
    window.clearInterval(timer.current)
    setCmd(command)
    setLines([])
    setBusy(true)
    setRun((n) => n + 1)
    if (reduceMotion) {
      setTyped(command)
      setLines(runCommand(command))
      setBusy(false)
      return
    }
    let i = 0
    setTyped('')
    timer.current = window.setInterval(() => {
      i += 1
      setTyped(command.slice(0, i))
      if (i >= command.length) {
        window.clearInterval(timer.current)
        window.setTimeout(() => {
          setLines(runCommand(command))
          setBusy(false)
        }, 180)
      }
    }, 55)
  }

  useEffect(() => {
    const start = window.setTimeout(() => execute('whoami'), 1100)
    return () => {
      window.clearTimeout(start)
      window.clearInterval(timer.current)
    }
    // run once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || reduceMotion || !box.current) return
    const r = box.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    box.current.style.setProperty('--mx', `${px * 100}%`)
    box.current.style.setProperty('--my', `${py * 100}%`)
    ry.set((px - 0.5) * 8)
    rx.set((0.5 - py) * 8)
  }
  const onLeave = () => {
    rx.set(0)
    ry.set(0)
  }

  return (
    <div className="relative mx-auto w-full max-w-md [perspective:1200px]">
      <div
        aria-hidden="true"
        className="absolute top-[5%] -left-16 h-full w-3/4 bg-[radial-gradient(closest-side,rgb(37_99_235/0.22),transparent)] dark:bg-[radial-gradient(closest-side,rgb(37_99_235/0.35),transparent)]"
      />
      <div
        aria-hidden="true"
        className="absolute top-0 -right-16 h-full w-3/4 bg-[radial-gradient(closest-side,rgb(225_29_72/0.22),transparent)] dark:bg-[radial-gradient(closest-side,rgb(225_29_72/0.35),transparent)]"
      />
      <motion.div
        ref={box}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease, delay: 0.5 }}
        style={{ rotateX: rx, rotateY: ry }}
        className="group/term relative rounded-3xl bg-gradient-to-br from-blue-500/50 via-zinc-700/40 to-rose-500/50 p-px shadow-[-24px_24px_70px_-36px_rgb(37_99_235/0.55),24px_30px_80px_-36px_rgb(225_29_72/0.6)]"
      >
        <div className="relative overflow-hidden rounded-[calc(1.5rem-1px)] bg-zinc-950 font-mono text-[11px] leading-relaxed text-zinc-400 sm:text-[13px]">
          {/* cursor spotlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/term:opacity-100"
            style={{ background: 'radial-gradient(260px circle at var(--mx,50%) var(--my,50%), rgb(59 130 246 / 0.13), transparent 70%)' }}
          />
          {/* scanline sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,rgb(255_255_255/0.025)_0px,rgb(255_255_255/0.025)_1px,transparent_1px,transparent_3px)]"
          />

          <div className="relative flex items-center gap-1.5 border-b border-white/[0.06] px-4 py-3 sm:px-5">
            <span className="size-3 rounded-full bg-blue-500" />
            <span className="size-3 rounded-full bg-zinc-600" />
            <span className="size-3 rounded-full bg-rose-500" />
            <span className="ml-auto truncate text-[10px] tracking-wider text-zinc-500 sm:text-[11px]">rakshith@portfolio: ~</span>
          </div>

          <div className="relative flex gap-1.5 overflow-x-auto px-4 pt-3 [scrollbar-width:none] sm:px-5">
            {chips.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => execute(c)}
                className={`min-h-8 shrink-0 cursor-pointer rounded-md border px-2.5 text-[11px] transition-colors sm:text-xs ${
                  cmd === c
                    ? 'border-blue-400/50 bg-blue-500/15 text-blue-300'
                    : 'border-white/10 text-zinc-400 hover:border-white/25 hover:text-zinc-100'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="relative h-[200px] px-4 pt-3 pb-4 sm:h-[232px] sm:px-5">
            <p className="text-zinc-300">
              <span className="text-emerald-400">➜</span> <span className="text-blue-400">~</span> {typed}
              {busy && <span className="caret text-zinc-300">▍</span>}
            </p>
            <div key={run}>
              {lines.map((line, i) => {
                const tone =
                  line.tone === 'ok'
                    ? 'font-semibold text-emerald-400'
                    : line.tone === 'err'
                      ? 'text-rose-400'
                      : line.tone === 'dim'
                        ? 'text-zinc-500'
                        : 'text-zinc-200'
                const text = line.href ? (
                  <a href={line.href} target="_blank" rel="noreferrer" className="truncate underline decoration-zinc-600 underline-offset-2 hover:text-white hover:decoration-white">
                    {line.v}
                  </a>
                ) : line.go ? (
                  <button type="button" onClick={() => scrollToTarget(line.go!)} className="cursor-pointer truncate underline-offset-2 hover:underline">
                    {line.v}
                  </button>
                ) : (
                  <span className="truncate">{line.v}</span>
                )
                return (
                  <motion.p
                    key={i}
                    initial={reduceMotion ? false : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07, duration: 0.25 }}
                    className={`flex min-w-0 gap-2 sm:gap-3 ${tone} ${line.tone ? 'mt-1' : ''}`}
                  >
                    {line.k && <span className="w-16 shrink-0 truncate text-blue-400 sm:w-20">{line.k}</span>}
                    {text}
                  </motion.p>
                )
              })}
            </div>
            {!busy && (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  execute(draft || 'help')
                  setDraft('')
                }}
                className="absolute inset-x-4 bottom-3 flex items-center gap-2 text-zinc-300 sm:inset-x-5"
              >
                <span className="text-emerald-400">➜</span>
                <span className="text-blue-400">~</span>
                <input
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  aria-label="Type a terminal command"
                  placeholder="type help…"
                  spellCheck={false}
                  autoCapitalize="off"
                  autoComplete="off"
                  maxLength={40}
                  className="min-w-0 flex-1 bg-transparent text-zinc-100 caret-emerald-400 outline-none placeholder:text-zinc-600"
                />
              </form>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  )
}

function useIsWide() {
  const query = '(min-width: 1024px)'
  const [wide, setWide] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const onChange = () => setWide(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return wide
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const wide = useIsWide()
  const m = reduceMotion ? 0 : 1

  // Desktop: text and terminal sit side by side, so layered parallax and an
  // early fade read well. Phone: they are stacked, and the terminal is what you
  // are looking at while scrolling, so it must stay put, sharp and fully visible
  // until it has nearly left the screen.
  const watermarkY = useTransform(scrollYProgress, [0, 1], [0, (wide ? 220 : 120) * m])
  const badgeY = useTransform(scrollYProgress, [0, 1], [0, (wide ? -200 : -30) * m])
  const headlineY = useTransform(scrollYProgress, [0, 1], [0, (wide ? -140 : -20) * m])
  const bodyY = useTransform(scrollYProgress, [0, 1], [0, (wide ? -90 : -10) * m])
  const panelY = useTransform(scrollYProgress, [0, 1], [0, (wide ? -240 : 0) * m])
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduceMotion || !wide ? 1 : 0.92])
  const opacity = useTransform(scrollYProgress, wide ? [0, 0.85] : [0.7, 1], [1, 0])

  return (
    <section ref={ref} id="home" className="relative min-h-screen overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[8%] -left-[18%] size-[46rem] rounded-full bg-[radial-gradient(circle,rgb(37_99_235/0.15),transparent_65%)] dark:bg-[radial-gradient(circle,rgb(37_99_235/0.18),transparent_65%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[2%] -right-[16%] size-[48rem] rounded-full bg-[radial-gradient(circle,rgb(225_29_72/0.13),transparent_65%)] dark:bg-[radial-gradient(circle,rgb(225_29_72/0.17),transparent_65%)]"
      />

      <motion.svg
        aria-hidden="true"
        style={{ y: watermarkY }}
        viewBox="0 0 1600 240"
        preserveAspectRatio="xMidYMid meet"
        className="pointer-events-none absolute inset-x-0 top-[3%] w-full select-none [@media(max-height:820px)]:top-[1%]"
      >
        <defs>
          <linearGradient id="watermark-stroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#E11D48" />
          </linearGradient>
        </defs>
        <text
          x="50%"
          y="190"
          textAnchor="middle"
          fill="none"
          stroke="url(#watermark-stroke)"
          strokeWidth="1.2"
          strokeOpacity="0.3"
          className="font-display"
          style={{ fontSize: 200, fontWeight: 300, letterSpacing: '-0.04em' }}
        >
          BUILD · TEST · SHIP
        </text>
      </motion.svg>


      <motion.div
        style={{ scale, opacity }}
        className="page relative grid min-h-screen origin-top grid-cols-[minmax(0,1fr)] items-center gap-12 pt-24 pb-6 sm:gap-16 sm:pb-20 sm:pt-28 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-20 [@media(max-height:820px)]:pt-20 [@media(max-height:820px)]:sm:pb-16"
      >
        <div>
          <motion.div style={{ y: badgeY }}>
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0}
              className="inline-flex items-center gap-2.5 rounded-full border border-emerald-200 bg-emerald-50/80 py-1.5 pr-4 pl-3 text-sm font-medium text-emerald-800 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300"
            >
              <span className="relative flex size-2.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
              </span>
              Open to Work &amp; Collaborate
            </motion.div>
          </motion.div>

          <motion.div style={{ y: headlineY }}>
            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={1}
              className="mt-7 text-5xl leading-[0.95] font-bold sm:text-7xl lg:text-[5.5rem] [@media(max-height:820px)]:mt-5 [@media(max-height:820px)]:lg:text-[4.25rem]"
            >
              Rakshith
              <br />
              <span className="text-accent">Ignatius R</span>
            </motion.h1>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={2}
              className="mt-6 max-w-xl font-display text-xl leading-snug font-medium tracking-[-0.025em] text-balance text-zinc-800 sm:text-2xl dark:text-zinc-200"
            >
              {profile.tagline}
            </motion.p>
          </motion.div>

          <motion.div style={{ y: bodyY }}>
            <motion.ul
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={3}
              className="mt-6 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-zinc-500 dark:text-zinc-400"
            >
              <li className="flex items-center gap-1.5">
                <MapPin size={14} /> {profile.location}
              </li>
              <li>
                <a href={`mailto:${profile.email}`} className="flex min-h-9 items-center gap-1.5 hover:text-zinc-950 dark:hover:text-white">
                  <Mail size={14} /> {profile.email}
                </a>
              </li>
              <li>
                <a href={profile.phoneHref} className="flex min-h-9 items-center gap-1.5 hover:text-zinc-950 dark:hover:text-white">
                  <Phone size={14} /> {profile.phone}
                </a>
              </li>
            </motion.ul>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={4}
              className="mt-5 max-w-md text-base leading-relaxed [@media(max-height:820px)]:mt-5 [@media(max-height:820px)]:text-[15px] text-zinc-600 dark:text-zinc-400"
            >
              {profile.summary}
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={5}
              className="mt-7 flex flex-wrap gap-3 [@media(max-height:820px)]:mt-6"
            >
              <motion.button
                type="button"
                onClick={() => scrollToTarget('#experience')}
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                className="btn-primary group inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
              >
                View Experience
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </motion.button>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          style={{ y: panelY }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease, delay: 0.3 }}
          className="pb-10"
        >
          <TestTerminal />
        </motion.div>
      </motion.div>
    </section>
  )
}
