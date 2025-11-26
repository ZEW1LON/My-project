"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const projects = [
  {
    id: 1,
    title: "Soulful Rebranding",
    category: "BRANDING",
    image: "/abstract-colorful-gradient-design.jpg",
    link: "#",
  },
  {
    id: 2,
    title: "Datadash Product design",
    category: "PRODUCT DESIGN",
    image: "/minimalist-curved-lines-design.jpg",
    link: "#",
  },
  {
    id: 3,
    title: "Maize Website Design",
    category: "WEB DESIGN",
    image: "/turquoise-abstract-liquid-art.jpg",
    link: "#",
  },
]

export default function Projects() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1))
  }

  const visibleProjects = [
    projects[currentIndex],
    projects[(currentIndex + 1) % projects.length],
    projects[(currentIndex + 2) % projects.length],
  ]

  return (
    <section className="py-20 px-6 md:px-12 lg:px-20 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-start justify-between mb-12">
          <div>
            <p className="text-sm font-semibold text-gray-500 tracking-widest mb-4">PROJECTS</p>
            <h2 className="text-4xl md:text-5xl font-bold max-w-lg">
              <span className="text-orange-500">I bring results.</span>
              <br />
              My clients are proof.
            </h2>
          </div>
          <Button
            variant="outline"
            className="hidden md:flex whitespace-nowrap border-black text-black hover:bg-black hover:text-white transition-colors bg-transparent"
          >
            View all projects
          </Button>
        </div>

        {/* Projects Carousel */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {visibleProjects.map((project) => (
            <div key={project.id} className="group cursor-pointer border-l-4 border-pink-500 pl-0">
              {/* Image Container */}
              <div className="mb-4 overflow-hidden rounded-lg h-48 md:h-64 bg-gray-100">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Content */}
              <div className="px-4">
                <p className="text-xs font-bold text-gray-500 tracking-widest mb-2">{project.category}</p>
                <h3 className="text-xl font-bold mb-3 group-hover:text-orange-500 transition-colors">
                  {project.title}
                </h3>
                <a
                  href={project.link}
                  className="text-sm font-semibold text-gray-800 hover:text-orange-500 transition-colors flex items-center gap-2"
                >
                  View Project →
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Carousel Navigation */}
        <div className="flex justify-end gap-3">
          <button
            onClick={handlePrevious}
            className="p-3 border border-black rounded-lg hover:bg-black hover:text-white transition-colors"
            aria-label="Previous projects"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={handleNext}
            className="p-3 border border-black rounded-lg hover:bg-black hover:text-white transition-colors"
            aria-label="Next projects"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  )
}
