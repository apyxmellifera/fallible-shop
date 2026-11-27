import { useState } from 'react'
import { ZoomIn, Play } from 'lucide-react'
import type { Image } from '@/types/common.types'

interface ImageGalleryProps {
  images: Image[]
  productName: string
}

const ImageGallery = ({ images, productName }: ImageGalleryProps) => {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [isZoomed, setIsZoomed] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  const selectedImage = images[selectedIndex]
  
  const isVideo = selectedImage?.url.includes('.mp4') || 
                  selectedImage?.url.includes('.webm') || 
                  selectedImage?.url.includes('video')

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isZoomed) return

    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100

    setMousePosition({ x, y })
  }

  const handleMouseLeave = () => {
    setIsZoomed(false)
  }

  return (
    <div>
      {/* Main Image/Video Display */}
      <div className="image-gallery-main group">
        {isVideo ? (
          <div className="relative h-full w-full bg-black dark:bg-gray-950">
            <video
              key={selectedImage.url}
              controls
              className="h-full w-full object-contain"
              autoPlay={false}
            >
              <source src={selectedImage.url} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        ) : (
          <div
            className="image-gallery-zoom-container"
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsZoomed(true)}
            onMouseLeave={handleMouseLeave}
            onClick={() => setIsZoomed(!isZoomed)}
          >
            <img
              src={selectedImage?.url}
              alt={selectedImage?.alt || productName}
              className={`h-full w-full object-cover object-center transition-transform duration-200 ${
                isZoomed ? 'scale-150' : 'scale-100'
              }`}
              style={
                isZoomed
                  ? {
                      transformOrigin: `${mousePosition.x}% ${mousePosition.y}%`,
                    }
                  : undefined
              }
            />

            {/* Zoom Icon */}
            <div className="image-gallery-zoom-icon group-hover:opacity-100">
              <ZoomIn className="h-5 w-5 text-gray-700 dark:text-gray-300" />
            </div>
          </div>
        )}
      </div>

      {/* Thumbnail Gallery */}
      {images.length > 1 && (
        <div className="grid grid-cols-5 gap-3">
          {images.map((image, index) => {
            const isVideoThumb = image.url.includes('.mp4') || 
                                image.url.includes('.webm') || 
                                image.url.includes('video')
            
            return (
              <button
                key={image.id}
                onClick={() => setSelectedIndex(index)}
                className={`image-gallery-thumbnail ${
                  selectedIndex === index
                    ? 'image-gallery-thumbnail-active'
                    : 'image-gallery-thumbnail-inactive'
                }`}
              >
                <img
                  src={image.thumbnail || image.url}
                  alt={image.alt || `${productName} thumbnail ${index + 1}`}
                  className="h-full w-full object-cover object-center"
                />
                
                {isVideoThumb && (
                  <div className="image-gallery-video-overlay">
                    <div className="bg-white dark:bg-gray-800 rounded-full p-2">
                      <Play className="h-4 w-4 text-gray-900 dark:text-gray-100 fill-current" />
                    </div>
                  </div>
                )}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default ImageGallery