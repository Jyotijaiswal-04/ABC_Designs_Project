import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  FaTwitter,
  FaFacebook,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";
import classes from "../assets/style/Footer.module.css";

const LandingFooter = () => {
  return (
    <footer className={classes.main}>
      <Container className={classes.Top}>

    
        <Row className="align-items-start  Footer">
         
          <Col xs={12} md={4}>
            <div className={`${classes.links} Link`}>
              <h5>Sable Credit</h5>
              <p>Sable One Credit</p>
              <p>
                Credit Score <span>Coming Soon</span>
              </p>

              <h5 className="mt-3">Sable Debit</h5>
              <p>App</p>
              <p>Learn</p>
              <p>About Sable</p>
            </div>
          </Col>

         
          <Col xs={12} md={4}>
            <div className={`${classes.contact} Contact`}>
              <h5>Contact</h5>
              <p>Email: help@sablecard.com</p>
              <p>Location: New York, NY</p>
            </div>
          </Col>

         
          <Col xs={12} md={4} className="text-md-end text-start Logo">
            <h1 className={classes.logo}>Sable.</h1>
          </Col>
        </Row>

    
        <div className={`${classes.social} footerIcon`}>
          <FaInstagram />
          <FaTwitter />
          <FaFacebook />
          <FaYoutube />
        </div>

        <hr className={classes.divider} />

        
        <div className={`${classes.bottom} Bottom`}>
          <p>Privacy policy | Terms and conditions</p>
          <p>*Banking services provided by Coastal Community Bank, Member FDIC, pursuant to license by Mastercard International Inc.
        Sable account is FDIC-insured up to $250,000 per depositor through Coastal Community Bank, Member FDIC.
        **If you are not a U.S. citizen, you can apply with your passport and U.S. Visa. Please note: you must submit an SSN once you receive one. If you are a U.S. citizen, SSN is required to open a bank account.
        *** Double cashback bonus (through 12/2022)</p>
        <p>This benefit is provided by MasterCard. Benefits are subject to terms, conditions and limitations, including limitations on the amount of coverage. Please see the terms and conditions.</p>
          <p>© Sable Money Inc, all rights reserved.</p>
        </div>

      </Container>
    </footer>
  );
};

export default LandingFooter;
