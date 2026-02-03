import Section from '../../components/Section'

export default function TravelLocation() {
    return (
        <div className="py-8">
            <div className="container mx-auto px-4">
                <h1 className="text-4xl font-bold text-center mb-8 text-amber-900">Travel & Location</h1>

                <Section title="Location">
                    <div className="bg-amber-50 p-6 rounded-lg mb-6">
                        <h3 className="text-xl font-semibold mb-2 text-amber-900">Sri Mallikarjuna Swamy Temple</h3>
                        <p className="text-amber-800 text-lg">Mrugavadhe Village, Shivamogga District, Karnataka - 577227, India</p>
                        <p className="text-amber-700 mt-2">Coordinates: 13.9285° N, 75.5679° E</p>
                    </div>
                </Section>

                <Section title="Interactive Map">
                    <div className="bg-gray-200 h-96 rounded-lg flex items-center justify-center mb-4">
                        <p className="text-gray-600">Google Maps integration will be embedded here</p>
                    </div>
                    <p className="text-center text-gray-600">
                        * Interactive map showing temple location, nearby attractions, and routes
                    </p>
                </Section>

                <Section title="How to Reach">
                    <div className="grid md:grid-cols-3 gap-6">
                        <div className="text-center p-6 bg-blue-50 rounded-lg">
                            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold mb-2">By Road</h3>
                            <p className="text-gray-600 mb-4">Well-connected by state highways</p>
                            <ul className="text-left text-sm text-gray-700 space-y-1">
                                <li>• Shivamogga: 15 km</li>
                                <li>• Bhadravati: 25 km</li>
                                <li>• Bangalore: 270 km</li>
                            </ul>
                        </div>

                        <div className="text-center p-6 bg-green-50 rounded-lg">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold mb-2">By Train</h3>
                            <p className="text-gray-600 mb-4">Nearest railway stations</p>
                            <ul className="text-left text-sm text-gray-700 space-y-1">
                                <li>• Shivamogga Town: 15 km</li>
                                <li>• Bhadravati: 25 km</li>
                                <li>• Birur Junction: 35 km</li>
                            </ul>
                        </div>

                        <div className="text-center p-6 bg-purple-50 rounded-lg">
                            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold mb-2">By Air</h3>
                            <p className="text-gray-600 mb-4">Nearest airports</p>
                            <ul className="text-left text-sm text-gray-700 space-y-1">
                                <li>• Mangalore (IXE): 160 km</li>
                                <li>• Hubli (HBX): 180 km</li>
                                <li>• Bangalore (BLR): 270 km</li>
                            </ul>
                        </div>
                    </div>
                </Section>

                <Section title="Local Transportation">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <h3 className="text-xl font-semibold mb-4 text-amber-900">Bus Services</h3>
                            <ul className="space-y-2 text-gray-700">
                                <li><strong>KSRTC Buses:</strong> Regular services from Shivamogga and Bhadravati</li>
                                <li><strong>Local Buses:</strong> Frequent buses from Shivamogga bus stand</li>
                                <li><strong>Temple Route:</strong> Direct buses during festival seasons</li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-xl font-semibold mb-4 text-amber-900">Taxi & Auto Services</h3>
                            <ul className="space-y-2 text-gray-700">
                                <li><strong>Prepaid Taxi:</strong> Available at Shivamogga railway station</li>
                                <li><strong>Auto Rickshaws:</strong> Easily available for local travel</li>
                                <li><strong>Ola/Uber:</strong> App-based services available</li>
                            </ul>
                        </div>
                    </div>
                </Section>

                <Section title="Parking Facilities">
                    <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                        <h3 className="text-xl font-semibold mb-4 text-green-900">Parking Information</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <h4 className="font-semibold text-green-800 mb-2">Free Parking</h4>
                                <ul className="text-green-700 space-y-1">
                                    <li>• Large open parking area</li>
                                    <li>• 24/7 security</li>
                                    <li>• Capacity: 200+ vehicles</li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="font-semibold text-green-800 mb-2">Additional Facilities</h4>
                                <ul className="text-green-700 space-y-1">
                                    <li>• Separate two-wheeler parking</li>
                                    <li>• Covered parking for VIP visitors</li>
                                    <li>• Parking attendants available</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </Section>

                <Section title="Nearby Attractions">
                    <div className="grid md:grid-cols-3 gap-6">
                        <div className="bg-white p-4 rounded-lg shadow-md">
                            <h3 className="text-lg font-semibold mb-2">Jog Falls</h3>
                            <p className="text-gray-600 text-sm mb-2">Second highest waterfall in India</p>
                            <p className="text-amber-600 font-medium">45 km from temple</p>
                        </div>
                        <div className="bg-white p-4 rounded-lg shadow-md">
                            <h3 className="text-lg font-semibold mb-2">Shivamogga Town</h3>
                            <p className="text-gray-600 text-sm mb-2">District headquarters with markets</p>
                            <p className="text-amber-600 font-medium">15 km from temple</p>
                        </div>
                        <div className="bg-white p-4 rounded-lg shadow-md">
                            <h3 className="text-lg font-semibold mb-2">Bhadravati</h3>
                            <p className="text-gray-600 text-sm mb-2">Industrial town with temples</p>
                            <p className="text-amber-600 font-medium">25 km from temple</p>
                        </div>
                    </div>
                </Section>
            </div>
        </div>
    )
}