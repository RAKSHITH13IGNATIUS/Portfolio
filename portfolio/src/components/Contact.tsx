import { AnimatePresence, motion } from 'framer-motion'
import { CircleAlert, CircleCheck, LoaderCircle, Mail, MapPin, Phone, Send } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { profile } from '../data/content'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const inputClass =
  'w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3.5 text-[15px] outline-none transition-[border-color,box-shadow] placeholder:text-zinc-400 focus:border-blue-500/70 focus:ring-4 focus:ring-blue-500/15 dark:border-white/10 dark:bg-white/5 dark:focus:border-blue-500/70'

const channels = [
  { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: profile.phone, href: profile.phoneHref },
  { icon: MapPin, label: profile.location },
]

type Payload = { name: string; email: string; message: string }

// EmailJS (https://dashboard.emailjs.com) sends through the connected Gmail account.
// These IDs are public by design: EmailJS expects them in front-end code.
const EMAILJS = {
  serviceId: 'service_daa4xcs',
  templateId: 'template_jey0aif', // Email Templates → your template → Template ID
  publicKey: '552uTWGXhIQpA4QrL', // Account → General → Public Key
}
const emailjsReady = Boolean(EMAILJS.serviceId && EMAILJS.templateId && EMAILJS.publicKey)

// Optional second sender: a Web3Forms access key (https://web3forms.com).
const WEB3FORMS_KEY: string = ''

type Provider = { name: string; send: (p: Payload) => Promise<Response> }

const providers: Provider[] = [
  ...(emailjsReady
    ? [
        {
          name: 'EmailJS',
          send: async (p: Payload) => {
            const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                service_id: EMAILJS.serviceId,
                template_id: EMAILJS.templateId,
                user_id: EMAILJS.publicKey,
                template_params: { ...p, title: `Portfolio enquiry from ${p.name}` },
              }),
            })
            // EmailJS answers with plain text ("OK"), so normalise it to the shape deliver() checks.
            const text = await res.text()
            return new Response(JSON.stringify({ success: res.ok ? 'true' : 'false', message: text }), {
              status: res.status,
            })
          },
        },
      ]
    : []),
  ...(WEB3FORMS_KEY
    ? [
        {
          name: 'Web3Forms',
          send: (p: Payload) =>
            fetch('https://api.web3forms.com/submit', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
              body: JSON.stringify({
                access_key: WEB3FORMS_KEY,
                subject: `Portfolio enquiry from ${p.name}`,
                from_name: 'Portfolio contact form',
                replyto: p.email,
                ...p,
              }),
            }),
        },
      ]
    : []),
  {
    // Backup: FormSubmit relays to the inbox directly (already activated for this address).
    name: 'FormSubmit',
    send: (p: Payload) =>
      fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...p,
          _subject: `Portfolio enquiry from ${p.name}`,
          _replyto: p.email,
          _template: 'table',
        }),
      }),
  },
]

async function deliver(payload: Payload) {
  const errors: string[] = []
  for (const provider of providers) {
    try {
      const res = await provider.send(payload)
      const data = (await res.json().catch(() => null)) as { success?: string | boolean; message?: string } | null
      if (res.ok && String(data?.success) === 'true') return
      errors.push(`${provider.name}: ${data?.message ?? `HTTP ${res.status}`}`)
    } catch (err) {
      errors.push(`${provider.name}: ${err instanceof Error ? err.message : String(err)}`)
    }
  }
  throw new Error(errors.join(' | '))
}

type Status = 'idle' | 'sending' | 'sent' | 'error'

const toasts = {
  sent: { title: 'Message sent!', body: 'Thanks for reaching out. I’ll get back to you soon.' },
  error: {
    title: 'Message not sent',
    body: `Something went wrong. Please try again in a moment, or write to ${profile.email}.`,
  },
}

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '', website: '' })
  const [status, setStatus] = useState<Status>('idle')

  useEffect(() => {
    if (status !== 'sent' && status !== 'error') return
    const timer = window.setTimeout(() => setStatus('idle'), 6000)
    return () => window.clearTimeout(timer)
  }, [status])

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (status === 'sending') return
    // Honeypot: bots fill the hidden "website" field, people don't.
    if (form.website) return
    setStatus('sending')
    try {
      await deliver({ name: form.name, email: form.email, message: form.message })
      setStatus('sent')
      setForm({ name: '', email: '', message: '', website: '' })
    } catch (err) {
      // Keep what the visitor typed so they can simply press Send again.
      console.warn('Contact form failed:', err)
      setStatus('error')
    }
  }

  const sending = status === 'sending'
  const toast = status === 'sent' || status === 'error' ? toasts[status] : null

  return (
    <section id="contact" className="relative z-10 mx-auto max-w-6xl px-6 py-28">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <SectionHeading
            index="06"
            eyebrow="Contact"
            title={
              <>
                Let’s build something <span className="text-accent">reliable</span>
              </>
            }
            description="I take pleasure in meeting new people, discussing forgotten or unfinished projects, and exploring how AI, test automation, and RAG are shaping the future."
          />
          <Reveal delay={0.1}>
            <ul className="mt-10 space-y-3">
              {channels.map(({ icon: Icon, label, href }) => {
                const inner = (
                  <>
                    <span className="flex size-10 items-center justify-center rounded-xl border border-zinc-200 bg-white text-blue-600 dark:border-white/10 dark:bg-white/5 dark:text-blue-400">
                      <Icon size={17} />
                    </span>
                    <span className="font-mono text-sm">{label}</span>
                  </>
                )
                return (
                  <li key={label}>
                    {href ? (
                      <a href={href} className="flex items-center gap-4 hover:text-zinc-950 dark:hover:text-white">
                        {inner}
                      </a>
                    ) : (
                      <span className="flex items-center gap-4">{inner}</span>
                    )}
                  </li>
                )
              })}
            </ul>
            <div className="mt-8 flex gap-3">
              {[
                { label: 'GitHub', href: profile.github, Icon: GithubIcon },
                { label: 'LinkedIn', href: profile.linkedin, Icon: LinkedinIcon },
              ].map(({ label, href, Icon }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  whileHover={{ y: -4, rotate: -6 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 14 }}
                  className="btn-secondary flex size-11 items-center justify-center rounded-full"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <form onSubmit={handleSubmit} className="card-surface space-y-4 p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block font-mono text-xs tracking-wider text-zinc-500 uppercase">Name</span>
                <input
                  required
                  name="name"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className={inputClass}
                />
              </label>
              <label className="block">
                <span className="mb-2 block font-mono text-xs tracking-wider text-zinc-500 uppercase">Email</span>
                <input
                  required
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@company.com"
                  className={inputClass}
                />
              </label>
            </div>
            <label className="block">
              <span className="mb-2 block font-mono text-xs tracking-wider text-zinc-500 uppercase">Message</span>
              <textarea
                required
                name="message"
                rows={6}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your project, role or idea…"
                className={`${inputClass} resize-none`}
              />
            </label>
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
              className="hidden"
            />
            <motion.button
              type="submit"
              disabled={sending}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
              className="btn-primary inline-flex w-full cursor-pointer items-center disabled:cursor-wait disabled:opacity-80 justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold sm:w-auto"
            >
              {sending ? (
                <>
                  Sending… <LoaderCircle size={15} className="animate-spin" />
                </>
              ) : (
                <>
                  Send Message <Send size={15} />
                </>
              )}
            </motion.button>
          </form>
        </Reveal>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: -24, x: '-50%', scale: 0.95 }}
            animate={{ opacity: 1, y: 0, x: '-50%', scale: 1 }}
            exit={{ opacity: 0, y: -16, x: '-50%', scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 380, damping: 26 }}
            className="fixed top-6 left-1/2 z-[70] flex items-center gap-3 rounded-2xl border border-blue-200 bg-white px-5 py-3.5 shadow-xl dark:border-blue-500/20 dark:bg-zinc-900"
          >
            {status === 'sent' ? (
              <CircleCheck size={20} className="shrink-0 text-blue-500" />
            ) : (
              <CircleAlert size={20} className="shrink-0 text-rose-500" />
            )}
            <div>
              <p className="text-sm font-semibold">{toast.title}</p>
              <p className="max-w-xs text-xs text-zinc-500 dark:text-zinc-400">{toast.body}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
