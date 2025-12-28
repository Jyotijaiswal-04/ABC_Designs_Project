import React from "react";
import { Container, Row, Col } from "react-bootstrap";

import classes from "../assets/style/Home.module.css";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import SplitText from "gsap/SplitText";


const Home = () => {
  gsap.registerPlugin(SplitText);
   const textRef = useRef(null);
   const spanRef = useRef(null);
useEffect(() => {
  const split = new SplitText(textRef.current, {
    type: "words",
  });
  const tl = gsap.timeline();
  tl.from(split.words, {
      y: 70,
      opacity: 0,
      rotateX: 65,
      filter: "blur(10px)",
      duration: 1,
      stagger: 0.06,
      ease: "expo.out",
    });
    tl.from(
      spanRef.current,
      {
        y: 40,
        opacity: 0,
        scale: 0.9,
        textShadow: "0px 0px 20px rgba(255,215,0,0)",
        duration: 0.6,
        ease: "power4.out",
      },
      "-=0.4" // overlap with main text
    ) .to(spanRef.current, {
        textShadow: "0px 0px 25px rgba(255,215,0,0.9)",
        duration: 0.4,
        yoyo: true,
        repeat: 1,
      });

  return () => split.revert();
}, []);


  return (
    <>
  
      <Container className={classes.container}>
        <div className={classes.Wrapper}>
          <p  ref={textRef}>
            The Fastest, most Premium path to <span ref={spanRef} className="highlight">finacial freedom</span>
          </p>

          <button className={`${classes.homeBtn} homebtn1`}>Explore</button>

          
        </div>
        <div className={classes.text}>
          <h1 className="txt">FDIC</h1>
          <p className="txt">
            Banking services provided by Coastal Community Bank, Member FDIC,
            pursuant to license by Mastercard International Inc.
          </p>
        </div>
      </Container>

    

    </>
  );
};

export default Home;
