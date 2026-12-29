import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react'
import { useRef } from 'react'
import { profile } from '../data/content'
import { scrollToTarget } from '../lib/scroll'

const ease = [0.22, 1, 0.36, 1] as const

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.9, ease, delay: 0.1 + i * 0.09 } }),
}

const profileLines = [
  { key: 'role', value: 'QA Engineer · AI Automation' },
  { key: 'base', value: 'Bengaluru, India' },
  { key: 'now', value: 'Freelance AI Automation · BigHaat' },
  { key: 'built', value: 'Arambha LMS · handwritingaone.com' },
  { key: 'stack', value: 'Python · Selenium · PyTest · Next.js' },
  { key: 'honours', value: 'NASSCOM Top Performer · 2026' },
]

function TestTerminal() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div
        aria-hidden="true"
        className="absolute top-[5%] -left-16 h-full w-3/4 bg-[radial-gradient(closest-side,rgb(37_99_235/0.22),transparent)] dark:bg-[radial-gradient(closest-side,rgb(37_99_235/0.35),transparent)]"
      />
      <div
        aria-hidden="true"
        className="absolute top-0 -right-16 h-full w-3/4 bg-[radial-gradient(closest-side,rgb(225_29_72/0.22),transparent)] dark:bg-[radial-gradient(closest-side,rgb(225_29_72/0.35),transparent)]"
      />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease, delay: 0.5 }}
        className="relative rounded-3xl bg-gradient-to-br from-blue-500/40 via-zinc-700/40 to-rose-500/40 p-px shadow-[-24px_24px_70px_-36px_rgb(37_99_235/0.55),24px_30px_80px_-36px_rgb(225_29_72/0.6)]"
      >
        <div className="rounded-[calc(1.5rem-1px)] bg-zinc-950 p-4 font-mono text-[11px] leading-relaxed text-zinc-400 sm:p-6 sm:text-[13px]">
          <div className="mb-4 flex items-center gap-1.5">
            <span className="size-3 rounded-full bg-blue-500" />
            <span className="size-3 rounded-full bg-zinc-600" />
            <span className="size-3 rounded-full bg-rose-500" />
            <span className="ml-auto text-[11px] tracking-widest text-zinc-500 uppercase">QA · AI · Web</span>
          </div>
          <p className="text-zinc-500">$ cat rakshith.profile</p>
          {profileLines.map((line, i) => (
            <motion.p
              key={line.key}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 + i * 0.15 }}
              className="flex min-w-0 gap-2 text-zinc-200 sm:gap-3"
            >
              <span className="w-14 shrink-0 text-blue-400 sm:w-16">{line.key}</span>
              <span className="truncate">{line.value}</span>
            </motion.p>
          ))}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="mt-2 font-semibold text-emerald-400"
          >
            ✓ open to work &amp; collaboration<span className="caret">▍</span>
          </motion.p>
        </div>
      </motion.div>
    </div>
  )
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const m = reduceMotion ? 0 : 1

  const watermarkY = useTransform(scrollYProgress, [0, 1], [0, 220 * m])
  const badgeY = useTransform(scrollYProgress, [0, 1], [0, -200 * m])
  const headlineY = useTransform(scrollYProgress, [0, 1], [0, -140 * m])
  const bodyY = useTransform(scrollYProgress, [0, 1], [0, -90 * m])
  const panelY = useTransform(scrollYProgress, [0, 1], [0, -240 * m])
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduceMotion ? 1 : 0.92])
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0])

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
        className="relative mx-auto grid min-h-screen max-w-6xl origin-top grid-cols-[minmax(0,1fr)] items-center gap-12 px-6 pt-24 pb-36 sm:gap-16 sm:pt-28 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-20 [@media(max-height:820px)]:pt-20 [@media(max-height:820px)]:pb-32"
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
              className="mt-7 max-w-xl text-base leading-relaxed [@media(max-height:820px)]:mt-5 [@media(max-height:820px)]:text-[15px] text-zinc-600 dark:text-zinc-400"
            >
              {profile.summary}
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={5}
              className="mt-9 flex flex-wrap gap-3 [@media(max-height:820px)]:mt-7"
            >
              <motion.button
                type="button"
                onClick={() => scrollToTarget('#projects')}
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                className="btn-primary group inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
              >
                View Projects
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
