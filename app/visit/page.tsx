import Section from '../../components/Section'

export default function VisitorInfo() {
    return (
        <div className="py-8">
            <div className="container mx-auto px-4">
                <h1 className="text-4xl font-bold text-center mb-8 text-amber-900">Visitor Information</h1>

                <Section title="Temple Timings">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-green-50 p-6 rounded-lg text-center">
                            <h3 className="text-2xl font-semibold mb-2 text-green-900">Morning Darshan</h3>
                            <p className="text-3xl font-bold text-green-800">6:00 AM - 12:00 PM</p>
                            <p className="text-green-700 mt-2">Abhishekam and morning poojas</p>
                        </div>
                        <div className="bg-orange-50 p-6 rounded-lg text-center">
                            <h3 className="text-2xl font-semibold mb-2 text-orange-900">Evening Darshan</h3>
                            <p className="text-3xl font-bold text-orange-800">4:00 PM - 8:00 PM</p>
                            <p className="text-orange-700 mt-2">Evening aarti and poojas</p>
                        </div>
                    </div>
                    <div className="mt-6 bg-blue-50 p-4 rounded-lg">
                        <p className="text-blue-800">
                            <strong>Note:</strong> Temple remains closed between 12:00 PM - 4:00 PM for maintenance and priest rest.
                            Special timings may apply during festivals.
                        </p>
                    </div>
                </Section>

                <Section title="Best Time to Visit">
                    <div className="grid md:grid-cols-3 gap-6">
                        <div className="text-center p-6 bg-green-50 rounded-lg">
                            <h3 className="text-xl font-semibold mb-2 text-green-900">October - March</h3>
                            <p className="text-green-800">Winter season - Pleasant weather, fewer crowds</p>
                        </div>
                        <div className="text-center p-6 bg-yellow-50 rounded-lg">
                            <h3 className="text-xl font-semibold mb-2 text-yellow-900">April - May</h3>
                            <p className="text-yellow-800">Summer - Hot weather, special festivals</p>
                        </div>
                        <div className="text-center p-6 bg-blue-50 rounded-lg">
                            <h3 className="text-xl font-semibold mb-2 text-blue-900">June - September</h3>
                            <p className="text-blue-800">Monsoon - Green surroundings, fewer tourists</p>
                        </div>
                    </div>
                </Section>

                <Section title="Crowd Advisory">
                    <div className="space-y-4">
                        <div className="border-l-4 border-amber-500 pl-4">
                            <h3 className="text-lg font-semibold text-amber-900">Festival Seasons</h3>
                            <p className="text-gray-700">Maha Shivaratri, Kartika Masa - Expect large crowds. Plan to arrive early.</p>
                        </div>
                        <div className="border-l-4 border-green-500 pl-4">
                            <h3 className="text-lg font-semibold text-green-900">Weekdays</h3>
                            <p className="text-gray-700">Monday (Shivaratri day) and Pradosham days see moderate crowds.</p>
                        </div>
                        <div className="border-l-4 border-blue-500 pl-4">
                            <h3 className="text-lg font-semibold text-blue-900">Off-season</h3>
                            <p className="text-gray-700">April-May and September-October are relatively less crowded.</p>
                        </div>
                    </div>
                </Section>

                <Section title="Accessibility Information">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <h3 className="text-xl font-semibold mb-4 text-amber-900">Facilities Available</h3>
                            <ul className="space-y-2 text-gray-700">
                                <li>✓ Wheelchair accessible pathways</li>
                                <li>✓ Drinking water stations</li>
                                <li>✓ Rest areas with seating</li>
                                <li>✓ Clean restroom facilities</li>
                                <li>✓ Free parking</li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-xl font-semibold mb-4 text-amber-900">Special Assistance</h3>
                            <ul className="space-y-2 text-gray-700">
                                <li>• Temple staff available for elderly assistance</li>
                                <li>• Audio guides available in Kannada, Hindi, English</li>
                                <li>• Medical facility nearby (5-minute walk)</li>
                                <li>• Emergency contact: Temple Office</li>
                            </ul>
                        </div>
                    </div>
                </Section>

                <Section title="Visitor Guidelines">
                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-6">
                        <h3 className="text-xl font-semibold mb-4 text-amber-900">Do's</h3>
                        <ul className="space-y-2 text-amber-800 mb-6">
                            <li>• Maintain silence and decorum</li>
                            <li>• Dress modestly and traditionally</li>
                            <li>• Remove footwear before entering sanctum</li>
                            <li>• Follow queue system for darshan</li>
                            <li>• Contribute to temple donation boxes</li>
                        </ul>

                        <h3 className="text-xl font-semibold mb-4 text-red-900">Don'ts</h3>
                        <ul className="space-y-2 text-red-800">
                            <li>• No photography in sanctum sanctorum</li>
                            <li>• No leather items (belts, bags)</li>
                            <li>• No smoking or alcohol consumption</li>
                            <li>• No touching or climbing temple structures</li>
                            <li>• No littering or plastic items</li>
                        </ul>
                    </div>
                </Section>
            </div>
        </div>
    )
}