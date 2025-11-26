export default function TrustedBy() {
  const logos = [
    { name: "Logo Design", color: "bg-foreground" },
    { name: "LogoSquare", color: "bg-muted" },
    { name: "Logo Firma", color: "bg-foreground" },
    { name: "Logo Name", color: "bg-muted" },
  ]

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-y border-border">
      <div className="max-w-7xl mx-auto">
        <p className="text-center text-sm font-semibold text-muted-foreground mb-8">Trusted by</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
          {logos.map((logo) => (
            <div key={logo.name} className="flex justify-center">
              <div
                className={`${logo.color} h-8 w-32 rounded opacity-20 flex items-center justify-center text-xs font-semibold text-center px-2`}
              >
                {logo.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
