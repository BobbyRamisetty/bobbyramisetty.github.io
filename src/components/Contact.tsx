import { useState } from 'react'
import { profile } from '../content'
import { primaryButton, Reveal, secondaryButton, Section } from './ui'

const field = 'mt-1.5 w-full rounded-md border border-muted bg-ground px-3.5 py-2.5 text-base'

export default function Contact() {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState('')

  const links = [
    { label: 'Email', text: profile.email, href: `mailto:${profile.email}` },
    { label: 'LinkedIn', text: 'ramisetty-bobby', href: profile.linkedin },
    { label: 'GitHub', text: 'BobbyRamisetty', href: profile.github },
    ...(profile.phone ? [{ label: 'Phone', text: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` }] : []),
  ]

  async function copy() {
    if (!message.trim()) return setStatus('Write a message first, then copy it.')
    try {
      await navigator.clipboard.writeText(`To: ${profile.email}\n\n${message}\n\n${name}`)
      setStatus('Message copied. Paste it into an email to me.')
    } catch {
      setStatus('Your browser blocked copying. Select the message text and copy it by hand.')
    }
  }

  return (
    <div className="bg-accent text-on-accent">
      <Section id="contact" title="Contact">
        <Reveal className="grid gap-12 md:grid-cols-2 md:gap-16">
          <dl className="space-y-6">
            {links.map((link) => (
              <div key={link.label}>
                <dt className="font-mono text-sm">{link.label}</dt>
                <dd>
                  <a
                    href={link.href}
                    className="inline-block py-1.5 text-2xl font-bold tracking-tight break-all underline decoration-2 underline-offset-4 hover:decoration-4 sm:text-3xl"
                  >
                    {link.text}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
          <form
            className="rounded-2xl bg-raised p-6 text-ink sm:p-10"
            onSubmit={(event) => {
              event.preventDefault()
              const subject = encodeURIComponent(`Portfolio message from ${name}`)
              const body = encodeURIComponent(`${message}\n\n${name}`)
              window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
              setStatus('Opening your mail app. If nothing happens, copy the message instead.')
            }}
          >
            <label className="block font-semibold">
              Your name
              <input required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={field} />
            </label>
            <label className="mt-5 block font-semibold">
              Message
              <textarea required rows={5} value={message} onChange={(e) => setMessage(e.target.value)} className={field} />
            </label>
            <div className="mt-5 flex flex-wrap gap-3">
              <button className={primaryButton}>Open in mail app</button>
              <button type="button" onClick={copy} className={secondaryButton}>Copy message</button>
            </div>
            <p role="status" className="mt-4 min-h-6 text-muted">{status}</p>
          </form>
        </Reveal>
      </Section>
    </div>
  )
}
