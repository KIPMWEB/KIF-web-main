import React from 'react';
import { motion } from 'framer-motion';
import Video from '../assets/intro_kipm.mp4';
import Sale from './Sale';
import NavBar from './NavBar';
import Footer from './Footer';
import { Link } from 'react-router-dom';
import Img from '../assets/landing_pic2.jpeg'
import Img1 from '../assets/landing_pic1.jpeg'
function Scroll() {
  return (
    <div>
      <NavBar/>
      <motion.div 
        id="page1" 
        className="bg-video-container"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <video autoPlay loop muted className="bg-vid">
          <source src={Video} type="video/mp4" />
        </video>
        <motion.div 
          className="content"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <h1></h1>
          <motion.span 
            className="text first-text"
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <h2 className='video-heading'></h2>
          </motion.span>
          <motion.span 
            className="text second-text"
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            <h2 className='video-heading'></h2>
            <Link to="/coworking-space" > </Link>
          </motion.span>
          <p></p>
        </motion.div>
      </motion.div>

<motion.div 
  className="business-bg-section"
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
>
  <motion.div 
    className="ad-container"
    initial={{ y: 100 }}
    whileInView={{ y: 0 }}
    transition={{ duration: 0.8, delay: 0.2 }}
    viewport={{ once: true }}
  >
    <motion.div 
      className="text-section"
      initial={{ x: -50, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      viewport={{ once: true }}
    >
      <div className="text-subsection">
            <motion.h1
              initial={{ opacity: 0, y: -50, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
            >
              We are Built for Business — Explore the Space Today!
            </motion.h1>
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
        >
          KIF stands at the epicentre of innovation, connecting startups, corporates, academia, investors. Its impact is forging new paths and leaving a bold footprint in what we define as "disruptive innovation".
        </motion.p>
        <Link to="/coworking-space">
          <motion.button 
            className="join-button"
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3, delay: 1 }}
            viewport={{ once: true }}
          >
            JOIN US NOW
          </motion.button>
        </Link>
      </div>
    </motion.div>
    <motion.div 
      className="image-container"
      initial={{ x: 50, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      viewport={{ once: true }}
    >
      <img src={Img} alt="Office Setup" />
    </motion.div>
  </motion.div>

  <motion.div 
    className="container-sale"
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    transition={{ duration: 0.8 }}
    viewport={{ once: true }}
  >
    <motion.div 
      className="image-container"
      initial={{ x: -50, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      viewport={{ once: true }}
    >
      <img src={Img1} alt="Office Setup" />
    </motion.div>
    <motion.div 
      className="content"
      initial={{ x: 50, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      viewport={{ once: true }}
    >
      <motion.h1
              initial={{ opacity: 0, y: -50, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
            >
              Everything You Need to Get Started
            </motion.h1>
      <motion.p
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        viewport={{ once: true }}
      >
        Are you an aspiring entrepreneur? You've come to the right place.
        We foster intrapreneurship and serve as a gateway for startups through our state-of-the-art initiatives.
      </motion.p>
      <motion.ol
        initial={{ y: 30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        viewport={{ once: true }}
      >
        {['Reception', 'Meeting Room', 'Conference Room', 'Private Offices', 'Co-working Spaces', 'Fabrication Lab', 'Cafeteria'].map((item, index) => (
          <motion.li
            key={item}
            initial={{ x: 20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.4, delay: 1 + (index * 0.1) }}
            viewport={{ once: true }}
          >
            {item}
          </motion.li>
        ))}
      </motion.ol>
    </motion.div>
  </motion.div>
</motion.div>

      
      <Footer/>
    </div>
  );
}

export default Scroll;