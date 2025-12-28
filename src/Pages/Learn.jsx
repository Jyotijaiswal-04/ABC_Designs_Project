import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import classes from "../assets/style/Learn.module.css";
import Sable1 from "../assets/images/sable-1.png";
import Sable2 from "../assets/images/sable-2.png";
import { TiTick } from "react-icons/ti";
import { CiLock } from "react-icons/ci";

const Learn = () => {
  return (
    <div>
      <div className={`${classes.main} Learn`}>
        <div className={`${classes.compare} compareSable`}>
          <p>Compare Sable</p>
          <p>.</p>
          <p>Compare Sable</p>
        </div>
        <Container>
          <div className={classes.cardWrap}>
            <div className={classes.card}>
              <img src={Sable2} alt="img" className="sableimg1" />
              <p className="sabletxt">
                Sable Secured <br /> Credit & Debit Card
              </p>
            </div>
            <div className={classes.card}>
              <img src={Sable1} alt="img" className="sableimg2" />
              <p className="sabletxt2">
                Sable Debit <br />
                Card
              </p>
            </div>
          </div>

          <div className={classes.table}>
            <div className={`${classes.tableRow} tabRow1`}>
              <p className={classes.colText}>
                No monthly fees or minimum balance
              </p>
              <p className={classes.colIcon}>
                <TiTick />
              </p>
              <p className={classes.colIcon}>
                <TiTick />
              </p>
            </div>

            <div className={`${classes.tableRow} tabRow2`}>
              <p className={classes.colText}>
                Deposits FDIC insured up to $250,000
              </p>
              <p className={classes.colIcon}>
                <TiTick />
              </p>
              <p className={classes.colIcon}>
                <TiTick />
              </p>
            </div>

            <div className={`${classes.tableRow} tabRow3`}>
              <p className={classes.colText}>Rewards, cash back & card perks</p>
              <p className={classes.colIcon}>
                <TiTick />
              </p>
              <p className={classes.colIcon}>
                <TiTick />
              </p>
            </div>

            <div className={`${classes.tableRow} tabRow4`}>
              <p className={classes.colText}>
                Send checks & transfer money for free
              </p>
              <p className={classes.colIcon}>
                <TiTick />
              </p>
              <p className={classes.colIcon}>
                <TiTick />
              </p>
            </div>

            <div className={`${classes.tableRow} tabRow5`}>
              <p className={classes.colText}>Build credit history from Day 1</p>
              <p className={classes.colIcon}>
                <TiTick />
              </p>
              <p className={classes.colIcon}>
                <CiLock />
              </p>
            </div>

            <div className={`${classes.tableRow} tabRow6`}>
              <p className={classes.colText}>
                No credit check required for sign up
              </p>
              <p className={classes.colIcon}>
                <TiTick />
              </p>
              <p className={classes.colIcon}>
                <CiLock />
              </p>
            </div>

            <div className={`${classes.tableRow} ${classes.lastRow} tabRow7 `}>
              <p className={classes.colText}>Cost per year</p>
              <p className={classes.price}>
                $0 <span>/year</span>
              </p>
              <p className={classes.price}>
                $0 <span>/year</span>
              </p>
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
};

export default Learn;
