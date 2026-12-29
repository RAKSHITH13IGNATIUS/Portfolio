import { ArrowUpRight, Trophy } from 'lucide-react'
import { linkedinPosts, spotlight, type LinkedInPost } from '../data/content'
import { LinkedinIcon } from './BrandIcons'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

// collapsed=1 keeps long captions folded behind LinkedIn's "…more" so the image stays in view
const embedUrl = (urn: string) => `https://www.linkedin.com/embed/feed/update/${urn}?collapsed=1`

function PostEmbed({ post, className }: { post: LinkedInPost; className: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-white/10">
      <iframe
        src={embedUrl(post.urn)}
        title={`LinkedIn post: ${post.title}`}
        loading="lazy"
        allowFullScreen
        className={`block w-full ${className}`}
      />
    </div>
  )
}

function ViewOnLinkedIn({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-zinc-950 underline-offset-4 hover:underline dark:text-white"
    >
      <LinkedinIcon size={15} />
      View on LinkedIn
      <ArrowUpRight
        size={14}
        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </a>
  )
}

export function Spotlight() {
  return (
    <section id="spotlight" className="relative z-10 mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        index="04"
        eyebrow="Spotlight"
        title={
          <>
            Moments I’m <span className="text-accent">proud of</span>
          </>
        }
        description="Recognition from the rooms where it counted, straight from my LinkedIn."
      />

      <Reveal className="mt-14">
        <div className="bg-brand rounded-[1.6rem] p-[1.5px] shadow-[0_30px_80px_-30px_rgb(225_29_72/0.45)]">
          <div className="grid gap-8 rounded-[calc(1.6rem-1.5px)] bg-white p-7 sm:p-10 md:grid-cols-5 dark:bg-surface-dark">
            <div className="flex flex-col md:col-span-2">
              <span className="bg-brand inline-flex w-fit self-start items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-white uppercase">
                <Trophy size={13} /> {spotlight.badge}
              </span>
              <h3 className="mt-6 font-display text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl">
                {spotlight.title}
              </h3>
              <p className="mt-5 leading-relaxed text-zinc-600 dark:text-zinc-400">{spotlight.description}</p>
              <div className="mt-8 md:mt-auto md:pt-8">
                <ViewOnLinkedIn href={spotlight.post.href} />
              </div>
            </div>
            <div className="md:col-span-3">
              <PostEmbed post={spotlight.post} className="h-[470px] sm:h-[560px]" />
            </div>
          </div>
        </div>
      </Reveal>

      {linkedinPosts.length > 0 && (
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {linkedinPosts.map((post, i) => (
            <Reveal key={post.urn} delay={i * 0.08}>
              <div className="card-surface brand-hover flex h-full flex-col p-6">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-lg font-semibold">{post.title}</h3>
                  <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">{post.detail}</span>
                </div>
                <div className="mt-5 flex-1">
                  <PostEmbed post={post} className="h-[440px] sm:h-[480px]" />
                </div>
                <div className="mt-5">
                  <ViewOnLinkedIn href={post.href} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  )
}
