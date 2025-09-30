import { useState } from 'react'


export default function ContactPage() {
const [status, setStatus] = useState<'idle'|'sending'|'sent'|'error'>('idle')


async function submit(e: React.FormEvent<HTMLFormElement>) {
e.preventDefault()
setStatus('sending')
const form = e.currentTarget
const data = Object.fromEntries(new FormData(form) as any)


try {
// TODO: hook this to EmailJS, Formspree, or your backend
await new Promise((r) => setTimeout(r, 700))
console.log('Contact form:', data)
setStatus('sent')
form.reset()
} catch (err) {
setStatus('error')
}
}


return (
<section className="container-narrow py-14 md:py-20">
<h1 className="h1 mb-10">Contact</h1>
<form onSubmit={submit} className="max-w-2xl space-y-5">
<div>
<label className="block text-sm mb-1">Name</label>
<input name="name" required className="w-full border px-3 py-2" />
</div>
<div>
<label className="block text-sm mb-1">Email</label>
<input name="email" type="email" required className="w-full border px-3 py-2" />
</div>
<div>
<label className="block text-sm mb-1">Message</label>
<textarea name="message" required rows={6} className="w-full border px-3 py-2" />
</div>
<button type="submit" className="uppercase tracking-wider border px-5 py-2 hover:bg-neutral-50">
{status === 'sending' ? 'Sending…' : status === 'sent' ? 'Sent!' : 'Send'}
</button>
{status === 'error' && <p className="text-red-600">Something went wrong. Try again.</p>}
</form>
</section>
)
}