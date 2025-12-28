import React from 'react'
import classes from '../assets/style/Card.module.css'
import img from '../assets/images/card-1.png'

const Card = () => {
  return (
    <>
      <div className={`${classes.main} section3`}>
    <div className={classes.cardImage}>
        <img src={img} alt="img" />
    </div>
      </div>
     
    </>
    
      
  )
}

export default Card
