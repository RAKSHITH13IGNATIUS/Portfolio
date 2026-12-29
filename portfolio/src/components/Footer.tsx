export function Footer() {
  return (
    <footer className="relative z-10 page pt-10 pb-32">
      <div className="flex flex-col items-center justify-between gap-3 border-t border-zinc-200 pt-8 font-mono text-xs tracking-[0.15em] text-zinc-500 uppercase sm:flex-row dark:border-white/10 dark:text-zinc-400">
        <p>
          Build, Break, Learn <span className="bg-gradient-to-r from-blue-500 to-rose-500 bg-clip-text font-bold text-transparent">and Repeat</span>
        </p>
        <p>Designed by Rakshith Ignatius · © {new Date().getFullYear()}</p>
      </div>
    </footer>
  )
}
