"use client"
import React, {useEffect, useState} from "react"

export interface CarouselProps {images: string[]}

const Carousel: React.FC<CarouselProps> = ({images}) => {
    const [index, setIndex] = useState(0)

useEffect (() => {
    const interval = setInterval(() => {
        if(index == images.length - 1) {
            setIndex(0)
        } else {
            setIndex(index + 1)
        }
    }, 2500)
    return () => clearInterval(interval)
}, [index, images.length])

return (
  <div className="relative w-full h-72 overflow-hidden mb-38 mt-32">
    {images.map((img, i) => (
      <img
        key={i}
        src={img}
        className={`absolute inset-0 w-full h-full object-cover ${
          i === index ? "opacity-100" : "opacity-0"
        }`}
      />
    ))}
  </div>
)
}

export default Carousel
