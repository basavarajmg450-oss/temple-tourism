import Section from '../../components/Section'
import accommodationData from '../../data/accommodation.json'

export default function Accommodation() {
    return (
        <div className="py-8">
            <div className="container mx-auto px-4">
                <h1 className="text-4xl font-bold text-center mb-8 text-amber-900">Accommodation</h1>

                <Section title="Temple Dharmashala">
                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-6 mb-8">
                        <h3 className="text-2xl font-semibold mb-4 text-amber-900">Free Accommodation Available</h3>
                        <p className="text-amber-800 mb-4">
                            The temple provides free dharmashala accommodation for devotees. Clean, basic facilities
                            with separate sections for men and women.
                        </p>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <h4 className="font-semibold text-amber-900 mb-2">Facilities</h4>
                                <ul className="text-amber-800 space-y-1">
                                    <li>• Clean dormitory-style rooms</li>
                                    <li>• Attached bathroom facilities</li>
                                    <li>• 24/7 security</li>
                                    <li>• Free WiFi</li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="font-semibold text-amber-900 mb-2">Rules</h4>
                                <ul className="text-amber-800 space-y-1">
                                    <li>• ID proof required</li>
                                    <li>• Maintain silence after 10 PM</li>
                                    <li>• No cooking allowed</li>
                                    <li>• Check-out by 8 AM</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </Section>

                <Section title="Nearby Hotels & Lodges">
                    <div className="grid gap-6">
                        {accommodationData.map((accommodation, index) => (
                            <div key={index} className="bg-white border border-gray-200 rounded-lg p-6 shadow-md">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="text-xl font-semibold text-gray-900">{accommodation.name}</h3>
                                        <p className="text-gray-600">{accommodation.type}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-2xl font-bold text-amber-600">{accommodation.price}</p>
                                        <p className="text-sm text-gray-500">{accommodation.distance}</p>
                                    </div>
                                </div>

                                <div className="mb-4">
                                    <p className="text-gray-700"><strong>Location:</strong> {accommodation.location}</p>
                                    <p className="text-gray-700"><strong>Contact:</strong> {accommodation.contact}</p>
                                </div>

                                <div>
                                    <h4 className="font-semibold text-gray-900 mb-2">Facilities:</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {accommodation.facilities.map((facility, idx) => (
                                            <span key={idx} className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm">
                                                {facility}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </Section>

                <Section title="Booking Information">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                            <h3 className="text-xl font-semibold mb-4 text-blue-900">Advance Booking</h3>
                            <ul className="text-blue-800 space-y-2">
                                <li>• Temple dharmashala: Contact temple office directly</li>
                                <li>• Hotels: Book 2-3 days in advance during festivals</li>
                                <li>• Government lodges: Online booking available</li>
                                <li>• Peak season: Book 1-2 weeks ahead</li>
                            </ul>
                        </div>

                        <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                            <h3 className="text-xl font-semibold mb-4 text-green-900">Best Options by Budget</h3>
                            <ul className="text-green-800 space-y-2">
                                <li><strong>Budget (₹0-500):</strong> Temple dharmashala</li>
                                <li><strong>Mid-range (₹500-1500):</strong> Local hotels</li>
                                <li><strong>Premium (₹1500+):</strong> Shivamogga resorts</li>
                                <li><strong>Groups:</strong> Contact temple for special arrangements</li>
                            </ul>
                        </div>
                    </div>
                </Section>

                <Section title="Additional Tips">
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                        <h3 className="text-xl font-semibold mb-4 text-yellow-900">Travel Tips</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <h4 className="font-semibold text-yellow-800 mb-2">During Festivals</h4>
                                <ul className="text-yellow-700 space-y-1">
                                    <li>• Book accommodation 1 month in advance</li>
                                    <li>• Expect higher rates during peak seasons</li>
                                    <li>• Limited parking during large gatherings</li>
                                    <li>• Temple dharmashala may have waiting lists</li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="font-semibold text-yellow-800 mb-2">General Advice</h4>
                                <ul className="text-yellow-700 space-y-1">
                                    <li>• Carry ID proof for dharmashala stays</li>
                                    <li>• Check weather before planning outdoor activities</li>
                                    <li>• Respect local customs and temple rules</li>
                                    <li>• Keep emergency contacts handy</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </Section>
            </div>
        </div>
    )
}