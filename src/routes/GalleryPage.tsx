const images = Array.from({ length: 12 }, (_, i) => ({
src: `/gallery/img-${i + 1}.jpg`,
alt: `Gallery ${i + 1}`,
}))


export default function GalleryPage() {
return (
<section className="container-narrow py-14 md:py-20">
<h1 className="h1 mb-10">Gallery</h1>
<div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
{images.map((img) => (
<img key={img.src} src={img.src} alt={img.alt} className="w-full aspect-[3/4] object-cover image-fade" />
))}
</div>
</section>
)
}