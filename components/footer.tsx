import Link from "next/link"
import { Mail, Linkedin, Twitter, Github } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-foreground text-primary-foreground py-16 mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <div className="col-span-1">
            <h3 className="text-xl font-bold mb-4">Portfolio Creator</h3>
            <p className="text-accent mb-6">Crafting delightful experiences.</p>
            <div className="flex gap-4">
              <Link href="#" className="hover:text-accent transition-colors">
                <Linkedin size={20} />
              </Link>
              <Link href="#" className="hover:text-accent transition-colors">
                <Twitter size={20} />
              </Link>
              <Link href="#" className="hover:text-accent transition-colors">
                <Github size={20} />
              </Link>
              <Link href="#" className="hover:text-accent transition-colors">
                <Mail size={20} />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <nav className="space-y-2">
              <Link href="#" className="block hover:text-accent transition-colors text-sm">
                About
              </Link>
              <Link href="#" className="block hover:text-accent transition-colors text-sm">
                Services
              </Link>
              <Link href="#" className="block hover:text-accent transition-colors text-sm">
                Projects
              </Link>
              <Link href="#" className="block hover:text-accent transition-colors text-sm">
                Blog
              </Link>
            </nav>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <nav className="space-y-2">
              <Link href="#" className="block hover:text-accent transition-colors text-sm">
                Design Strategy
              </Link>
              <Link href="#" className="block hover:text-accent transition-colors text-sm">
                Product Design
              </Link>
              <Link href="#" className="block hover:text-accent transition-colors text-sm">
                Web Design
              </Link>
              <Link href="#" className="block hover:text-accent transition-colors text-sm">
                Mobile App Design
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Get in Touch</h4>
            <div className="space-y-2">
              <p className="text-sm">Interested in working together? Let's talk about your project.</p>
              <Link
                href="mailto:hello@example.com"
                className="inline-block text-accent hover:underline text-sm font-medium"
              >
                Send me an email
              </Link>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-muted-foreground/20 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>&copy; {currentYear} Portfolio Creator. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="#" className="hover:text-accent transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-accent transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
