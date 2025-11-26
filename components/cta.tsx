export default function CTA() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-muted/50 border-t border-border">
      <div className="max-w-3xl mx-auto text-center space-y-6">
        <h2 className="text-3xl sm:text-4xl font-bold">Let's work together</h2>
        <p className="text-lg text-foreground/70 leading-relaxed">
          Have a project in mind? Let's talk about how I can help you create something amazing that your users will
          love.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
          <button className="px-8 py-3 bg-accent text-accent-foreground rounded-md hover:bg-accent/90 transition-colors font-semibold">
            Get in touch
          </button>
          <button className="px-8 py-3 border border-foreground text-foreground hover:bg-foreground/5 rounded-md transition-colors font-semibold">
            View my work
          </button>
        </div>
      </div>
    </section>
  )
}
