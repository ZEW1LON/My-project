import Link from "next/link"

export default function FinalCTA() {
  return (
    <section className="py-20 px-6 bg-black">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to make something kickass?</h2>
        <p className="text-2xl md:text-3xl font-semibold">
          <span className="text-white">Let's </span>
          <span className="text-blue-500">get on a call.</span>
        </p>

        <Link
          href="#contact"
          className="inline-block mt-8 px-8 py-3 bg-accent text-white rounded font-semibold hover:opacity-90 transition"
        >
          Schedule a Call
        </Link>
      </div>
    </section>
  )
}
