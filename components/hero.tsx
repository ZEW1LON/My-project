export default function Hero() {
  return (
    <section className="relative py-20 sm:py-32 lg:py-40 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-background/50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-pretty leading-tight">
                <span className="text-accent">I design</span> <span>products</span>
                <br />
                <span>that delight and</span>
                <br />
                <span>inspire people.</span>
              </h1>
            </div>

            <p className="text-base sm:text-lg text-foreground/70 max-w-md leading-relaxed">
              Hi! I'm Jake, a product designer based in Berlin. I create user-friendly interfaces for fast-growing
              startups.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <button className="px-6 py-3 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors font-semibold">
                Book a call
              </button>
              <button className="px-6 py-3 border border-foreground text-foreground hover:bg-foreground/5 rounded-md transition-colors font-semibold flex items-center justify-center gap-2">
                Download CV
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative h-96 lg:h-full lg:min-h-96">
            <div className="relative w-full h-full bg-gradient-to-br from-muted to-muted/50 rounded-2xl overflow-hidden flex items-center justify-center">
              <img
                src="/professional-product-designer-smiling-portrait.jpg"
                alt="Jake - Product Designer"
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
