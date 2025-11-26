"use client"

import Image from "next/image"

const educationItems = [
  {
    school: "Stanford University",
    degree: "MSc (Human Computer Interaction)",
    year: "2013-2015",
  },
  {
    school: "MIT Summer School",
    degree: "UX Training Bootcamp",
    year: "2013-2014",
  },
  {
    school: "California State University",
    degree: "BSc in Software Engineering",
    year: "2009-2012",
  },
]

const experienceItems = [
  {
    company: "SpaceFleet",
    role: "Senior Product Designer",
    period: "April 2019 - Current",
    icon: "🚀",
  },
  {
    company: "MusicMash",
    role: "Information Architect",
    period: "April 2016 - May 2017",
    icon: "🎵",
  },
  {
    company: "Kingdom",
    role: "UX Designer",
    period: "April 2016 - May 2017",
    icon: "👑",
  },
]

export default function About() {
  return (
    <section className="py-20 px-4 md:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <span className="text-sm font-semibold tracking-widest text-accent uppercase">Product Designer</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 text-foreground">That&apos;s me!</h2>
        </div>

        {/* Bio and Images Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Bio Text */}
          <div className="flex flex-col justify-center">
            <p className="text-lg text-foreground/80 leading-relaxed">
              Over the past 12 years, I&apos;ve worked with a diverse range of clients, from startups to Fortune 500
              companies. I love crafting interfaces that delight users and help businesses grow.
            </p>
          </div>

          {/* Images Grid */}
          <div className="grid grid-cols-2 gap-4 h-80">
            <div className="rounded-lg overflow-hidden bg-muted">
              <Image
                src="/product-designer-holding-smartphone-mockup.jpg"
                alt="Designer holding smartphone mockup"
                width={200}
                height={320}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-lg overflow-hidden bg-muted">
              <Image
                src="/designer-working-at-desk-with-monitors.jpg"
                alt="Designer working at desk"
                width={200}
                height={320}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="col-span-2 rounded-lg overflow-hidden bg-muted">
              <Image
                src="/team-collaboration-workspace.jpg"
                alt="Team collaboration workspace"
                width={424}
                height={160}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Education and Experience */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Education */}
          <div>
            <h3 className="text-2xl font-bold mb-8 text-foreground flex items-center gap-2">
              <span>🎓</span> Education
            </h3>
            <div className="space-y-6">
              {educationItems.map((item, index) => (
                <div key={index} className="pb-6 border-b border-border last:border-b-0">
                  <h4 className="font-semibold text-foreground mb-1">{item.school}</h4>
                  <p className="text-sm text-foreground/60 mb-2">{item.degree}</p>
                  <p className="text-xs text-foreground/50">{item.year}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Work Experience */}
          <div>
            <h3 className="text-2xl font-bold mb-8 text-foreground flex items-center gap-2">
              <span>💼</span> Work Experience
            </h3>
            <div className="space-y-6">
              {experienceItems.map((item, index) => (
                <div key={index} className="pb-6 border-b border-border last:border-b-0">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-semibold text-foreground">{item.company}</h4>
                      <p className="text-sm text-foreground/60">{item.role}</p>
                    </div>
                    <span className="text-xl">{item.icon}</span>
                  </div>
                  <p className="text-xs text-foreground/50">{item.period}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
