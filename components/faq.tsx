"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

interface FAQItem {
  id: number
  question: string
  answer: string
}

const faqs: FAQItem[] = [
  {
    id: 1,
    question: "What type of projects do you take on?",
    answer:
      "I work on a wide range of design projects including web design, mobile app design, product design, branding, and UI/UX design for startups and established companies.",
  },
  {
    id: 2,
    question: "How do you charge for projects?",
    answer:
      "I offer flexible pricing models including hourly rates, project-based pricing, and retainer agreements depending on your project needs and timeline.",
  },
  {
    id: 3,
    question: "What is your hourly rate?",
    answer:
      "My hourly rate varies depending on the project complexity and scope. I offer competitive rates and happy to discuss custom packages for larger projects.",
  },
  {
    id: 4,
    question: "What does your design process look like?",
    answer:
      "My process includes discovery and research, wireframing, prototyping, user testing, iterative design improvements, and final delivery with documentation.",
  },
  {
    id: 5,
    question: "What time-zone do you work in?",
    answer:
      "I work across multiple time zones and can accommodate clients worldwide. I provide regular updates and maintain flexible communication channels.",
  },
  {
    id: 6,
    question: "What metrics do you use to measure success?",
    answer:
      "I measure success through user engagement metrics, conversion rates, user satisfaction scores, and alignment with your business objectives.",
  },
  {
    id: 7,
    question: "What is the typical timeline for a project?",
    answer:
      "Project timelines vary from 2-4 weeks for smaller projects to 8-12 weeks for complex designs. I provide detailed timelines during the initial consultation.",
  },
  {
    id: 8,
    question: "What if I need help after the project is complete?",
    answer:
      "I offer post-launch support and maintenance packages. You can reach out for adjustments, updates, or ongoing optimization of your design.",
  },
]

export default function FAQ() {
  const [openId, setOpenId] = useState<number | null>(null)

  const toggleFAQ = (id: number) => {
    setOpenId(openId === id ? null : id)
  }

  return (
    <section className="py-20 px-6 bg-black">
      <div className="max-w-4xl mx-auto">
        <p className="text-sm font-semibold text-accent tracking-widest mb-4 text-center">FAQ</p>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-16 text-center">Frequently asked questions</h2>

        {/* FAQ Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {faqs.map((faq) => (
            <div
              key={faq.id}
              className="border border-gray-800 rounded-lg p-6 cursor-pointer hover:bg-gray-900 transition"
              onClick={() => toggleFAQ(faq.id)}
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-white font-semibold text-lg leading-relaxed">{faq.question}</h3>
                <ChevronDown
                  size={20}
                  className={`text-accent flex-shrink-0 transition-transform ${openId === faq.id ? "rotate-180" : ""}`}
                />
              </div>

              {/* Expanded Answer */}
              {openId === faq.id && <p className="text-gray-400 mt-4 leading-relaxed">{faq.answer}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
