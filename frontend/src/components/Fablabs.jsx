import React from 'react';
import NavBar from './NavBar';
import Footer from './Footer';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './css/Fablabs.css'

const Fablabs = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  const fadeInLeft = {
    initial: { opacity: 0, x: -60 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.8, ease: "easeOut", delay: 0.2 }
  };

  const fadeInRight = {
    initial: { opacity: 0, x: 60 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.8, ease: "easeOut", delay: 0.4 }
  };

  const scaleIn = {
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.6, ease: "easeOut", delay: 0.6 }
  };

  return (
    <div>
      <NavBar/>
   
      <div className="Fablab-page">
        <motion.div className="header" {...fadeInUp}>
          <h1>Fablabs</h1>
        </motion.div>
        
        <div className="Fab-container">
          <motion.div className="Fab-text-section" {...fadeInLeft}>
            <div className="Fab-text-subsection">
              <motion.h6 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                Our Lab
              </motion.h6>
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                We are Built for Business — Explore the Space Today!
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
              >
                Introducing our advanced Fab Lab, a vibrant workshop equipped with top-notch digital fabrication tools like 3D printers and CNC machines.
                Additionally, we offer facilities for PCB designing, IoT, drones, and GPU servers.
                This comprehensive suite empowers entrepreneurs and innovators to rapidly prototype and refine their ideas, 
                fostering collaboration and driving technological progress for a promising future.
              </motion.p>
              <Link to="/coworking-space">
                <motion.button className="Fab-join-button" {...scaleIn}>
                  JOIN US NOW
                </motion.button>
              </Link>
            </div>
          </motion.div>
        
          <motion.div className="Fab-image-section" {...fadeInRight}>
            <div className="image-overlay"></div>
          </motion.div>
        </div>
      </div>
      
      <Footer/>
    </div>
  );
};

export default Fablabs;