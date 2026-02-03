import Hero from '../components/Hero'
import FeatureSection from '../components/FeatureSection'
import Link from 'next/link'

export default function Home() {
    return (
        <main className="bg-gray-50 pb-20">
            <Hero />

            {/* Introduction / History Section */}
            <FeatureSection
                title="Welcome to Sri Mallikarjuna Swamy Temple"
                description="Sri Mallikarjuna Swamy Temple in Mrugavadhe is a sacred destination deeply rooted in history and spirituality. Dedicated to Lord Shiva, the temple stands as a glorious testimony to the Dravidian style of architecture and the devotion of the rulers who patronized it. Surrounded by the lush greenery of the Western Ghats and the gentle flow of the holy river, the temple complex offers a serene environment for meditation and prayer. Thousands of devotees visit annually to seek the blessings of Lord Mallikarjuna and Goddess Bhramaramba."
                imageSrc="/images/temple-main.jpg"
                imageAlt="Sri Mallikarjuna Swamy Temple View"
                linkText="Read Full History"
                linkHref="/temple"
            />

            {/* Sanctum Section */}
            <FeatureSection
                title="The Ancient Sanctum"
                description="The Garbhagriha (Sanctum Sanctorum) houses the Swayambhu Linga of Lord Mallikarjuna, a manifestation of Shiva believed to be self-manifested. The vimana (tower) above the sanctum is adorned with intricate sculptures depicting various legends of Lord Shiva. The divine atmosphere inside the sanctum, illuminated by oil lamps, offers a profound spiritual experience to every devotee who steps in."
                imageSrc="/images/temple-main.jpg"
                imageAlt="Sanctum Sanctorum"
                isReversed={true}
                linkText="Explore Architecture"
                linkHref="/temple"
            />

            {/* Pushkarini Section */}
            <FeatureSection
                title="Sacred Pushkarini"
                description="The holy temple pond, known as the Pushkarini, is located within the temple complex and is believed to have medicinal and purifying properties. Devotees often perform the ritual of prokhsana (sprinkling water) before entering the main shrine. The pond is also the center of the grand annual Teppotsava (Float Festival), where the deity is taken on a decorated boat."
                imageSrc="/images/temple-pond.jpg"
                imageAlt="Temple Pond (Pushkarini)"
                linkText="View Gallery"
                linkHref="/visit"
            />

            {/* Festivals Section */}
            <FeatureSection
                title="Celebrating Tradition"
                description="The temple comes alive during major festivals like Mahashivaratri, Karthika Masam, and the annual Rathotsava (Chariot Festival). During these times, the temple is adorned with thousands of flowers and lights. Traditional music, chanting of Vedas, and grand processions mark the celebrations, drawing devotees from all over the state to witness the grandeur."
                imageSrc="/images/festival.jpg"
                imageAlt="Temple Festival Celebration"
                isReversed={true}
                linkText="Events Calendar"
                linkHref="/events"
            />
        </main>
    )
}