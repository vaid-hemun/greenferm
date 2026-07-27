import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade, Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

import { heroSlides } from "./heroData";
import HeroContent from "./HeroContent";
import HeroStats from "./HeroStats";

const HeroSlider = () => {
  return (
    <Swiper
      modules={[EffectFade, Autoplay, Pagination]}
      effect="fade"
      loop={true}
      speed={1200}
      autoplay={{
        delay: 5000,
        disableOnInteraction: false,
      }}
      pagination={{
        clickable: true,
      }}
      className="h-screen"
    >
      {heroSlides.map((slide) => (
        <SwiperSlide key={slide.id}>
          <section className="relative h-screen w-full">

            {/* Background Image */}

            <img
              src={slide.image}
              alt={slide.title}
              className="absolute inset-0 h-full w-full object-cover"
            />

            {/* Dark Overlay */}

            <div className="absolute inset-0 bg-black/55"></div>

            {/* Gradient */}

            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20"></div>

            {/* Hero Content */}

            <div className="relative z-20 flex h-full items-center">

              <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-10">

                <HeroContent slide={slide} />

              </div>

            </div>

            {/* Floating Stats */}

            <HeroStats />

          </section>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default HeroSlider;