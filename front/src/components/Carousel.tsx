"use client"
import React from "react"

export interface CarouselProps {
  images: string[]
}

const Carousel: React.FC<CarouselProps> = ({ images }) => {
  const duplicated = [...images, ...images]

  return (
    <div className="mt-36 mb-44 w-full overflow-hidden">
      <div className="flex w-max
      animate-[scroll_35s_linear_infinite] 
      sm:animate-[scroll_40s_linear_infinite] 
      md:animate-[scroll_45s_linear_infinite] 
      lg:animate-[scroll_50s_linear_infinite]
      hover:[animation-play-state:paused]">

        {duplicated.map((img, i) => (
          <img
            key={i}
            src={img}
            className="h-64 w-auto object-cover flex-shrink-0"
          />
        ))}
      </div>
    </div>
  )
}

export default Carousel
