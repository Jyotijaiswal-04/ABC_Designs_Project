import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

import classes from "../assets/style/Testimonal.module.css";
import { Container } from "react-bootstrap";

const Testimonial = () => {
  const testimonials = [
    {
      text:
        "Fantastic customer service. I shifted from a traditional bank to Sable [and] Sable’s customer service helped me answer all the questions that I needed to switch.",
      name: "K Oiwake",
    },
    {
      text:
        "The best bank for immigrants in the US. Thank you Sable! I have nothing but good things to say about you!",
      name: "E Berhe",
    },
    {
      text:
        "Smooth onboarding and great support. Highly recommend for newcomers.",
      name: "A Patel",
    },
  ];

  return (
    <Swiper
  modules={[Autoplay]}
  spaceBetween={30}
  slidesPerView={2}
  loop={true}
  initialSlide={0}
  autoplay={{
    delay: 3000,
    disableOnInteraction: false,
    pauseOnMouseEnter: false,
  }}
  breakpoints={{
    0: { slidesPerView: 1 },
    768: { slidesPerView: 2 },
  }}
>


    
      <Container className={classes.Test}>
        {testimonials.map((item, index) => (
        <SwiperSlide key={index}>
          <div className={classes.card}>
            <span className={classes.quote}>“</span>

            <p className={classes.text}>{item.text}</p>

            <div className={classes.author}>
              <span className={classes.line}></span>
              <p>{item.name}</p>
            </div>
          </div>
        </SwiperSlide>
      ))}
      </Container>
    </Swiper>
  );
};

export default Testimonial;
