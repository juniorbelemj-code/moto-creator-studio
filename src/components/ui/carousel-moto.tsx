import React from 'react';
import useEmblaCarousel from 'embla-carousel-react';

interface CarouselMotoProps {
  images: string[];
}

export const CarouselMoto: React.FC<CarouselMotoProps> = ({ images }) => {
  const [emblaRef] = useEmblaCarousel({ loop: true });
  return (
    <div className="embla w-full max-w-2xl mx-auto" ref={emblaRef}>
      <div className="embla__container flex">
        {images.map((img, idx) => (
          <div className="embla__slide min-w-0 flex-[0_0_100%] p-2" key={idx}>
            <img
              src={img}
              alt={`Moto preview ${idx+1}`}
              className="object-contain w-full h-[380px] md:h-[500px] rounded-2xl bg-muted shadow-xl"
              onError={e => ((e.target as HTMLImageElement).style.opacity = '0.3')}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
