import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion'
import { useRef } from 'react'

const wrap = (min: number, max: number, value: number) => {
  const range = max - min
  return ((((value - min) % range) + range) % range) + min
}

type RowProps = {
  items: string[]
  baseVelocity: number
  variant: 'solid' | 'outline'
}

function MarqueeRow({ items, baseVelocity, variant }: RowProps) {
  const reduceMotion = useReducedMotion()
  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 })
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], { clamp: false })
  const x = useTransform(baseX, (v) => `${wrap(-50, -25, v)}%`)
  const direction = useRef(1)
  const paused = useRef(false)
  const rowRef = useRef<HTMLDivElement>(null)
  const visible = useInView(rowRef, { margin: '200px 0px' })

  useAnimationFrame((_, delta) => {
    if (reduceMotion || paused.current || !visible) return
    const factor = velocityFactor.get()
    if (factor < 0) direction.current = -1
    else if (factor > 0) direction.current = 1
    let moveBy = direction.current * baseVelocity * (delta / 1000)
    moveBy += direction.current * moveBy * factor
    baseX.set(baseX.get() + moveBy)
  })

  const chunk = (
    <span className="flex shrink-0 items-center">
      {items.map((item, i) => (
        <span key={`${item}-${i}`} className="flex items-center">
          <span className="px-8">{item}</span>
          <span aria-hidden="true" className={`text-[10px] ${i % 2 === 0 ? 'text-[#3B82F6]' : 'text-[#F43F5E]'}`}>
            ✦
          </span>
        </span>
      ))}
    </span>
  )

  const rowClass =
    variant === 'solid'
      ? 'bg-solid'
      : 'border-y border-zinc-200 bg-white/90 text-ink dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-100'

  return (
    <div
      ref={rowRef}
      className={`flex overflow-hidden py-2.5 whitespace-nowrap ${rowClass}`}
      onMouseEnter={() => {
        paused.current = true
      }}
      onMouseLeave={() => {
        paused.current = false
      }}
    >
      <motion.div
        className="flex font-mono text-xs font-medium tracking-[0.25em] uppercase sm:text-sm"
        style={{ x }}
      >
        {chunk}
        {chunk}
        {chunk}
        {chunk}
      </motion.div>
    </div>
  )
}

type MarqueeProps = {
  label: string
  secondary?: string[]
}

export function Marquee({ label, secondary }: MarqueeProps) {
  const primaryItems = [label, label, label, label]
  const secondaryItems = secondary ?? ['Build', 'Break', 'Learn', 'Repeat']

  return (
    <div aria-hidden="true" className="relative z-10 flex h-36 items-center overflow-hidden select-none sm:h-40">
      <div className="mx-[-4rem] flex w-[calc(100%+8rem)] -rotate-[2deg] flex-col gap-2">
        <MarqueeRow items={primaryItems} baseVelocity={-2} variant="solid" />
        <MarqueeRow items={secondaryItems} baseVelocity={2} variant="outline" />
      </div>
    </div>
  )
}
