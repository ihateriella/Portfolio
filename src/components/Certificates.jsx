import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Award } from 'lucide-react';
import './Certificates.css';

// Import certificate images
import CCNA from '../assets/CCNA.png';
import AI from '../assets/AI.png';
import BigData from '../assets/Big Data Emerging Technologies.png';
import CompSim from '../assets/Computer Simulation.png';
import IntroSE from '../assets/Introduction to Software Engineering.png';
import GoogleCybersecurity from '../assets/GoogleCybersecurity.png';



const Certificates = () => {
  const certificates = [
    {
      title: "Artificial Intelligence Algorithms Models and Limitations",
      issuer: "LearnQuest (Coursera)",
      date: "Jan 20, 2025",
      url: "https://coursera.org/share/3835751a12c14cdca956ca58ebf5e23d",
      image: AI
    },
    {
      title: "Big Data Emerging Technologies",
      issuer: "Yonsei University (Coursera)",
      date: "Feb 27, 2026",
      url: "https://coursera.org/share/0e40b66923e20371d49fd591c09f7cb3",
      image: BigData
    },
    {
      title: "CCNA Expert – Network Automation, Cloud, and Emerging Technologies",
      issuer: "Packt (Coursera)",
      date: "Feb 27, 2026",
      url: "https://coursera.org/share/0b8bf62df398888cf926017dacff46f5",
      image: CCNA
    },
    {
      title: "Computer Simulations",
      issuer: "UC Davis (Coursera)",
      date: "Jun 14, 2025",
      url: "https://coursera.org/share/a37909c73ddbffcb15a8177e7ef9c349",
      image: CompSim
    },
    {
      title: "Introduction to Software Engineering",
      issuer: "IBM (Coursera)",
      date: "Feb 12, 2025",
      url: "https://coursera.org/share/d1d6f57ad4feb325cd12d0c8bb89f4b5",
      image: IntroSE
    },
    {
      title: "Google Cybersecurity Professional Certificate",
      issuer: "Google (Coursera)",
      date: "Mar 18, 2026",
      url: "https://coursera.org/share/2b2d9c09cd7b8ef293050c77b2b12649",
      image: GoogleCybersecurity
    }
  ];

  return (
    <div className="certificates">
      <h3>Certificates</h3>
      <div className="certificates-grid">
        {certificates.map((cert, index) => (
          <motion.div
            key={index}
            className="certificate-item"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ 
              y: -5,
              transition: { duration: 0.2 }
            }}
          >
            <div className="certificate-image">
              <img 
                src={cert.image} 
                alt={cert.title}
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <div className="certificate-placeholder">
                <Award size={40} />
              </div>
            </div>
            <div className="certificate-content">
              <h4>{cert.title}</h4>
              <p className="certificate-issuer">{cert.issuer}</p>
              <p className="certificate-date">{cert.date}</p>
              <motion.a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="certificate-link"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ExternalLink size={16} />
                View Certificate
              </motion.a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Certificates; 