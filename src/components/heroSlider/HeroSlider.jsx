"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import { slides } from "@data/slider";

const HeroSlider = () => {

  return (
    <Swiper
      id="hero-slider"
      pagination={{
        clickable: true
      }}
      modules={[Pagination]}
      spaceBetween={30}
      slidesPerView={"auto"}
      centeredSlides={true}
      autoplay={{
        delay: 2500,
        disableOnInteraction: false,
      }}
      speed={1000}
      loop={true}
    >
      {slides.map((slide) => (
        <SwiperSlide key={slide.id}>
          <Image
            width={1250}
            height={668}
            {...slide}
            sizes="(max-width: 1200px) 100vw, 1250px"
            priority
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default HeroSlider;