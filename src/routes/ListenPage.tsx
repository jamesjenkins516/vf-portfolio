export default function ListenPage() {
return (
<section className="container-narrow py-14 md:py-20">
<h1 className="h1 mb-10">Listen</h1>
<div className="space-y-8">
<div>
<p className="uppercase text-xs tracking-widest mb-2">Featured Track</p>
<div className="aspect-video w-full bg-neutral-100 flex items-center justify-center">
{/* Replace with Youtube or audio player embed */}
<iframe
className="w-full h-full"
src="https://www.youtube.com/embed/dQw4w9WgXcQ"
title="Video"
allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
allowFullScreen
/>
</div>
</div>
<div>
<audio controls className="w-full">
<source src="/audio/sample.mp3" type="audio/mpeg" />
</audio>
</div>
</div>
</section>
)
}