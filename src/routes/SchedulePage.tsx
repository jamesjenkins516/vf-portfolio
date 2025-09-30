type Gig = {
title: string
org?: string
dates: string
city?: string
cta?: { label: string; href: string }
image?: string
}


const gigs: Gig[] = [
{ title: 'Semele (Cover)', org: 'The Atlanta Opera', dates: 'June 7–15, 2025', city: 'Atlanta, GA', cta: { label: 'Learn More', href: '#' }, image: '/placeholder-show.jpg' },
{ title: 'Once Upon a Mattress', org: 'Central City Opera', dates: 'Jul–Aug 2025', city: 'Central City, CO', cta: { label: 'Tickets', href: '#' }, image: '/placeholder-show.jpg' },
]


export default function SchedulePage() {
return (
<section className="container-narrow py-14 md:py-20">
<h1 className="h1 mb-10">Up Next</h1>
<div className="grid gap-10">
{gigs.map((g, i) => (
<article key={i} className="grid md:grid-cols-[220px,1fr] gap-6">
<img src={g.image} alt="Production" className="w-full h-[160px] md:h-[180px] object-cover" />
<div>
<h2 className="h2 mb-2">{g.title}</h2>
<p className="uppercase tracking-wider text-sm text-neutral-600 mb-1">{g.org}</p>
<p className="text-sm text-neutral-700 mb-1">{g.dates}{g.city ? ` | ${g.city}` : ''}</p>
{g.cta && (
<a href={g.cta.href} className="inline-block mt-3 underline underline-offset-4">{g.cta.label} →</a>
)}
</div>
</article>
))}
</div>


<hr className="my-12" />
<h2 className="h2 mb-6">Past Seasons</h2>
<ul className="list-disc ml-6 space-y-1 text-[15px]">
<li>2024/25 — Highlights and roles…</li>
<li>2023/24 — Highlights and roles…</li>
</ul>
</section>
)
}