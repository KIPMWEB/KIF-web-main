import React from 'react';
import NavBar from './NavBar';
import Footer from './Footer';
import './css/Aboutpage.css';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const directors = [
  {
    id: 1,
    name: 'Er. R. D. Singh',
    image: '/images/Director1(1)(1).png', // Path to director's image
    description: `He is a forward-thinking leader deeply committed to nurturing innovation and entrepreneurship through the KIPM Innovators Foundation - An incubation center at KIPM Technical Campus.

    With a profound understanding of the transformative power of incubation centers, he has spearheaded initiatives to create a dynamic ecosystem where aspiring entrepreneurs and established companies can thrive.

    Under his guidance, the KIPM Innovators Foundation has emerged as a beacon of innovation, providing aspiring entrepreneurs with the resources, mentorship, and networking opportunities they need to bring their ideas to life.

    His dedication to creativity and collaboration has positioned the incubation center as a premier destination for those looking to turn their entrepreneurial dreams into reality.

    With a focus on fostering a culture of innovation and excellence, he continues to inspire students, entrepreneurs, and companies alike to push the boundaries of what's possible. His leadership has transformed KIPM Technical Campus into a vibrant community where innovation thrives and dreams take flight.`
  },
  {
    id: 2,
    name: 'Mrs. Sunita Singh',
    image: '/images/Director2(1)(1).png',
    description: `Meet the compassionate Director of KIPM Innovators Foundation, a driving force behind creating a supportive and empowering environment for women in the startup ecosystem.

    With a profound understanding of the unique challenges faced by women entrepreneurs, our Director envisions a workspace where every woman feels valued and empowered to pursue her dreams.

    Drawing from extensive experience in business development, our Director has transformed KIPM Innovators Foundation into a nurturing space where women can thrive and excel. Through mentorship, resources, and networking opportunities, she has helped countless women break barriers and achieve success.

    Her unwavering commitment to gender equality and belief in the power of community continue to inspire and uplift women from all backgrounds.

    Welcome to KIPM Innovators Foundation, where every woman's potential is realized, and the future is filled with endless possibilities.`
  },
];

const AboutPage = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 50 
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const slideInLeft = {
    hidden: { 
      opacity: 0, 
      x: -100 
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const slideInRight = {
    hidden: { 
      opacity: 0, 
      x: 100 
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const scaleIn = {
    hidden: { 
      opacity: 0, 
      scale: 0.8 
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const directorVariants = {
    hidden: { 
      opacity: 0, 
      y: 80,
      scale: 0.9
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        delay: 0.2
      }
    }
  };

  return (
    <div>
      <NavBar />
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
          <div className="header-content">
            <motion.h1
              initial={{ opacity: 0, y: -50, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
            >
              About us
            </motion.h1>
            <motion.div 
              className="header-decoration"
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 100, opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
            ></motion.div>
          </div>
        </motion.div>
        
        <motion.div 
          className="about-container"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div 
            className="about-image-section"
            variants={slideInLeft}
          >
            <div className="image-overlay"></div>
          </motion.div>
          <motion.div 
            className="about-text-section"
            variants={slideInRight}
          >
            <div className="about-text-subsection">
              <motion.h1
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                Who we are
              </motion.h1>
              <motion.h1 
                className='h2-heading'
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                We ignite the sparks of innovation that light the future.
              </motion.h1>
              <motion.div 
                className="text-highlight"
                initial={{ width: 0 }}
                whileInView={{ width: 50 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 }}
              ></motion.div>
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                KIPM Innovators Foundation - Innovation & Incubation Center (KIF-IIC) supports creative ideas, business start-ups, and government goals.
                Established in 2022, we boosts new ideas, encourages entrepreneurship, and links start-up with mentors, investors, industries.
                With a sprawling area of 10,000 sq ft and room for 20 start-ups, our space offers state-of-the-art Fab Lab facilities and a lively environment conducive to start-up growth. Beyond mere infrastructure, we are a united community, igniting the spirit of entrepreneurship and propelling it towards a bright future.
              </motion.p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div 
          className="vision-container"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div 
            className="vision-image-section"
            variants={slideInRight}
          >
            <div className="image-overlay"></div>
          </motion.div>
          <motion.div 
            className="vision-text-section"
            variants={slideInLeft}
          >
            <div className="vision-text-subsection">

              <motion.h1
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                Our Vision
              </motion.h1>
              <motion.h6
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                Fueling the next generation of innovators!
              </motion.h6>
              <motion.div 
                className="text-highlight"
                initial={{ width: 0 }}
                whileInView={{ width: 50 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 }}
              ></motion.div>
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                Cultivating Sustainable Futures, Igniting Innovation - A Catalyst for Entrepreneurial Transformation and Global Well-being.
              </motion.p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div 
          className="mission-container"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div 
            className="mission-image-section"
            variants={slideInLeft}
          >
            <div className="image-overlay"></div>
          </motion.div>
          <motion.div 
            className="mission-text-section"
            variants={slideInRight}
          >
            <div className="mission-text-subsection">

              <motion.h1
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                Our Mission
              </motion.h1>
              <motion.h6
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                With us, your vision gets the wings to soar in the global arena of innovation!
              </motion.h6>
              <motion.div 
                className="text-highlight"
                initial={{ width: 0 }}
                whileInView={{ width: 50 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 }}
              ></motion.div>
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                At KIPM Innovators Foundation, we envision a future where Individual emerges as a dynamic entrepreneur,
                equipped with the skills, mindset, and resources to pioneer innovative solutions.
                Our mission is to cultivate a vibrant ecosystem that nurtures entrepreneurial spirit,
                promotes a unique creativity, and advocates for sustainable business practices with a
                profound consideration for the environment and the well-being of mankind.
              </motion.p>
            </div>
          </motion.div>
        </motion.div>

        <br />

        {/* Directors Section */}
        <motion.div 
          className="directors-section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          <motion.div 
            className="directors-header"
            variants={itemVariants}
          >
            <motion.div 
              className="section-badge"
              variants={scaleIn}
            >
              LEADERSHIP
            </motion.div>
            <motion.h2 
              className="dicr"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Our Directors
            </motion.h2>
            <motion.div 
              className="section-divider"
              initial={{ width: 0 }}
              whileInView={{ width: 150 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.4 }}
            ></motion.div>
          </motion.div>
          {directors.map((director, index) => (
            <motion.div 
              key={director.id} 
              className={`director-item ${index % 2 === 0 ? 'image-left' : 'image-right'}`}
              variants={directorVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              whileHover={{ 
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
            >
              {index % 2 === 0 ? (
                <>
                  <motion.div 
                    className="director-image-container"
                    initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
                    whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                  >
                    <img src={director.image} alt={director.name} className="director-image" />
                    <div className="image-border"></div>
                  </motion.div>
                  <motion.div 
                    className="director-info"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                  >
                    <motion.h3
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.6 }}
                    >
                      {director.name}
                    </motion.h3>
                    <motion.div 
                      className="director-title-line"
                      initial={{ width: 0 }}
                      whileInView={{ width: 80 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.7 }}
                    ></motion.div>
                    <motion.p 
                      className='h2-heading'
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.8 }}
                    >
                      {director.description}
                    </motion.p>
                  </motion.div>
                </>
              ) : (
                <>
                  <motion.div 
                    className="director-image-container"
                    initial={{ opacity: 0, scale: 0.5, rotate: 10 }}
                    whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                  >
                    <img src={director.image} alt={director.name} className="director-image" />
                    <div className="image-border"></div>
                  </motion.div>
                  <motion.div 
                    className="director-info"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                  >
                    <motion.h3
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.6 }}
                    >
                      {director.name}
                    </motion.h3>
                    <motion.div 
                      className="director-title-line"
                      initial={{ width: 0 }}
                      whileInView={{ width: 80 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.7 }}
                    ></motion.div>
                    <motion.p 
                      className='h2-heading'
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.8 }}
                    >
                      {director.description}
                    </motion.p>
                  </motion.div>
                </>
              )}
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
      <Footer />
    </div>
  );
};

export default AboutPage;