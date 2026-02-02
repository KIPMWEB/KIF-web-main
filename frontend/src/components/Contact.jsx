import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './css/Contact.css';
import NavBar from './NavBar';
import Footer from './Footer';
import '@fortawesome/fontawesome-free/css/all.min.css';

const Contact = () => {
  // --- NEW: FORM SUBMISSION LOGIC ---
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");
    
    const formData = new FormData(e.target);

    try {
      const response = await fetch("https://formbold.com/s/3KmXy", {
        method: "POST",
        body: formData,
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        setStatus("Success! Your message has been sent.");
        e.target.reset();
      } else {
        setStatus("Submission failed. Please try again.");
      }
    } catch (error) {
      setStatus("Network error. Please check your connection.");
    }
  };

  // --- PREVIOUS DEVELOPER'S ANIMATION VARIANTS (UNTOUCHED) ---
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        duration: 0.8
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const fadeInVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 1,
        ease: "easeOut"
      }
    }
  };

  const scaleVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const iconVariants = {
    hidden: { opacity: 0, rotateY: -90 },
    visible: {
      opacity: 1,
      rotateY: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <>
      <NavBar/>
      
      <motion.div 
        className="about-page"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <motion.div 
          className="header"
          variants={itemVariants}
        >
          <h1>Contact</h1>
        </motion.div>

        <motion.div 
          className="contact-container"
          variants={containerVariants}
        >
          <motion.div 
            className="contact-image-section"
            variants={scaleVariants}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          />
          
          <motion.div 
            className="contact-text-section"
            variants={fadeInVariants}
          >
            <div className="contact-text-subsection">
              <motion.h6
                variants={itemVariants}
                whileHover={{ color: "#4a90e2", transition: { duration: 0.3 } }}
              >
                Have Questions? Get in Touch!
              </motion.h6>
              <br/>
              <motion.h6
                variants={itemVariants}
                whileHover={{ color: "#4a90e2", transition: { duration: 0.3 } }}
              >
                We are Built for Business — Explore the Space Today!
              </motion.h6>
              <motion.p
                variants={itemVariants}
              >
                Cultivating Sustainable Futures, Igniting Innovation - A Catalyst for Entrepreneurial Transformation and Global Well-being.
              </motion.p>

              {/* --- NEW: INTEGRATED FORM --- */}
              <motion.form 
                onSubmit={handleSubmit}
                className="contact-form"
                variants={itemVariants}
              >
                <div className="form-group">
                  <input type="text" name="name" placeholder="Full Name" required />
                </div>
                <div className="form-group">
                  <input type="email" name="email" placeholder="Email Address" required />
                </div>
                <div className="form-group">
                  <textarea name="message" placeholder="Your Message" rows="4" required></textarea>
                </div>
                
                <motion.button 
                  type="submit" 
                  className="submit-btn"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Send Details
                </motion.button>

                {status && <p className="submission-status">{status}</p>}
              </motion.form>
              
              <motion.div 
                className="contact-info"
                variants={containerVariants}
              >
                <motion.div 
                  className="info-item"
                  variants={iconVariants}
                  whileHover={{ 
                    scale: 1.05,
                    backgroundColor: "rgba(74, 144, 226, 0.1)",
                    borderRadius: "8px",
                    padding: "10px",
                    transition: { duration: 0.3 }
                  }}
                >
                  <motion.i 
                    className="fas fa-map-marker-alt"
                    whileHover={{ 
                      color: "#4a90e2",
                      rotate: 360,
                      transition: { duration: 0.5 }
                    }}
                  ></motion.i>
                  <p>KIPM Technical Campus</p>
                </motion.div>
                
                <motion.div 
                  className="info-item"
                  variants={iconVariants}
                  whileHover={{ 
                    scale: 1.05,
                    backgroundColor: "rgba(74, 144, 226, 0.1)",
                    borderRadius: "8px",
                    padding: "10px",
                    transition: { duration: 0.3 }
                  }}
                >
                  <motion.i 
                    className="fas fa-phone"
                    whileHover={{ 
                      color: "#4a90e2",
                      rotate: [0, -10, 10, 0],
                      transition: { duration: 0.5 }
                    }}
                  ></motion.i>
                  <p>+91-8400534742</p>
                </motion.div>
                
                <motion.div 
                  className="info-item"
                  variants={iconVariants}
                  whileHover={{ 
                    scale: 1.05,
                    backgroundColor: "rgba(74, 144, 226, 0.1)",
                    borderRadius: "8px",
                    padding: "10px",
                    transition: { duration: 0.3 }
                  }}
                >
                  <motion.i 
                    className="fas fa-envelope"
                    whileHover={{ 
                      color: "#4a90e2",
                      y: [-2, 0, -2, 0],
                      transition: { duration: 0.5 }
                    }}
                  ></motion.i>
                  <p>kipminnovatorsfoundation@gmail.com</p>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        <motion.iframe 
          style={{ width: '100%', height: '400px', border: '0', padding: '0' }} 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3563.1023216334397!2d83.26767097539009!3d26.7411106767499!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399147484fce688b%3A0x81196201753b1789!2sKIPM-College%20of%20Engineering%20and%20Technology!5e0!3m2!1sen!2sin!4v1716710607641!5m2!1sen!2sin" 
          allowFullScreen 
          loading="lazy"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          whileHover={{ scale: 1.01 }}
        />
      </motion.div>
      
      <Footer/>
    </>
  );
};

export default Contact;