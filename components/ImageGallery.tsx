'use client'

import React from 'react'

interface ImageGalleryProps {
    images: string[]
    title?: string
}

export default function ImageGallery({ images, title = "Photo Gallery" }: ImageGalleryProps) {
    return (
        <div className="py-8">
            <h2 className="text-3xl font-bold text-center mb-8 text-amber-900">{title}</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {images.map((image, index) => (
                    <div key={index} className="aspect-square bg-gray-200 rounded-lg overflow-hidden shadow-md">
                        <img
                            src={image}
                            alt={`Temple photo ${index + 1}`}
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                            onError={(e) => {
                                // Fallback for missing images
                                const target = e.target as HTMLImageElement
                                target.style.display = 'none'
                                const parent = target.parentElement
                                if (parent) {
                                    parent.innerHTML = `
                                        <div class="w-full h-full flex items-center justify-center bg-amber-50 border-2 border-dashed border-amber-300">
                                            <div class="text-center text-amber-700">
                                                <svg class="w-12 h-12 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                                                </svg>
                                                <p class="text-sm font-medium">Image ${index + 1}</p>
                                                <p class="text-xs">Coming Soon</p>
                                            </div>
                                        </div>
                                    `
                                }
                            }}
                        />
                    </div>
                ))}
            </div>
            <p className="text-center text-gray-600 mt-6 text-sm">
                * High-quality temple images will be uploaded by the temple administration
            </p>
        </div>
    )
}