import React from 'react'
import { Container, Row, Col } from "react-bootstrap";

import classes from "../assets/style/Credit.module.css";
import { FaFile } from "react-icons/fa6";
import { TbCircleKeyFilled } from "react-icons/tb";
import { AiFillTrophy } from "react-icons/ai";
import { FiGlobe } from "react-icons/fi";
import img from '../assets/images/phone.png'





const Credit = () => {
  return (
    <>
    <div className={`${classes.main} `}>
    <Container className={`${classes.container} section2`}>
        <div className={classes.Wrapper}>
            <p className={classes.title}>400,000 ACCOUNTS & COUNTING</p>
            <p className={classes.text1}>No hidden fees. No credit checks.</p>
            <p className={classes.text2}> No more barriers to building credit.</p>

        </div>
        <div className={classes.CardWrap}>
            <Row className='mt-5 '>
                <Col xs={12} lg={6}>
                <div className={`${classes.card1} txt1`}>
                <div className={classes.icon}><FaFile /></div>  
                <h4>Get a secured credit card and bank account in 5 minutes.</h4>
                <p className='sm-text'>No credit history, credit check, or minimum deposit required.</p>  

                </div>

                </Col>
                <Col xs={12} lg={6}>
                <div className={`${classes.card2} txt2`}>
                <div className={classes.icon}><TbCircleKeyFilled /></div>  
                <h4>Build your U.S. credit</h4>
                <p className='sm-text1'>We believe in forming positive habits. Build your U.S. credit with Sable</p>  

                </div>

                </Col>
            </Row>
            <Row className='mt-5 '>
                <Col xs={12} lg={6}>
                <div className={`${classes.card1} txt1`}>
                <div className={classes.icon}><AiFillTrophy /></div>  
                <h4>The only premium card for building credit.</h4>
                <p className='sm-text'>2% unlimited cash back on your favorite brands, 2X first year cash back match, premium benefits and more!</p>  

                </div>

                </Col>
                <Col xs={12} lg={6}>
                <div className={`${classes.card2} txt2`}>
                <div className={classes.icon}><FiGlobe /></div>  
                <h4>Bank like a global citizen with Sable.</h4>
                <p className='sm-text1'>Start building credit before you even enter the country. Non-U.S. citizens can apply with their passport and visa.</p>  

                </div>

                </Col>
            </Row>

            <div className={classes.img}>
                <img src={img} alt="img" className='imgphone'/>

            </div>
            <hr className={classes.line} />
            <div className={`${classes.textName} ftxt`}>
                <h1 className='icon'>Yahoo! </h1>
                <h1 className='icon'>Bloomberg</h1>
                <h1 className={`${classes.p} icon`}>BUSINESS <br /> INSIDER</h1>
                <h1 className='icon'>Forb</h1>

            </div>

        </div>




    </Container>
    </div>
      
    </>
  )
}

export default Credit
