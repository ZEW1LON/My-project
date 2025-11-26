export default function Services() {
  const services = [
    {
      title: "What I can do for you",
      description: "Every project brings unique challenges and opportunities. Here are all the services I provide:",
      skills: ["Design Strategy", "Web and Mobile App Design", "Front-end Development"],
      icon: "🎨",
    },
    {
      title: "Applications I'm fluent in",
      description: "Every designer needs the right tools to do exceptional work. Here's what I use:",
      skills: ["Sketch", "Webflow", "Figma"],
      icon: "⚙️",
    },
    {
      title: "What you can expect",
      description: "I work with you every step of the way to ensure we deliver the best possible results:",
      skills: ["Clean and functional", "Device and user-friendly", "Efficient and maintainable"],
      icon: "✨",
    },
  ]

  return (
    <section id="services" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-3">
          <p className="text-sm font-semibold text-accent uppercase tracking-wider">Services</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-pretty">
            Design that solves problems,
            <br />
            one product at a time.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="p-8 border border-border rounded-xl hover:border-accent/50 transition-colors group"
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold mb-3 text-foreground">{service.title}</h3>
              <p className="text-foreground/60 text-sm mb-6 leading-relaxed">{service.description}</p>
              <ul className="space-y-2">
                {service.skills.map((skill, idx) => (
                  <li key={idx} className="text-sm text-foreground/70 flex items-start gap-3">
                    <span className="text-accent font-bold mt-1">•</span>
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
