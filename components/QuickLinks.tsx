import Link from 'next/link'

const links = [
    {
        title: "Darshan Timings",
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        href: "/visit"
    },
    {
        title: "Sevas & Poojas",
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
            </svg>
        ),
        href: "/temple"
    },
    {
        title: "Accommodation",
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
        ),
        href: "/stay"
    },
    {
        title: "E-Hundi / Donate",
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        href: "/donate" // Note: Ensure /donate route exists or link to contact
    }
]

export default function QuickLinks() {
    return (
        <div className="container mx-auto px-4 -mt-16 relative z-30">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {links.map((link, index) => (
                    <Link
                        key={index}
                        href={link.href}
                        className="bg-white border-b-4 border-temple-gold shadow-lg rounded-lg p-6 flex flex-col items-center text-center transform hover:-translate-y-1 transition-all duration-300 hover:shadow-xl group"
                    >
                        <div className="text-temple-red mb-3 group-hover:scale-110 transition-transform duration-300">
                            {link.icon}
                        </div>
                        <h3 className="font-serif text-temple-red font-bold text-sm md:text-base uppercase tracking-wider">
                            {link.title}
                        </h3>
                    </Link>
                ))}
            </div>
        </div>
    )
}
