import Link from "next/link"

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="font-bold text-lg text-foreground hover:text-accent transition-colors">
          Portfolio Creator
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <Link href="#about" className="text-sm text-foreground/70 hover:text-accent transition-colors">
            About
          </Link>
          <Link href="#services" className="text-sm text-foreground/70 hover:text-accent transition-colors">
            Services
          </Link>
          <Link href="#projects" className="text-sm text-foreground/70 hover:text-accent transition-colors">
            Projects
          </Link>
          <Link href="#blog" className="text-sm text-foreground/70 hover:text-accent transition-colors">
            Blog
          </Link>
          <button className="px-4 py-2 bg-accent text-accent-foreground rounded-md hover:bg-accent/90 transition-colors font-medium">
            Book a call
          </button>
        </div>
        <button className="md:hidden">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </nav>
    </header>
  )
}
