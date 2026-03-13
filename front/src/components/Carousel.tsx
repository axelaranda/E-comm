"use client"
import React from "react"

export interface CarouselProps {
  images: string[]
}

const Carousel: React.FC<CarouselProps> = ({ images }) => {
  return (
    <div className="mt-36 mb-44">
    <div className="w-full overflow-hidden">
      <div className="flex whitespace-nowrap animate-[scroll_30s_linear_infinite]">

        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            className="h-64 w-auto object-cover"
          />
        ))}

        {images.map((img, i) => (
          <img
            key={`dup-${i}`}
            src={img}
            className="h-64 w-auto object-cover"
          />
        ))}

      </div>
    </div>
    </div>
  )
}

export default Carousel
