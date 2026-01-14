"use client";
import { useEffect, useState } from 'react';
import normalStyle from './hero.module.css';
import smallStyle from "./small.module.css";
import Image from 'next/image';
import Button from '../button/Button';

const Hero = ({ data, size }) => {

  const { type, title, subtitle, imageDesktop, imageMobile, altText, buttons } = data

  let style = normalStyle;

  if (size === "small") {
    style = smallStyle;
  }

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 998);
    };
    handleResize();

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  let additionalClass = "";
  if (type === "white") {
    additionalClass = style["hero--white"];
  }

  return (
    <div className={`${style.hero} ${additionalClass}`}>
      <div className={style.hero__textContainer}>

        {title?.type === "image" ? (
          <h3 className={style.hero__titleImageContainer}>
            <Image
              src={title.image}
              alt={title.alt}
              quality={100}
              priority
              fill
              objectFit='contain'
            />
            <span className="visualhidden">{title.alt}</span>
          </h3>
        ) : (
          <h1 className={style.hero__title}>{title}</h1>
        )
        }
        <p className={style.hero__subtitle}>{subtitle}</p>
        <div className={style.hero__links}>
          {buttons.map((button, index) => (
            <Button key={index} title={button.title} type={button.type} link={button.link} />
          ))}
        </div>
      </div>
      <figure
        className={style.hero__imageContainer}
        role="img"
        aria-label="iPhone 17 Pro in cosmic orange finish, Pro Fusion camera system, 3 lenses, microphone, flash">
        {isMobile ? (
          <Image
            src={imageMobile}
            alt={altText}
            fill
            objectFit="cover"
            priority
            quality={85} />
        ) : <Image
          src={imageDesktop}
          alt={altText}
          fill
          objectFit="cover"
          priority
          quality={95} />}
      </figure>
    </div>);
}

export default Hero;