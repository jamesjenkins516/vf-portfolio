import { Outlet, NavLink } from 'react-router-dom'


export default function RootLayout() {
return (
<div className="min-h-dvh flex flex-col">
<header className="border-b">
<div className="container-narrow flex items-center justify-between py-5">
<NavLink to="/" className="group">
<div className="font-display tracking-widest text-lg">YOUR NAME</div>
<div className="uppercase text-xs tracking-[0.3em] text-neutral-500">Soprano</div>
</NavLink>
<nav className="flex gap-6 text-sm uppercase tracking-wider text-neutral-700">
{[
['About', '/about'],
['Schedule', '/schedule'],
['Gallery', '/gallery'],
['Listen', '/listen'],
['Contact', '/contact'],
].map(([label, href]) => (
<NavLink
key={href}
to={href}
className={({ isActive }) =>
`py-1 hover:opacity-70 ${isActive ? 'underline underline-offset-4' : ''}`
}
>
{label}
</NavLink>
))}
</nav>
</div>
</header>


<main className="flex-1">
<Outlet />
</main>


<footer className="border-t text-xs">
<div className="container-narrow py-8 flex items-center justify-between">
<p>© {new Date().getFullYear()} Your Name. All rights reserved.</p>
<div className="flex gap-4">
<a href="#" aria-label="Instagram" className="hover:opacity-70">Instagram</a>
<a href="#" aria-label="YouTube" className="hover:opacity-70">YouTube</a>
<a href="#" aria-label="Facebook" className="hover:opacity-70">Facebook</a>
</div>
</div>
</footer>
</div>
)
}