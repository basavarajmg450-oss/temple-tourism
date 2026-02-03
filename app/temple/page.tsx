import Section from '../../components/Section'
import ImageGallery from '../../components/ImageGallery'
import templeData from '../../data/temple.json'

export default function TempleDetails() {
    const temple = templeData

    return (
        <div className="py-8">
            <div className="container mx-auto px-4">
                <h1 className="text-4xl font-bold text-center mb-8 text-amber-900">{temple.name}</h1>

                <Section title="About the Temple">
                    <div className="grid md:grid-cols-2 gap-8">
                        <div>
                            <p className="text-lg mb-4">{temple.description}</p>
                            <p className="text-gray-700">{temple.history}</p>
                        </div>
                        <div className="bg-amber-50 p-6 rounded-lg">
                            <h3 className="text-xl font-semibold mb-4 text-amber-900">Location</h3>
                            <p className="text-amber-800">{temple.location}</p>
                        </div>
                    </div>
                </Section>

                <Section title="Deities">
                    <div className="grid md:grid-cols-3 gap-6">
                        <div className="text-center p-6 bg-white rounded-lg shadow-md">
                            <h3 className="text-xl font-semibold mb-2 text-amber-900">{temple.deity.main}</h3>
                            <p className="text-gray-600">Main Deity</p>
                        </div>
                        <div className="text-center p-6 bg-white rounded-lg shadow-md">
                            <h3 className="text-xl font-semibold mb-2 text-amber-900">{temple.deity.consort}</h3>
                            <p className="text-gray-600">Consort</p>
                        </div>
                        <div className="text-center p-6 bg-white rounded-lg shadow-md">
                            <h3 className="text-xl font-semibold mb-2 text-amber-900">{temple.deity.other.join(', ')}</h3>
                            <p className="text-gray-600">Other Deities</p>
                        </div>
                    </div>
                </Section>

                <Section title="Architecture">
                    <p className="text-lg">{temple.architecture}</p>
                </Section>

                <Section title="Darshan Timings">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-green-50 p-6 rounded-lg">
                            <h3 className="text-xl font-semibold mb-2 text-green-900">Morning Darshan</h3>
                            <p className="text-green-800 text-lg">{temple.darshanTimings.morning}</p>
                        </div>
                        <div className="bg-orange-50 p-6 rounded-lg">
                            <h3 className="text-xl font-semibold mb-2 text-orange-900">Evening Darshan</h3>
                            <p className="text-orange-800 text-lg">{temple.darshanTimings.evening}</p>
                        </div>
                    </div>
                </Section>

                <Section title="Pooja & Seva">
                    <div className="grid gap-4">
                        {temple.poojaSeva.map((seva, index) => (
                            <div key={index} className="border border-amber-200 rounded-lg p-4 bg-amber-50">
                                <h3 className="text-lg font-semibold text-amber-900">{seva.name}</h3>
                                <p className="text-amber-800 font-medium">{seva.time}</p>
                                <p className="text-gray-700 mt-1">{seva.description}</p>
                            </div>
                        ))}
                    </div>
                </Section>

                <Section title="Entry Rules & Guidelines">
                    <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                        <h3 className="text-xl font-semibold mb-4 text-red-900">Dress Code</h3>
                        <p className="text-red-800 mb-4">{temple.entryRules.dressCode}</p>

                        <h3 className="text-xl font-semibold mb-4 text-red-900">Prohibitions</h3>
                        <p className="text-red-800 mb-4">{temple.entryRules.prohibitions}</p>

                        <h3 className="text-xl font-semibold mb-4 text-red-900">Special Notes</h3>
                        <p className="text-red-800">{temple.entryRules.specialNotes}</p>
                    </div>
                </Section>

                <Section title="Photo Gallery">
                    <ImageGallery images={temple.gallery} />
                </Section>
            </div>
        </div>
    )
}