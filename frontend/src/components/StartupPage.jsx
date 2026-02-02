import React from 'react';
import { motion } from 'framer-motion';
import './css/StartupPage.css';
import NavBar from './NavBar';
import Footer from './Footer';

const StartupPage = () => {
  const startups = [
    {
      id: 1,
      image: 'Image1.jpeg',
      description: 'Vamp Attire',
      Founder: 'Vivek nishad',
      CoFounder: 'Abhay singh',
      additionalPara: `We specialize in imaginative T-shirt designs and crafting garments tailored to the latest fashion trends as a clothing brand. Our unique styles cater to diverse tastes, ensuring every piece stands out. We prioritize sustainability in our production processes, using eco-friendly materials. Join us in revolutionizing the fashion industry, one stylish garment at a time.`
    },
    {
      id: 2,
      image: 'Image2.jpeg',
      description: 'Glojor',
      Founder: 'Akash sharma',
      CoFounder: 'Aman sharma',
      additionalPara: `We're pioneering energy-efficient smart LED lights, motion-based outdoor lights, and crafting a smart table lamp to enhance study focus, especially with books. Our innovative lighting solutions are designed to be both functional and aesthetically pleasing. By integrating advanced technology, we create products that are not only energy-saving but also enhance your living spaces. Experience the future of lighting with Glojor.`
    },
    {
      id: 3,
      image: 'Image3.jpeg',
      description: 'Vamp Security',
      Founder: 'Priyanshu prataap singh',
      CoFounder: 'Mithun mishra',
      additionalPara: `We're a modern AI-driven startup focused on developing smart security cameras to protect your home or office & feel safe. Our cameras utilize cutting-edge AI technology to provide real-time alerts and detailed monitoring. We aim to set new standards in security with our user-friendly and highly effective solutions. Trust Vamp Security for unparalleled peace of mind.`
    },
    {
      id: 4,
      image: 'Image4.jpg',
      description: 'Urbhydro Kishan Private Limited',
      Founder: ' Subhankar Chauhan',
      CoFounder: 'Atul mishra',
      additionalPara: `We're designing a Hydroponics/Aeroponics system for growing vegetables, fruits, and flowers in the comfort of your own home, without the need for soil, sunlight. Our systems are perfect for urban living, making it easy to grow fresh produce indoors. With user-friendly designs, even beginners can enjoy the benefits of home gardening. Embrace sustainable living with Urbhydro Kishan.`
    },
    {
      id: 5,
      image: 'Image5.jpeg',
      description: 'Do while',
      Founder: 'Shivansh vikram',
      CoFounder: 'Vivek kumar',
      additionalPara: `We're leading the way in electronics, focusing on wearable gadgets and robots to make your life easier and more enjoyable. Our innovative products are designed to seamlessly integrate into your daily routine. We strive to enhance your lifestyle with cutting-edge technology that offers convenience and efficiency. Discover the future of personal electronics with Do while.`
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99],
      },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
  };

  const textVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        delay: 0.2,
        ease: "easeOut",
      },
    },
  };

  return (
    <div>
      <NavBar />
      <motion.div 
        className="header"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
        >
          Our Startups
        </motion.h1>
      </motion.div>
      <motion.div 
        className="startup-container"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {startups.map((startup, index) => (
          <motion.div 
            key={startup.id} 
            className="startup-item"
            variants={itemVariants}
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3 }}
          >
            {index % 2 === 0 ? (
              <>
                <motion.img 
                  src={`/images/${startup.image}`} 
                  alt={`Image of ${startup.description}`}
                  variants={imageVariants}
                  whileHover="hover"
                />
                <motion.div className="startup-details" variants={textVariants}>
                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                  >
                    {startup.description}
                  </motion.h1>
                  <motion.p 
                    className='cofounder1'
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                  >
                    Co-Founder: {startup.Founder}
                  </motion.p>
                  <motion.p 
                    className='cofounder'
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                  >
                    Co-Founder: {startup.CoFounder}
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.7 }}
                  >
                    {startup.additionalPara}
                  </motion.p>
                </motion.div>
              </>
            ) : (
              <>
                <motion.div className="startup-details" variants={textVariants}>
                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                  >
                    {startup.description}
                  </motion.h1>
                  <motion.p 
                    className='cofounder1'
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                  >
                    Co-Founder: {startup.Founder}
                  </motion.p>
                  <motion.p 
                    className='cofounder'
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                  >
                    Co-Founder: {startup.CoFounder}
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.7 }}
                  >
                    {startup.additionalPara}
                  </motion.p>
                </motion.div>
                <motion.img 
                  src={`/images/${startup.image}`} 
                  alt={`Image of ${startup.description}`}
                  variants={imageVariants}
                  whileHover="hover"
                />
              </>
            )}
          </motion.div>
        ))}
      </motion.div>
      <Footer />
    </div>
  );
};

export default StartupPage;