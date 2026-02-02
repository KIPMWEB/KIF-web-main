"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import "./css/ProgramPage.css"
import NavBar from "./NavBar"
import Footer from "./Footer"

const SproutIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M7 20h10" />
    <path d="M10 20c5.5-2.5.8-6.4 3-10" />
    <path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z" />
    <path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z" />
  </svg>
)

const LightbulbIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
    <path d="M9 18h6" />
    <path d="M10 22h4" />
  </svg>
)

const UsersIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
)

const ClockIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12,6 12,12 16,14" />
  </svg>
)

const AwardIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="8" r="6" />
    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
  </svg>
)

const BookOpenIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
  </svg>
)

const InfoIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 16v-4" />
    <path d="M12 8h.01" />
  </svg>
)

const ExternalLinkIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15,3 21,3 21,9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
)

const CloseIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
)

const programs = [
  {
    id: "vasundhra",
    title: "Vasundhra",
    subtitle: "Smart Farming Innovation Program",
    description: "Empowering AgriTech Startups & Innovators for a Greener Tomorrow. An innovation-led incubation initiative transforming traditional agriculture practices through smart technologies and sustainable methods.",
    duration: "6 to 12 months",
    targetAudience: [
      "Engineering and agriculture students (Must be in Team)",
      "Faculty with research in AgriTech",
      "Early-stage startups in agriculture/rural innovation",
      "External innovators with PoC/Prototype stage ideas",
    ],
    objectives: [
      "Foster innovation in agriculture through technology",
      "Support early-stage AgriTech startups with mentoring, labs, and funding access",
      "Promote climate-resilient and sustainable farming practices",
      "Bridge the gap between farmers' needs and technology solutions",
      "Enable youth involvement in rural innovation and agriculture-based entrepreneurship",
    ],
    highlights: [
      "Access to Agri-focused training & prototype lab",
      "Use of IoT, AI/ML, Drone, and Embedded Systems",
      "Guidance on patent, IPR",
      "Connect with farmers, rural organizations, and industry",
      "Podcasts & knowledge sessions with AgriTech leaders",
      "Support in market entry and pilot launch",
      "Linkage with government schemes (RKVY-RAFTAAR, SFURTI, PM-KUSUM)",
      "Exhibition & demo day participation",
    ],
    facilities: [
      "Rapid Prototyping Lab",
      "AI & IoT Lab",
      "3D Printing Facility",
      "Podcast & Media Studio",
      "Co-Working Space",
      "Private Cabins & Meeting Rooms",
      "Expert Mentorship Pool",
      "Support from Agriculture Experts",
    ],
    expectedOutcomes: [
      "Working prototypes and MVPs in AgriTech",
      "Filed Patents and Published Papers",
      "Live field deployment and pilot tests",
      "Startup registrations and funding connections",
      "Rural innovation projects led by students",
    ],
    googleFormUrl: "https://forms.gle/JQcQjzEMj7G9yxJT6",
    icon: <SproutIcon />,
    gradient: "emerald-gradient",
  },
  {
    id: "prarambh",
    title: "Prarambh (प्रारंभ)",
    subtitle: "Incubation Program",
    description: "Empowering Innovation, Driving Entrepreneurship. Our flagship initiative providing a structured and supportive environment for turning ideas into successful ventures, creating a vibrant startup ecosystem.",
    duration: "Customized based on startup stage",
    targetAudience: [
      "Innovators and startups from across India",
      "Faculty researchers",
      "Student-led startups",
      "Grassroots innovators",
    ],
    objectives: [
      "Nurture grassroots innovators and student-led startups",
      "Support research commercialization",
      "Provide mentorship and prototyping support",
      "Create strategic partnerships",
      "Enable entrepreneurial learning ecosystem",
    ],
    highlights: [
      "Ideation to MVP workshops",
      "Patent filing support",
      "Business model validation sessions",
      "Legal Support from company incorporation to Startup India",
      "Market access and early-stage funding",
      "Pilot project implementation",
      "Angel & VC connections",
      "Government and private grants support",
    ],
    facilities: [
      "Rapid Prototyping Lab",
      "AI & IoT Lab",
      "Co-working Space & Private Cabins",
      "Conference & Meeting Room",
      "Podcast Studio",
      "3D Printing Lab",
      "Kitchen & Break Zone",
      "Free Technical Training, Workshops & Mentorship",
    ],
    expectedOutcomes: [
      "Successful venture creation",
      "Patent filings and IP protection",
      "Market-ready products and services",
      "Funding acquisition",
      "Job creation and economic impact",
    ],
    domains: ["Healthcare", "Agritech", "Smart Security", "Kitchen Safety", "IoT", "3D Printing", "Smart Appliances"],
    googleFormUrl: "https://forms.gle/5jPsHssB2gXZY4wr6",
    icon: <LightbulbIcon />,
    gradient: "blue-gradient",
  },
]

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      duration: 0.6
    }
  }
}

const itemVariants = {
  hidden: { 
    opacity: 0, 
    y: 30,
    scale: 0.95
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut"
    }
  }
}

const cardVariants = {
  hidden: { 
    opacity: 0, 
    y: 50,
    rotateX: -15
  },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  },
  hover: {
    y: -10,
    scale: 1.02,
    transition: {
      duration: 0.3,
      ease: "easeInOut"
    }
  }
}

const modalVariants = {
  hidden: {
    opacity: 0,
    scale: 0.8,
    y: 50
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut"
    }
  },
  exit: {
    opacity: 0,
    scale: 0.8,
    y: 50,
    transition: {
      duration: 0.3,
      ease: "easeIn"
    }
  }
}

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: {
      duration: 0.3
    }
  },
  exit: { 
    opacity: 0,
    transition: {
      duration: 0.3
    }
  }
}

const listItemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.4,
      ease: "easeOut"
    }
  })
}

const buttonVariants = {
  hover: {
    scale: 1.05,
    transition: {
      duration: 0.2
    }
  },
  tap: {
    scale: 0.95,
    transition: {
      duration: 0.1
    }
  }
}

export default function ProgramsPage() {
  const [selectedProgram, setSelectedProgram] = useState(null)

  const openDetails = (program) => {
    setSelectedProgram(program)
  }

  const closeDetails = () => {
    setSelectedProgram(null)
  }

  return (<>
    <NavBar/>
    <div className="programs-page">
      <motion.div 
        className="programs-container"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <motion.div className="programs-header" variants={itemVariants}>
          <motion.h1 
            className="programs-main-title"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            KIPM Innovators Foundation Programs
          </motion.h1>
          <motion.p 
            className="programs-main-description"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Empowering innovators and entrepreneurs through structured incubation programs. Join us in transforming
            ideas into impactful ventures that drive economic growth and social change.
          </motion.p>
        </motion.div>

        <motion.div 
          className="programs-grid"
          variants={containerVariants}
        >
          {programs.map((program, index) => (
            <motion.div 
              key={program.id} 
              className="program-card"
              variants={cardVariants}
              whileHover="hover"
              custom={index}
              layout
            >
              <motion.div 
                className={`card-header ${program.gradient}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
              >
                <div className="card-header-content">
                  <motion.div 
                    className="card-icon"
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    {program.icon}
                  </motion.div>
                  <motion.h3 
                    className="card-title"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.2 + 0.2 }}
                  >
                    {program.title}
                  </motion.h3>
                  <motion.p 
                    className="card-subtitle"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.2 + 0.3 }}
                  >
                    {program.subtitle}
                  </motion.p>
                </div>
              </motion.div>

              <motion.div 
                className="card-body"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
              >
                <div className="card-badges">
                  <motion.span 
                    className="badge badge-secondary"
                    whileHover={{ scale: 1.05 }}
                  >
                    {program.duration}
                  </motion.span>
                  <motion.span 
                    className="badge badge-outline"
                    whileHover={{ scale: 1.05 }}
                  >
                    KIPM Innovators Foundation
                  </motion.span>
                </div>
                <p className="card-description">{program.description}</p>
              </motion.div>

              <motion.div 
                className="card-content"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 + 0.4 }}
              >
                <div className="target-audience">
                  <div className="section-header">
                    <UsersIcon />
                    <span className="section-title">Target Audience:</span>
                  </div>
                  <ul className="audience-list">
                    {program.targetAudience.slice(0, 2).map((audience, audienceIndex) => (
                      <motion.li 
                        key={audienceIndex}
                        variants={listItemVariants}
                        custom={audienceIndex}
                      >
                        {audience}
                      </motion.li>
                    ))}
                    {program.targetAudience.length > 2 && (
                      <motion.li 
                        className="more-info"
                        variants={listItemVariants}
                        custom={2}
                      >
                        +{program.targetAudience.length - 2} more categories
                      </motion.li>
                    )}
                  </ul>
                </div>

                <div className="highlights">
                  <h4 className="highlights-title">Key Highlights:</h4>
                  <ul className="highlights-list">
                    {program.highlights.slice(0, 3).map((highlight, highlightIndex) => (
                      <motion.li 
                        key={highlightIndex} 
                        className="highlight-item"
                        variants={listItemVariants}
                        custom={highlightIndex}
                        whileHover={{ x: 5 }}
                      >
                        <AwardIcon />
                        <span>{highlight}</span>
                      </motion.li>
                    ))}
                    {program.highlights.length > 3 && (
                      <motion.li 
                        className="more-info"
                        variants={listItemVariants}
                        custom={3}
                      >
                        +{program.highlights.length - 3} more benefits
                      </motion.li>
                    )}
                  </ul>
                </div>
              </motion.div>

              <motion.div 
                className="card-footer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 + 0.5 }}
              >
                <motion.button 
                  onClick={() => openDetails(program)} 
                  className="btn btn-outline"
                  variants={buttonVariants}
                  whileHover="hover"
                  whileTap="tap"
                >
                  <InfoIcon />
                  View Details
                </motion.button>
                <motion.a 
                  href={program.googleFormUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn btn-primary"
                  variants={buttonVariants}
                  whileHover="hover"
                  whileTap="tap"
                >
                  <ExternalLinkIcon />
                  Register Now
                </motion.a>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        <AnimatePresence>
          {selectedProgram && (
            <motion.div 
              className="modal-overlay" 
              onClick={closeDetails}
              variants={overlayVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <motion.div 
                className="modal-content" 
                onClick={(e) => e.stopPropagation()}
                variants={modalVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <motion.div 
                  className="modal-header"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                >
                  <div className="modal-title-section">
                    <motion.div 
                      className="modal-icon"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      {selectedProgram.icon}
                    </motion.div>
                    <div>
                      <h2 className="modal-title">{selectedProgram.title}</h2>
                      <p className="modal-subtitle">{selectedProgram.subtitle}</p>
                    </div>
                  </div>
                  <motion.button 
                    className="modal-close" 
                    onClick={closeDetails}
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <CloseIcon />
                  </motion.button>
                </motion.div>

                <motion.p 
                  className="modal-description"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                >
                  {selectedProgram.description}
                </motion.p>

                <motion.div 
                  className="modal-body"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  <motion.div 
                    className="overview-grid"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                  >
                    <div className="overview-section">
                      <h4 className="section-header-with-icon">
                        <ClockIcon />
                        Program Details
                      </h4>
                      <div className="details-list">
                        <motion.div 
                          className="detail-item"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.4, delay: 0.5 }}
                        >
                          <span className="detail-label">Duration:</span>
                          <span className="detail-value">{selectedProgram.duration}</span>
                        </motion.div>
                        <motion.div 
                          className="detail-item"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.4, delay: 0.6 }}
                        >
                          <span className="detail-label">Organization:</span>
                          <span className="detail-value">KIPM Innovators Foundation</span>
                        </motion.div>
                      </div>
                    </div>

                    <div className="overview-section">
                      <h4 className="section-header-with-icon">
                        <UsersIcon />
                        Target Audience
                      </h4>
                      <ul className="target-audience-full">
                        {selectedProgram.targetAudience.map((audience, index) => (
                          <motion.li 
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                            whileHover={{ x: 5 }}
                          >
                            <div className="bullet-point"></div>
                            <span>{audience}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>

                  <div className="separator"></div>

                  <motion.div 
                    className="objectives-section"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                  >
                    <h4 className="section-header-with-icon">
                      <BookOpenIcon />
                      Program Objectives
                    </h4>
                    <div className="objectives-list">
                      {selectedProgram.objectives.map((objective, index) => (
                        <motion.div 
                          key={index} 
                          className="objective-item"
                          initial={{ opacity: 0, x: -30 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
                          whileHover={{ x: 5, scale: 1.02 }}
                        >
                          <motion.div 
                            className="objective-number"
                            whileHover={{ scale: 1.2 }}
                          >
                            {index + 1}
                          </motion.div>
                          <span>{objective}</span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>

                  <div className="separator"></div>

                  <motion.div 
                    className="highlights-section"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.8 }}
                  >
                    <h4 className="section-title">Program Highlights</h4>
                    <div className="highlights-grid">
                      {selectedProgram.highlights.map((highlight, index) => (
                        <motion.div 
                          key={index} 
                          className="highlight-item"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.4, delay: 0.9 + index * 0.05 }}
                          whileHover={{ scale: 1.05, x: 5 }}
                        >
                          <AwardIcon />
                          <span>{highlight}</span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>

                  <div className="separator"></div>

                  <motion.div 
                    className="facilities-section"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 1.0 }}
                  >
                    <h4 className="section-title">Infrastructure & Facilities</h4>
                    <div className="facilities-grid">
                      {selectedProgram.facilities.map((facility, index) => (
                        <motion.div 
                          key={index} 
                          className="facility-item"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.4, delay: 1.1 + index * 0.05 }}
                          whileHover={{ x: 5 }}
                        >
                          <div className="facility-bullet"></div>
                          <span>{facility}</span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>

                  {selectedProgram.domains && (
                    <>
                      <div className="separator"></div>
                      <motion.div 
                        className="domains-section"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 1.2 }}
                      >
                        <h4 className="section-title">Supported Domains</h4>
                        <div className="domains-list">
                          {selectedProgram.domains.map((domain, index) => (
                            <motion.span 
                              key={index} 
                              className="domain-badge"
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ duration: 0.3, delay: 1.3 + index * 0.1 }}
                              whileHover={{ scale: 1.1 }}
                            >
                              {domain}
                            </motion.span>
                          ))}
                        </div>
                      </motion.div>
                    </>
                  )}
                  <div className="separator"></div>
                  <motion.div 
                    className="outcomes-section"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 1.4 }}
                  >
                    <h4 className="section-title">Expected Outcomes</h4>
                    <ul className="outcomes-list">
                      {selectedProgram.expectedOutcomes.map((outcome, index) => (
                        <motion.li 
                          key={index} 
                          className="outcome-item"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.4, delay: 1.5 + index * 0.1 }}
                          whileHover={{ x: 5 }}
                        >
                          <AwardIcon />
                          <span>{outcome}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>

                  <motion.div 
                    className="modal-footer"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 1.6 }}
                  >
                    <motion.a
                      href={selectedProgram.googleFormUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-large"
                      variants={buttonVariants}
                      whileHover="hover"
                      whileTap="tap"
                    >
                      <ExternalLinkIcon />
                      Register for {selectedProgram.title}
                    </motion.a>
                  </motion.div>
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
    <Footer/>
     </>
  )
}