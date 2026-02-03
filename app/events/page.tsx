import Section from '../../components/Section'
import eventsData from '../../data/events.json'

export default function Festivals() {
    return (
        <div className="py-8">
            <div className="container mx-auto px-4">
                <h1 className="text-4xl font-bold text-center mb-8 text-amber-900">Festivals & Events</h1>

                <Section title="Major Festivals">
                    <div className="grid gap-6">
                        {eventsData.map((event, index) => (
                            <div key={index} className="bg-white border border-amber-200 rounded-lg p-6 shadow-md">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="text-2xl font-semibold text-amber-900">{event.name}</h3>
                                        <p className="text-amber-600 font-medium">{event.date}</p>
                                    </div>
                                    <div className="text-right">
                                        <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-medium">
                                            Annual Event
                                        </span>
                                    </div>
                                </div>

                                <p className="text-gray-700 mb-4">{event.description}</p>

                                <div>
                                    <h4 className="font-semibold text-gray-900 mb-2">Highlights:</h4>
                                    <ul className="grid md:grid-cols-2 gap-2">
                                        {event.highlights.map((highlight, idx) => (
                                            <li key={idx} className="flex items-center text-gray-700">
                                                <svg className="w-4 h-4 text-amber-600 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                </svg>
                                                {highlight}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                </Section>

                <Section title="Monthly Celebrations">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                            <h3 className="text-xl font-semibold mb-4 text-blue-900">Pradosham</h3>
                            <p className="text-blue-800 mb-2"><strong>Date:</strong> 13th day of every lunar month</p>
                            <p className="text-blue-800 mb-4"><strong>Time:</strong> Evening (around sunset)</p>
                            <p className="text-blue-700">Special evening pooja dedicated to Lord Shiva. Considered highly auspicious for spiritual practices.</p>
                        </div>

                        <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
                            <h3 className="text-xl font-semibold mb-4 text-purple-900">Pournami</h3>
                            <p className="text-purple-800 mb-2"><strong>Date:</strong> Full moon day</p>
                            <p className="text-purple-800 mb-4"><strong>Time:</strong> Throughout the day</p>
                            <p className="text-purple-700">Full moon celebrations with special poojas, abhishekams, and community gatherings.</p>
                        </div>
                    </div>
                </Section>

                <Section title="Special Events Calendar">
                    <div className="bg-gray-50 rounded-lg p-6">
                        <h3 className="text-xl font-semibold mb-4 text-gray-900">2024-2025 Festival Calendar</h3>
                        <div className="overflow-x-auto">
                            <table className="w-full bg-white rounded-lg">
                                <thead className="bg-amber-100">
                                    <tr>
                                        <th className="px-4 py-3 text-left text-amber-900 font-semibold">Festival</th>
                                        <th className="px-4 py-3 text-left text-amber-900 font-semibold">Date</th>
                                        <th className="px-4 py-3 text-left text-amber-900 font-semibold">Significance</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    <tr>
                                        <td className="px-4 py-3 font-medium">Maha Shivaratri</td>
                                        <td className="px-4 py-3">March 14, 2024</td>
                                        <td className="px-4 py-3">Night-long worship of Lord Shiva</td>
                                    </tr>
                                    <tr className="bg-gray-50">
                                        <td className="px-4 py-3 font-medium">Kartika Masa</td>
                                        <td className="px-4 py-3">November 14 - December 13, 2024</td>
                                        <td className="px-4 py-3">Holy month dedicated to Lord Shiva</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-3 font-medium">Temple Anniversary</td>
                                        <td className="px-4 py-3">January 2025 (TBD)</td>
                                        <td className="px-4 py-3">Celebration of temple's founding</td>
                                    </tr>
                                    <tr className="bg-gray-50">
                                        <td className="px-4 py-3 font-medium">Maha Shivaratri</td>
                                        <td className="px-4 py-3">March 4, 2025</td>
                                        <td className="px-4 py-3">Night-long worship of Lord Shiva</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </Section>

                <Section title="Event Participation">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                            <h3 className="text-xl font-semibold mb-4 text-green-900">How to Participate</h3>
                            <ul className="text-green-800 space-y-2">
                                <li>• Register at temple office for major events</li>
                                <li>• Arrive early for darshan during festivals</li>
                                <li>• Follow temple guidelines and dress code</li>
                                <li>• Contribute to temple donation boxes</li>
                                <li>• Participate in community service activities</li>
                            </ul>
                        </div>

                        <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
                            <h3 className="text-xl font-semibold mb-4 text-orange-900">Special Arrangements</h3>
                            <ul className="text-orange-800 space-y-2">
                                <li>• Free meals (annadanam) during festivals</li>
                                <li>• Special poojas and abhishekams</li>
                                <li>• Cultural programs and music</li>
                                <li>• Extended darshan timings</li>
                                <li>• Additional parking and facilities</li>
                            </ul>
                        </div>
                    </div>
                </Section>

                <Section title="Upcoming Events">
                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-6 text-center">
                        <h3 className="text-xl font-semibold mb-4 text-amber-900">Stay Updated</h3>
                        <p className="text-amber-800 mb-4">
                            For the latest information on upcoming festivals and events, please contact the temple office
                            or check our website regularly.
                        </p>
                        <p className="text-amber-700">
                            <strong>Next Major Event:</strong> Maha Shivaratri - March 4, 2025
                        </p>
                    </div>
                </Section>
            </div>
        </div>
    )
}