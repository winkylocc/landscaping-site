import Link from "next/link";

export default function Nav(){
  return (
    <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="font-bold text-brand text-lg">GreenLeaf Landscaping</Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link href="/services" className="hover:text-brand">Services</Link>
          <Link href="/service-areas" className="hover:text-brand">Service Areas</Link>
          <Link href="/gallery" className="hover:text-brand">Gallery</Link>
          <Link href="/testimonials" className="hover:text-brand">Testimonials</Link>
          <Link href="/contact" className="hover:text-brand">Contact</Link>
        </nav>
        <Link href="/contact" className="md:hidden text-brand underline">Contact</Link>
      </div>
    </header>
  );
}
