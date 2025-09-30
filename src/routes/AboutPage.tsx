export default function AboutPage() {
  return (
    <section className="container-narrow py-16 md:py-24">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <img
          src="/placeholder-portrait.jpg"
          alt="Portrait"
          className="w-full aspect-[3/4] object-cover shadow-sm"
        />
        <div className="max-w-prose md:ml-8">
          <h1 className="h1 mb-8">About</h1>
          <p className="lead mb-8">
            Short biographical highlight. Replace this with your own text. Keep it punchy with
            2–3 sentences that define your voice and achievements.
          </p>
          <hr className="border-neutral-200 mb-8" />
          <div className="space-y-5 text-[15px] leading-8">
            <p>
              Longer bio section with formatted paragraphs. Consider adding
              <span className="quote-accent"> select italicized phrases</span>
              {' '}for emphasis.
            </p>
            <p>
              Include season highlights, roles, and debuts. Keep paragraphs concise and scannable.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
