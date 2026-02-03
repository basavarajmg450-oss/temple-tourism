export default function Sidebar() {
    return (
        <aside className="space-y-8">
            {/* Latest News Widget */}
            <div className="bg-white border border-temple-gold shadow-md rounded-lg overflow-hidden">
                <div className="bg-temple-red text-white py-3 px-4 font-serif font-bold tracking-wide border-b-2 border-temple-gold">
                    Latest News & Updates
                </div>
                <div className="p-4 space-y-4">
                    <div className="border-b border-gray-100 pb-3 last:border-0 last:pb-0">
                        <span className="text-xs font-bold text-amber-600 block mb-1">Feb 15, 2024</span>
                        <p className="text-sm text-gray-700 leading-snug hover:text-temple-red cursor-pointer">
                            Preparations for upcoming Rathotsava are in full swing. Devotees are requested to register for Sevas.
                        </p>
                    </div>
                    <div className="border-b border-gray-100 pb-3 last:border-0 last:pb-0">
                        <span className="text-xs font-bold text-amber-600 block mb-1">Feb 10, 2024</span>
                        <p className="text-sm text-gray-700 leading-snug hover:text-temple-red cursor-pointer">
                            New Guest House "Sharada Nivasa" inaugurated by the Trust President.
                        </p>
                    </div>
                    <div className="border-b border-gray-100 pb-3 last:border-0 last:pb-0">
                        <span className="text-xs font-bold text-amber-600 block mb-1">Jan 28, 2024</span>
                        <p className="text-sm text-gray-700 leading-snug hover:text-temple-red cursor-pointer">
                            Revised temple timings announced for the solar eclipse day.
                        </p>
                    </div>
                    <div className="pt-2 text-right">
                        <a href="#" className="text-xs font-bold text-temple-red hover:underline uppercase tracking-wider">View Archive &rarr;</a>
                    </div>
                </div>
            </div>

            {/* Upcoming Events Widget */}
            <div className="bg-white border border-temple-gold shadow-md rounded-lg overflow-hidden">
                <div className="bg-temple-red text-white py-3 px-4 font-serif font-bold tracking-wide border-b-2 border-temple-gold">
                    Upcoming Events
                </div>
                <div className="p-4">
                    <ul className="space-y-3">
                        <li className="flex items-start space-x-3">
                            <div className="bg-temple-gold/20 text-temple-red text-center px-2 py-1 rounded min-w-[50px]">
                                <span className="block text-xs font-bold uppercase">Feb</span>
                                <span className="block text-lg font-bold">18</span>
                            </div>
                            <div>
                                <h4 className="text-sm font-bold text-gray-800">Maha Shivaratri</h4>
                                <p className="text-xs text-gray-500">All Day Special Poojas</p>
                            </div>
                        </li>
                        <li className="flex items-start space-x-3">
                            <div className="bg-temple-gold/20 text-temple-red text-center px-2 py-1 rounded min-w-[50px]">
                                <span className="block text-xs font-bold uppercase">Mar</span>
                                <span className="block text-lg font-bold">05</span>
                            </div>
                            <div>
                                <h4 className="text-sm font-bold text-gray-800">Pradosham</h4>
                                <p className="text-xs text-gray-500">Evening Rudrabhisheka</p>
                            </div>
                        </li>
                    </ul>
                    <div className="mt-4 pt-4 border-t border-gray-100">
                        <button className="w-full bg-temple-red text-white text-sm font-bold py-2 rounded shadow hover:bg-amber-900 transition-colors">
                            View Full Calendar
                        </button>
                    </div>
                </div>
            </div>

            {/* Daily Quote / Mantra */}
            <div className="bg-temple-cream border border-temple-gold p-6 rounded-lg text-center shadow-inner">
                <h4 className="font-serif text-temple-red font-bold mb-3">Today's Reflection</h4>
                <p className="italic text-amber-900 text-sm mb-3">
                    "Om Namah Shivaya"
                </p>
                <p className="text-xs text-amber-800">
                    Chanting the Panchakshari Mantra purifies the mind and soul.
                </p>
            </div>
        </aside>
    )
}
