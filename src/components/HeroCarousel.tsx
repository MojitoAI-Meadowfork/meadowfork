import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import heroSalad1 from '@/assets/hero-salad-1.jpg';
import heroSalad2 from '@/assets/hero-salad-2.jpg';
import heroSalad3 from '@/assets/hero-salad-3.jpg';

const slides = [
  {
    image: heroSalad1,
    tag: 'A SEASONAL FAVORITE',
    title: 'Golden Harvest',
    cta: 'ORDER NOW'
  },
  {
    image: heroSalad2,
    tag: 'FRESH FROM THE FIELD',
    title: 'Meadow Mix',
    cta: 'ORDER NOW'
  },
  {
    image: heroSalad3,
    tag: 'CHEF\'S SPECIAL',
    title: 'Sunset Bowl',
    cta: 'ORDER NOW'
  }
];

const HeroCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        </div>
      ))}

      <div className="absolute bottom-12 sm:bottom-20 left-6 sm:left-12 z-10 text-white px-4 sm:px-0">
        <p className="text-xs sm:text-sm tracking-widest mb-2 uppercase">
          {slides[currentSlide].tag}
        </p>
        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light mb-6 sm:mb-8 tracking-tight">
          {slides[currentSlide].title}
        </h2>
        <Link to="/order">
          <button className="bg-hero-lime text-foreground px-8 sm:px-10 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm uppercase tracking-wide hover:opacity-90 transition-opacity">
            {slides[currentSlide].cta}
          </button>
        </Link>
      </div>

      <div className="absolute top-16 sm:top-20 right-4 sm:right-8 z-10 flex gap-2 sm:gap-3">
        <button
          onClick={prevSlide}
          className="bg-hero-lime hover:opacity-90 transition-opacity p-2 sm:p-3 rounded-full"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-foreground" />
        </button>
        <button
          onClick={nextSlide}
          className="bg-hero-lime hover:opacity-90 transition-opacity p-2 sm:p-3 rounded-full"
          aria-label="Next slide"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-foreground" />
        </button>
      </div>
    </section>
  );
};

export default HeroCarousel;
