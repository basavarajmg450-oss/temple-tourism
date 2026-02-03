import type { Metadata } from 'next'
import { Cinzel, Inter } from 'next/font/google'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import '../styles/globals.css'

const cinzel = Cinzel({ 
  subsets: ['latin'],
  variable: '--font-cinzel',
  display: 'swap',
})

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
    title: 'Sri Mallikarjuna Swamy Temple - Mrugavadhe | Sacred Pilgrimage Site',
    description: 'Discover the divine Sri Mallikarjuna Swamy Temple in Mrugavadhe, Shivamogga. Explore temple history, darshan timings, festivals, and plan your spiritual journey to this ancient Shiva temple.',
    keywords: 'Mallikarjuna Temple, Mrugavadhe, Shivamogga, Karnataka, Shiva Temple, Pilgrimage, Hindu Temple, Temple Tourism',
    authors: [{ name: 'Temple Tourism Department' }],
    openGraph: {
        title: 'Sri Mallikarjuna Swamy Temple - Mrugavadhe',
        description: 'Sacred pilgrimage site dedicated to Lord Shiva in Karnataka',
        url: 'https://mallikarjuna-temple.com',
        siteName: 'Sri Mallikarjuna Swamy Temple',
        images: [
            {
                url: '/images/temple-main.jpg',
                width: 1200,
                height: 630,
                alt: 'Sri Mallikarjuna Swamy Temple',
            },
        ],
        locale: 'en_US',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Sri Mallikarjuna Swamy Temple - Mrugavadhe',
        description: 'Sacred pilgrimage site dedicated to Lord Shiva in Karnataka',
        images: ['/images/temple-main.jpg'],
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <body className={`${inter.variable} ${cinzel.variable} font-sans min-h-screen flex flex-col`}>
                <Navbar />
                <main className="flex-grow">
                    {children}
                </main>
                <Footer />
            </body>
        </html>
    )
}