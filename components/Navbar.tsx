import Link from 'next/link'

export default function Navbar() {
    return (
        <header>
            {/* Top Bar */}
            <div className="bg-temple-gold text-amber-900 py-1 px-4 text-xs md:text-sm font-semibold tracking-wide text-center uppercase border-b-2 border-amber-800">
                <div className="container mx-auto flex justify-between items-center">
                    <span>|| Om Namah Shivaya ||</span>
                    <span className="hidden md:inline">Darshan Timings: 6 AM - 12 PM & 4 PM - 8 PM</span>
                </div>
            </div>

            {/* Main Navigation */}
            <nav className="bg-temple-red text-white shadow-2xl border-b-4 border-temple-gold relative z-50">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row justify-between items-center py-6">
                        {/* Logo / Title Area */}
                        <div className="flex items-center gap-4 mb-4 md:mb-0">
                            <div className="text-4xl text-temple-gold animate-pulse">🕉️</div>
                            <div className="text-center md:text-left">
                                <Link href="/" className="font-serif text-2xl md:text-3xl font-bold text-temple-gold hover:text-white transition-colors tracking-widest uppercase drop-shadow-md block">
                                    Sri Mallikarjuna Swamy Temple
                                </Link>
                                <span className="text-xs text-white/80 tracking-[0.2em] font-light uppercase block mt-1">Mrugavadhe, Shivamogga</span>
                            </div>
                        </div>

                        {/* Nav Links */}
                        <div className="hidden md:flex space-x-8 items-center bg-black/20 px-6 py-2 rounded-full border border-white/10 backdrop-blur-sm">
                            <Link href="/" className="font-sans text-sm font-bold text-white hover:text-temple-gold transition-colors tracking-widest uppercase">Home</Link>
                            <Link href="/temple" className="font-sans text-sm font-bold text-white hover:text-temple-gold transition-colors tracking-widest uppercase">Temple</Link>
                            <Link href="/visit" className="font-sans text-sm font-bold text-white hover:text-temple-gold transition-colors tracking-widest uppercase">Visit</Link>
                            <Link href="/events" className="font-sans text-sm font-bold text-white hover:text-temple-gold transition-colors tracking-widest uppercase">Events</Link>
                            <Link href="/contact" className="font-sans text-sm font-bold text-white hover:text-temple-gold transition-colors tracking-widest uppercase">Contact</Link>
                        </div>

                        <div className="md:hidden">
                            <button className="focus:outline-none text-temple-gold border-2 border-temple-gold rounded p-1">
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    )
}