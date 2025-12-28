import React from 'react'
import classes from '../assets/style/Card2.module.css'
import img from '../assets/images/card-2.png'
import { Container, Row, Col } from "react-bootstrap";


const Card2 = () => {
  return (
    <>
    <div className={`${classes.main} card2`}>
        <Container className={classes.container}>
            <div className={classes.cardImage}>
                <img src={img} alt=""  className='cardimg2'/>

            </div>
            <div className={classes.cardText}>
                <p className='card2p'>Get a bank account & <br />debit card <span className='card2p1'>in five minutes.</span></p>

            </div>
        </Container>

    </div>
      
    </>
  )
}

export default Card2
