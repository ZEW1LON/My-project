"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface Testimonial {
  id: number
  text: string
  author: string
  title: string
  company: string
  image: string
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    text: "Jade helped us build a software so intuitive that it didn't need a walkthrough. He solved complex problems with brilliant design.",
    author: "John Franklin",
    title: "Founder",
    company: "Double Bunch",
    image: "/testimonial-john.jpg",
  },
  {
    id: 2,
    text: "Working with this designer was transformative. The attention to detail and understanding of user needs was exceptional.",
    author: "Sarah Chen",
    title: "CEO",
    company: "Tech Innovations",
    image: "/professional-headshot.png",
  },
  {
    id: 3,
    text: "Incredible design work that went beyond our expectations. The product became a market leader thanks to the UX improvements.",
    author: "Michael Rodriguez",
    title: "Product Lead",
    company: "StartupXYZ",
    image: "/professional-headshot.png",
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)

  const next = () => setCurrent((current + 1) % testimonials.length)
  const prev = () => setCurrent((current - 1 + testimonials.length) % testimonials.length)

  const testimonial = testimonials[current]

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <p className="text-sm font-semibold text-accent tracking-widest mb-4">TESTIMONIALS</p>
        <h2 className="text-4xl md:text-5xl font-bold mb-16">Word on the street</h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="flex justify-center">
            <div className="w-64 h-64 rounded-lg overflow-hidden">
              <img
                src={testimonial.image || "/placeholder.svg"}
                alt={testimonial.author}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Testimonial Content */}
          <div className="space-y-8">
            {/* Quote Mark */}
            <div className="text-6xl text-accent">"</div>

            {/* Text */}
            <p className="text-xl text-foreground leading-relaxed">{testimonial.text}</p>

            {/* Author */}
            <div>
              <p className="font-semibold text-foreground">{testimonial.author}</p>
              <p className="text-muted-foreground text-sm">
                {testimonial.title}, {testimonial.company}
              </p>
            </div>

            {/* Navigation */}
            <div className="flex gap-4 pt-4">
              <button
                onClick={prev}
                className="bg-foreground text-background p-3 rounded hover:opacity-80 transition"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={next}
                className="bg-foreground text-background p-3 rounded hover:opacity-80 transition"
                aria-label="Next testimonial"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
