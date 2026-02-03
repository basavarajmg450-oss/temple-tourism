import Link from 'next/link'

export default function Hero() {
    return (
        <section className="relative h-screen min-h-[600px] flex items-center justify-center text-white overflow-hidden">
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed z-0"
                style={{ backgroundImage: 'url("/images/temple-main.jpg")' }}
            ></div>

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/60 z-10"></div>

            {/* Content */}
            <div className="relative z-20 container mx-auto px-4 text-center">
                <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 leading-tight tracking-wide text-amber-50 drop-shadow-lg">
                    Sri Mallikarjuna Swamy Temple
                </h1>
                <p className="font-sans text-xl md:text-2xl mb-4 max-w-3xl mx-auto font-light tracking-wide">
                    Experience divine peace at this ancient Shiva temple in Mrugavadhe, Shivamogga
                </p>
                <div className="w-24 h-1 bg-amber-500 mx-auto mb-8 rounded-full"></div>
                <p className="font-sans text-lg mb-10 max-w-2xl mx-auto opacity-90 leading-relaxed">
                    A sacred pilgrimage destination where spirituality meets architectural splendor
                </p>

                <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                    <Link
                        href="/temple"
                        className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg border-2 border-amber-600 tracking-wider uppercase text-sm"
                    >
                        Explore Temple
                    </Link>
                    <Link
                        href="/visit"
                        className="bg-transparent border-2 border-white/80 hover:bg-white/10 text-white px-8 py-4 rounded-full font-semibold transition-all hover:border-white tracking-wider uppercase text-sm"
                    >
                        Plan Your Visit
                    </Link>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce cursor-pointer">
                <svg className="w-6 h-6 text-white/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
            </div>
        </section>
    )
}