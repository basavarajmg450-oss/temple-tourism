import Image from 'next/image'
import Link from 'next/link'

interface FeatureSectionProps {
    title: string
    description: string
    imageSrc: string
    imageAlt: string
    isReversed?: boolean
    linkText?: string
    linkHref?: string
}

export default function FeatureSection({
    title,
    description,
    imageSrc,
    imageAlt,
    isReversed = false,
    linkText,
    linkHref
}: FeatureSectionProps) {
    return (
        <section className="py-20 bg-temple-cream overflow-hidden border-b-2 border-temple-gold/20">
            <div className="container mx-auto px-4">
                <div className={`flex flex-col ${isReversed ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12`}>
                    {/* Image Side */}
                    <div className="w-full lg:w-1/2">
                        <div className="relative h-[400px] w-full rounded-lg overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-transform duration-500 border-4 border-temple-gold">
                            <Image
                                src={imageSrc}
                                alt={imageAlt}
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>

                    {/* Content Side */}
                    <div className="w-full lg:w-1/2 space-y-6">
                        <div className="w-20 h-1 bg-temple-red my-4"></div>
                        <h2 className="font-serif text-3xl md:text-4xl text-temple-red font-bold leading-tight tracking-wide">
                            {title}
                        </h2>
                        <p className="text-lg text-amber-900 leading-relaxed font-medium">
                            {description}
                        </p>
                        {linkText && linkHref && (
                            <Link
                                href={linkHref}
                                className="inline-flex items-center text-temple-red font-bold hover:text-amber-800 transition-colors group uppercase tracking-wider text-sm border-b-2 border-temple-red pb-1"
                            >
                                <span className="mr-2">{linkText}</span>
                                <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </section>
    )
}
