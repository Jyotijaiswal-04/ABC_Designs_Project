import React from 'react'
import { Container, Row, Col } from "react-bootstrap";
import classes from '../assets/style/AppSection.module.css'
import Foods from '../assets/images/Foods.png'
import Netflix from '../assets/images/Netfix.png'
import Spotify from '../assets/images/spotify.png'
import UberEats from '../assets/images/UberEats.png'
import Amazone from '../assets/images/amazon.png'
import Uber from '../assets/images/Uber.png'
const AppSection = () => {
  return (
    <>
    <div className={classes.main}>
        <Container className='App'>
            <Row className='pt-5'>
                <Col xs={12} lg={6}>
                <div className={classes.AppText}>
                    <div className={`${classes.text1} appText1`}>
                        <hr />
                        <h1>Earn 2% cash back on favorite brands</h1>
                        <p>Earn 2%1 cash back on favorite brands, 1%1 cashback on all purchases, and a 2x cashback match in your first year! Get premium benefits and much more.</p>
                        <hr />
                    </div>
                    <div className={`${classes.text2} appText2`}>
                        
                        <h1>Moving to the U.S.? No SSN required</h1>
                        <p>Start building credit before you even enter the country. Sign up with your international address, passport & visa instead**.</p>
                        <hr />
                    </div>
                    <div className={`${classes.text2} appText3`}>
                        
                        <h1>Get help from a real person</h1>
                        <p>When you've got questions about your finances, get multilingual customer support anytime you need from direct in-app chat, email, phone, and our site FAQs.</p>
                        <hr />
                    </div>

                </div>
                </Col>
                <Col xs={12} lg={6}>
                <div className={classes.AppWrap}>
                    <div className={classes.AppImg}>
                        <div className={classes.img}><img src={Foods} alt="img" className='appImg1' /></div>
                        <div className={classes.img}><img src={Netflix} alt="img" className='appImg2'/></div>

                    </div>
                    <div className={classes.AppImg}>
                        <div className={classes.img}><img src={Spotify} alt="img" className='appImg3'/></div>
                        <div className={classes.img}><img src={UberEats} alt="img" className='appImg4' /></div>

                    </div>
                    <div className={classes.AppImg}>
                        <div className={classes.img}><img src={Amazone} alt="img" className='appImg5'/></div>
                        <div className={classes.img}><img src={Uber} alt="img" className='appImg6'/></div>

                    </div>

                </div>
                </Col>
            </Row>
        </Container>

    </div>
    
    </>
  )
}

export default AppSection
