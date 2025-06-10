'use client'

import { AspectRatio } from '@/components/ui/aspect-ratio'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import Image from 'next/image'
import Autoplay from 'embla-carousel-autoplay'
import * as React from 'react'

//TODO: create proper ads store in database

export function HomeHeaderAds({
  className,
  ads,
}: {
  className?: string
  ads: {
    id: number
    title: string
    image: string
  }[]
}) {
  const plugin = React.useRef(
    Autoplay({ delay: 4000, stopOnInteraction: false }),
  )

  return (
    <Carousel
      opts={{
        align: 'start',
        loop: true,
      }}
      className={className}
      plugins={[plugin.current]}
    >
      <CarouselContent>
        {ads.map((dt) => (
          <CarouselItem key={dt.id} className="lg:basis-1/2">
            <AspectRatio ratio={5 / 2}>
              <Image
                src={dt.image}
                alt={dt.title}
                fill
                className="rounded-md object-cover"
              />
            </AspectRatio>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="hidden lg:flex" />
      <CarouselNext className="hidden lg:flex" />
    </Carousel>
  )
}
