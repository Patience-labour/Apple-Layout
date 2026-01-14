import Nav from "@components/nav/Nav";
import Hero from "@/components/hero/Hero";
import { heroes } from "@data/heroes";
import { promos } from "@data/promos";
import HeroSlider from "@components/heroSlider/HeroSlider";
import Carousel from "@components/carousel/Carousel";

export default function Home() {

  return (
    <>
      <Nav />
      <section className="section-hero">
        {heroes.map((hero, index) => (
          <Hero data={hero} key={index} />
        ))}
      </section>
      <section className="section-promo">
        {promos.map((promo, index) => (
          <Hero data={promo} key={index} size="small" />
        ))}
      </section>
      <section className="section-hero-slider">
        <HeroSlider />
      </section>
      <section className="section-carousel">
        <Carousel />
      </section>
    </>
  );
}
