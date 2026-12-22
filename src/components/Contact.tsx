import { useState } from 'react'
import { profile } from '../content'
import ConnectionGraph from './ConnectionGraph'
import { primaryButton, Reveal, secondaryButton, Section } from './ui'

const topics = ['Job opportunity', 'Project', 'Just saying hello']
const field = 'mt-2 w-full rounded-lg border border-muted bg-ground px-4 py-3 text-base font-normal'

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}

export default function Contact() {
  const [name, setName] = useState('')
  const [topic, setTopic] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState('')
  const [emailStatus, setEmailStatus] = useState('')

  const steps = [
    { label: 'Name', done: name.trim() !== '' },
    { label: 'Topic', done: topic !== '' },
    { label: 'Message', done: message.trim() !== '' },
  ]
  const left = steps.filter((step) => !step.done).map((step) => step.label.toLowerCase())

  const links = [
    { label: 'LinkedIn', text: 'ramisetty-bobby', href: profile.linkedin },
    { label: 'GitHub', text: 'BobbyRamisetty', href: profile.github },
    ...(profile.phone ? [{ label: 'Phone', text: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` }] : []),
  ]

  async function copyMessage() {
    if (!message.trim()) return setStatus('Write a message first, then copy it.')
    const copied = await copyText(`To: ${profile.email}\n\n${message}\n\n${name}`)
    setStatus(
      copied
        ? 'Message copied. Paste it into an email to me.'
        : 'Your browser blocked copying. Select the message text and copy it by hand.',
    )
  }

  return (
    <div className="overflow-hidden bg-accent text-on-accent">
      <Section id="contact" title="Let's connect">
        <Reveal>
          <a
            href={`mailto:${profile.email}`}
            className="block text-[clamp(1.45rem,7vw,6rem)] leading-tight font-extrabold tracking-[-0.045em] whitespace-nowrap underline decoration-2 underline-offset-[0.14em] hover:decoration-[6px]"
          >
            {profile.email}
          </a>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <button
              onClick={async () =>
                setEmailStatus((await copyText(profile.email)) ? 'Email address copied.' : 'Copying was blocked. Select the address instead.')
              }
              className="min-h-11 cursor-pointer rounded-md border-2 border-on-accent px-5 font-semibold hover:bg-on-accent hover:text-accent"
            >
              Copy email address
            </button>
            <p role="status">{emailStatus}</p>
          </div>
        </Reveal>

        <Reveal className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-2 lg:gap-16">
          <div>
            <ConnectionGraph visitor={name} steps={steps} />
            <p className="mt-4 text-xl font-semibold">
              {left.length ? `Still to add: ${left.join(', ')}.` : 'Connected. Your message is ready to send.'}
            </p>
          </div>

          <form
            className="rounded-2xl bg-raised p-6 text-ink sm:p-10 lg:col-start-2 lg:row-span-2 lg:row-start-1"
            onSubmit={(event) => {
              event.preventDefault()
              const subject = encodeURIComponent(`${topic}: message from ${name}`)
              const body = encodeURIComponent(`${message}\n\n${name}`)
              window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
              setStatus('Opening your mail app. If nothing happens, copy the message instead.')
            }}
          >
            <label className="block font-semibold">
              Your name
              <input required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={field} />
            </label>
            <fieldset className="mt-7">
              <legend className="font-semibold">What is it about?</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {topics.map((item) => (
                  <label
                    key={item}
                    className="relative flex min-h-11 cursor-pointer items-center rounded-md border border-muted bg-ground px-4 outline-offset-3 outline-accent hover:border-accent has-checked:border-accent has-checked:bg-accent has-checked:text-on-accent has-focus-visible:outline-2"
                  >
                    <input
                      required
                      type="radio"
                      name="topic"
                      checked={topic === item}
                      onChange={() => setTopic(item)}
                      className="absolute inset-0 cursor-pointer opacity-0"
                    />
                    {item}
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="mt-7 block font-semibold">
              Message
              <textarea required rows={7} value={message} onChange={(e) => setMessage(e.target.value)} className={field} />
            </label>
            <div className="mt-6 flex flex-wrap gap-3">
              <button className={primaryButton}>Open in mail app</button>
              <button type="button" onClick={copyMessage} className={secondaryButton}>Copy message</button>
            </div>
            <p role="status" className="mt-4 min-h-12 text-muted">{status}</p>
          </form>

          <ul className="self-end divide-y-2 divide-on-accent border-y-2 border-on-accent">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="group flex flex-wrap items-baseline justify-between gap-x-6 py-4 transition-[padding] hover:px-4 focus-visible:px-4"
                >
                  <span className="text-3xl font-extrabold tracking-[-0.03em]">{link.label}</span>
                  <span className="font-mono text-sm group-hover:underline">{link.text}</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>
    </div>
  )
}
