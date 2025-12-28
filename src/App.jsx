import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Routes, Route } from "react-router-dom";
import Header from "./Components/Header";
import Home from "./Pages/Home";
import Credit from "./Pages/Credit";
import Card from "./Pages/Card";
import Card2 from "./Pages/Card2";
import AppSection from "./Pages/AppSection";
import LandingFooter from "./Components/LandingFooter";
import Learn from "./Pages/Learn";
import Testimonial from "./Pages/Testimonal";
import HeroCard from "./Components/HeroCard";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { ScrollTrigger } from "gsap/ScrollTrigger";

const App = () => {
  // gsap.registerPlugin(useGSAP)
  gsap.registerPlugin(ScrollTrigger);
  useGSAP(() => {
    let tl_1 = gsap.timeline();
    let tl_2 = gsap.timeline({
      scrollTrigger: {
        trigger: ".section2",
        start: "top center",
        toggleActions: "play none none none",
      },
    });
    let tl_3 = gsap.timeline({
      scrollTrigger: {
        trigger: ".section3",
        start: "top center",
        toggleActions: "play none none none",
      },
    });
    let tl_4 = gsap.timeline({
      scrollTrigger: {
        trigger: ".card2",
        start: "top center",
        toggleActions: "play none none none",
      },
    });
    let tl_5 = gsap.timeline({
      scrollTrigger: {
        trigger: ".App",
        start: "top center",
        toggleActions: "play none none none",
      },
    });
    let tl_6 = gsap.timeline({
      scrollTrigger: {
        trigger: ".Learn",
        start: "top center",
        toggleActions: "play none none none",
      },
    });
    let tl_7 = gsap.timeline({
      scrollTrigger: {
        trigger: ".HeroCard",
        start: "top center",
        toggleActions: "play none none none",
      },
    });
    let tl_8 = gsap.timeline({
      scrollTrigger: {
        trigger: ".Footer",
        start: "top center",
        toggleActions: "play none none none",
      },
    });
    // homepage
    tl_1.to(".Nav", { yPercent: 100, duration: 1 });
    tl_1.from(".txt", { x: 100, opacity: 0, duration: 1 });
    tl_1.from(" .homebtn1", { yPercent: 80, opacity: 0, duration: 1 });

    // creditpage
    tl_2.from(".txt1", { x: -200, opacity: 0, duration: 1 });
    tl_2.from(".sm-text", { y: 50, duration: 0.5 });
    tl_2.from(".txt2", { x: 200, opacity: 0, duration: 1 });
    tl_2.from(".sm-text1", { y: 50, duration: 0.5 });
    tl_2.from(".icon", { y: 30, opacity: 0, duration: 0.5 });
    tl_2.from(".imgphone", {
      scale: 0.7,
      transformOrigin: "center center",
      rotation: -20,
      duration: 1,
      ease: "power2.out",
    });

    // card
    tl_3.from(".section3 img", {
      y: 100,
      scale: 0.6,
      opacity: 0,
      rotation: -10,
      skewY: 5,
      duration: 1,
      ease: "back.out(1.7)",
    });

    // card2
    tl_4.from(".cardimg2", {
      y: 60,
      scale: 0.7,
      rotation: -5,
      opacity: 0,
      duration: 1,
      ease: "back.out(1.7)",
    });
    tl_4.from(".card2p", {
      x: 100,
      opacity: 0,
      duration: 0.8,
      ease: "power2.out",
      delay: 0.2,
    });
    tl_4.from(".card2p1", {
      scale: 0,
      opacity: 0,
      duration: 0.6,
      delay: 0.5,
      ease: "back.out(1.5)",
    });

    //App
    tl_5.from(".appText1", {
      x: -100,
      opacity: 0,
      duration: 0.8,
      ease: "power2.out",
    });
    tl_5.from(
      ".appText2",
      { x: -100, opacity: 0, duration: 0.8, ease: "power2.out" },
      "-=0.4"
    );
    tl_5.from(
      ".appText3",
      { x: -100, opacity: 0, duration: 0.8, ease: "power2.out" },
      "-=0.4"
    );
    tl_5.from(
      ".appImg1",
      {
        y: 50,
        scale: 0.7,
        opacity: 0,
        rotation: -5,
        duration: 0.6,
        ease: "back.out(1.7)",
      },
      "-=0.4"
    );
    tl_5.from(
      ".appImg2",
      {
        y: 50,
        scale: 0.7,
        opacity: 0,
        rotation: -5,
        duration: 0.6,
        ease: "back.out(1.7)",
      },
      "-=0.4"
    );
    tl_5.from(
      ".appImg3",
      {
        y: 50,
        scale: 0.7,
        opacity: 0,
        rotation: -5,
        duration: 0.6,
        ease: "back.out(1.7)",
      },
      "-=0.4"
    );
    tl_5.from(
      ".appImg4",
      {
        y: 50,
        scale: 0.7,
        opacity: 0,
        rotation: -5,
        duration: 0.6,
        ease: "back.out(1.7)",
      },
      "-=0.4"
    );
    tl_5.from(
      ".appImg5",
      {
        y: 50,
        scale: 0.7,
        opacity: 0,
        rotation: -5,
        duration: 0.6,
        ease: "back.out(1.7)",
      },
      "-=0.4"
    );
    tl_5.from(
      ".appImg6",
      {
        y: 50,
        scale: 0.7,
        opacity: 0,
        rotation: -5,
        duration: 0.6,
        ease: "back.out(1.7)",
      },
      "-=0.4"
    );
    tl_6.from(".compareSable",{y: -50,
      opacity: 0,
      duration: 1,
      ease: "power2.out"})
    tl_6.from(".sableimg1",{x: -100, opacity: 0, scale: 0.8, duration: 0.8, ease: "back.out(1.5)"})
    tl_6.from(".sableimg2",{x: -100, opacity: 0, scale: 0.8, duration: 0.8, ease: "back.out(1.5)"})
    tl_6.from(".sabletxt",{x: 200, opacity: 0, duration: 1})
    tl_6.from(".sabletxt2",{x: 200, opacity: 0, duration: 1})
    tl_6.from(".tabRow1",{ y: 50, opacity: 0, duration: 0.5, ease: "power2.out" })
    tl_6.from(".tabRow2", { y: 50, opacity: 0, duration: 0., ease: "power2.out" }, "-=0.3")
    tl_6.from(".tabRow3", { y: 50, opacity: 0, duration: 0.5, ease: "power2.out" }, "-=0.3")
    tl_6.from(".tabRow4", { y: 50, opacity: 0, duration: 0.5, ease: "power2.out" }, "-=0.3")
    tl_6.from(".tabRow5", { y: 50, opacity: 0, duration: 0.5, ease: "power2.out" }, "-=0.3")
    tl_6.from(".tabRow6", { y: 50, opacity: 0, duration: 0.5, ease: "power2.out" }, "-=0.3")
    tl_6.from(".tabRow7", { y: 50, opacity: 0, duration: 0.5, ease: "power2.out" }, "-=0.3")

  
  // heroCard
  tl_7.from(".cardImage",{y:50, scale: 1.1,opacity:0,duration:1.2,ease: "power2.out",})

  // landing footer
  tl_8.from(".Footer",{ y: 50,
      opacity: 0,
      duration: 1,
      ease: "power2.out",})


  tl_8.from(".Link",{y: 50,
      opacity: 0,
      duration: 1,
      ease: "power2.out",})
  tl_8.from(".Contact",{y: 50,
      opacity: 0,
      duration: 1,
      delay: 0.2,
      ease: "power2.out",})
  tl_8.from(".Logo",{ y: 50,
      opacity: 0,
      duration: 1,
      delay: 0.4,
      ease: "power2.out",})
  tl_8.from(".footerIcon",{scale: 0,
      opacity: 0,
      duration: 0.6,
      ease: "back.out(1.7)",
      stagger: 0.2,})
  tl_8.from(".Bottom",{y: 30,
      opacity: 0,
      duration: 1,
      ease: "power2.out",})

    });
  return (
    <div>
      <Header />
      <Home />
      <Credit />
      <Card />
      <Card2 />
      <AppSection />
      <Learn />
      <Testimonial />
      <HeroCard />
      <LandingFooter />
    </div>
  );
};

export default App;
