"use client";

import { useRef } from "react";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { FitnessPlus, Music, Arcade } from "../icons";
import { Autoplay } from "swiper/modules";

import "swiper/css";

import { carousel } from "@data/carousel";
import style from "./carousel.module.css";

const Carousel = () => {

  return (
    <Swiper
      id="carousel-slider"
      spaceBetween={15}
      slidesPerView={"auto"}
      autoplay={{
        delay: 0,
        disableOnInteraction: true,
        pauseOnMouseEnter: false,
      }}
      modules={[Autoplay]}
      speed={6000}
      loop={true}
    >
      {carousel.map((slide) => (
        <SwiperSlide key={slide.id}>
          {slide?.type === "content" &&
            (<div className={style.slideContent} style={{ ...slide.styles }}>
              <div className={style.img}>
                <Image
                  width={196}
                  height={196}
                  src={slide.src}
                  alt={slide.alt}
                  sizes="(max-width: 768px) 114px, 196px"
                  priority
                />
              </div>
              <div className={style.title}>{slide.title}</div>
              <div className={style.badge}>
                {slide.icon === "Music" && <Music />}
                {slide.icon === "FitnessPlus" && <FitnessPlus />}
                {slide.icon === "Arcade" && <Arcade />}
              </div>
            </div>)}
          {slide?.type !== "content" && (
            <div
              className={style.slideImg}
              style={{ ...slide.styles }}
            >
              <Image
                width={417}
                height={236}
                src={slide.src}
                alt={slide.alt}
                sizes="(max-width: 768px) 238px, (max-width: 1200px) 286px, 417px"
                priority
              />
              <div className={style.titleAbsolute}>{slide.title}</div>
              <div className={style.badge}>
                {slide.icon === "Music" && <Music />}
                {slide.icon === "FitnessPlus" && <FitnessPlus />}
                {slide.icon === "Arcade" && <Arcade />}
              </div>
            </div>
          )}
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default Carousel;