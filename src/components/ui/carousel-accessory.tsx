import React from 'react';
import useEmblaCarousel from 'embla-carousel-react';

interface CarouselAccessoryProps {
  images: string[];
}

export const CarouselAccessory: React.FC<CarouselAccessoryProps> = ({ images }) => {
  const [emblaRef] = useEmblaCarousel({ loop: true });

  return (
    <div className="embla" ref={emblaRef}>
      <div className="embla__container flex">
        {images.map((img, idx) => (
          <div className="embla__slide min-w-0 flex-[0_0_100%] p-2" key={idx}>
            <img
              src={img}
              alt={`Accessory preview ${idx+1}`}
              className="object-contain w-full h-40 rounded-lg bg-muted"
              onError={e => ((e.target as HTMLImageElement).style.opacity = '0.3')}
            />
          </div>
        ))}
      </div>
    </div>
  );
};
