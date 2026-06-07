import React from "react"
import classes from "./footer.module.css"
import { AiFillInstagram, AiFillFacebook, AiFillTwitterCircle } from "react-icons/ai"
import { Link } from "react-router-dom"
const Footer = () => {
  return (
    <section id="faq" className={classes.container}>
      <div className={classes.wrapper}>
        <div className={classes.col}>
          <h2 className={classes.title}>Working days</h2>
          <ul className={classes.list}>
            <li>Monday - Friday</li>
            <li className={classes.workingTime}>08:00 - 22:00</li>
            <li>Saturday</li>
            <li className={classes.workingTime}>08:00 - 20:00</li>
          </ul>
        </div>
        <div className={classes.col}>
          <h2 className={classes.title}>Benefits</h2>
          <ul className={classes.list}>
            <li>Follow our page on </li>
            <li>social media and be </li>
            <li>informed about the various</li>
            <li>benefits that await you!</li>
          </ul>
        </div>
        <div className={classes.col}>
          <h2 className={classes.title}>Social Media</h2>
          <ul className={classes.iconList}>
          <li>
            <a href="https://www.instagram.com/veljko.antonic/" target="_blank" rel="noopener noreferrer">
              <AiFillInstagram /></a>
          </li>
          <li>
            <a href="https://www.facebook.com/Veljko Antonic/" target="_blank" rel="noopener noreferrer">
              <AiFillFacebook /></a>
          </li>

            <li><AiFillTwitterCircle /></li>
          </ul>
        </div>
      </div>
    </section>
  )
}
/*image from https://iconscout.com/illustrations/man */
export default Footer
