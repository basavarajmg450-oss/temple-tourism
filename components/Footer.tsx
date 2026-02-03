import Link from 'next/link'

export default function Footer() {
    return (
        <footer className="bg-temple-red text-white py-12 border-t-8 border-temple-gold">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="font-serif text-xl font-bold mb-6 text-temple-gold tracking-wide">Sri Mallikarjuna Swamy Temple</h3>
                        <p className="text-sm opacity-80 leading-relaxed">Mrugavadhe, Shivamogga District<br />Karnataka, India - 577227</p>
                    </div>
                    <div>
                        <h4 className="font-serif text-lg font-bold mb-6 text-temple-gold tracking-wide">Quick Links</h4>
                        <ul className="space-y-3 text-sm">
                            <li><Link href="/temple" className="hover:text-temple-gold transition-colors border-b border-transparent hover:border-temple-gold inline-block pb-1">Temple Details</Link></li>
                            <li><Link href="/visit" className="hover:text-temple-gold transition-colors border-b border-transparent hover:border-temple-gold inline-block pb-1">Visitor Information</Link></li>
                            <li><Link href="/events" className="hover:text-temple-gold transition-colors border-b border-transparent hover:border-temple-gold inline-block pb-1">Festivals</Link></li>
                            <li><Link href="/contact" className="hover:text-temple-gold transition-colors border-b border-transparent hover:border-temple-gold inline-block pb-1">Contact Us</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-serif text-lg font-bold mb-6 text-temple-gold tracking-wide">Temple Timings</h4>
                        <p className="text-sm opacity-80 mb-2">Morning: <span className="text-white font-semibold">6:00 AM - 12:00 PM</span></p>
                        <p className="text-sm opacity-80">Evening: <span className="text-white font-semibold">4:00 PM - 8:00 PM</span></p>
                    </div>
                    <div>
                        <h4 className="font-serif text-lg font-bold mb-6 text-temple-gold tracking-wide">Emergency Contacts</h4>
                        <p className="text-sm opacity-80 leading-relaxed">Temple Office: +91-XXXX-XXXXXX<br />Police: 100<br />Medical: 108</p>
                    </div>
                </div>

                {/* Decorative Separator */}
                <div className="my-8 flex items-center justify-center opacity-30">
                    <div className="h-px bg-temple-gold w-1/3"></div>
                    <div className="mx-4 text-temple-gold text-2xl">ॐ</div>
                    <div className="h-px bg-temple-gold w-1/3"></div>
                </div>

                <div className="text-center text-xs opacity-60">
                    <p>&copy; 2024 Sri Mallikarjuna Swamy Temple Trust. All rights reserved.</p>
                    <p className="mt-2">Designed with devotion and respect for tradition</p>
                </div>
            </div>
        </footer>
    )
}