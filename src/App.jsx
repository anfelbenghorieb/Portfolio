import { useState, useEffect } from 'react';
import { Github, Mail, Linkedin, ExternalLink, Menu, X } from 'lucide-react';
import './App.css';

// ============================================
// AnimatedBackground Component
// ============================================
const AnimatedBackground = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      <div className="stars-container">
        {[...Array(100)].map((_, i) => {
          const randomDelay = Math.random() * 3;
          const randomDuration = 2 + Math.random() * 4;
          const randomX = Math.random() * 100;
          const randomY = Math.random() * 100;
          
          return (
            <div
              key={i}
              className={`star ${i % 10 === 0 ? 'star-large' : ''}`}
              style={{
                left: `${randomX}%`,
                top: `${randomY}%`,
                animationDelay: `${randomDelay}s`,
                animationDuration: `${randomDuration}s, ${10 + Math.random() * 20}s`
              }}
            />
          );
        })}
      </div>

      <div className="animated-lines">
        <div 
          className="line line-1"
          style={{
            left: `${(mousePosition.x / window.innerWidth) * 100}%`
          }}
        />
        <div 
          className="line line-2"
          style={{
            right: `${100 - (mousePosition.x / window.innerWidth) * 100}%`
          }}
        />
      </div>

      <div className="particles-container">
        {[...Array(20)].map((_, i) => {
          const randomSize = 4 + Math.random() * 8;
          const randomX = Math.random() * 100;
          const randomDelay = Math.random() * 5;
          const randomDuration = 15 + Math.random() * 20;
          
          return (
            <div
              key={`particle-${i}`}
              className={`particle ${i % 2 === 0 ? 'particle-purple' : 'particle-orange'}`}
              style={{
                width: `${randomSize}px`,
                height: `${randomSize}px`,
                left: `${randomX}%`,
                animationDuration: `${randomDuration}s`,
                animationDelay: `${randomDelay}s`
              }}
            />
          );
        })}
      </div>

      <div className="light-circles">
        <div className="light-circle light-circle-1" />
        <div className="light-circle light-circle-2" />
        <div className="light-circle light-circle-3" />
      </div>
    </>
  );
};

// ============================================
// Navigation Component
// ============================================
const Navigation = ({ activeSection, setActiveSection }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    setIsMenuOpen(false);
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const navItems = [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <nav className="navigation">
      <div className="nav-container">
        <div className="nav-logo">
          <div className="logo-box">AB</div>
          <div>
            <div className="logo-name">ANFEL</div>
            <div className="logo-surname">Benghorieb</div>
          </div>
        </div>

        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="mobile-menu-btn"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div className="desktop-menu">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`nav-item ${activeSection === item.id ? 'nav-item-active' : ''}`}
            >
              {item.label}
            </button>
          ))}
          <a
            href="https://github.com/anfelbenghorieb"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-github-btn"
          >
            Github Profile
          </a>
        </div>

        {isMenuOpen && (
          <div className="mobile-menu">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`nav-item ${activeSection === item.id ? 'nav-item-active' : ''}`}
              >
                {item.label}
              </button>
            ))}
            <a
              href="https://github.com/anfelbenghorieb"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-github-btn"
            >
              Github Profile
            </a>
          </div>
        )}
      </div>
    </nav>
  );
};

// ============================================
// Hero Component
// ============================================
const Hero = ({ setActiveSection }) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const roles = ["Mobile Developer", "Web Developer"];

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const typingSpeed = isDeleting ? 50 : 100;
    const pauseTime = 2000;

    const timer = setTimeout(() => {
      if (!isDeleting && displayedText === currentRole) {
        setTimeout(() => setIsDeleting(true), pauseTime);
      } else if (isDeleting && displayedText === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      } else {
        setDisplayedText(
          isDeleting
            ? currentRole.substring(0, displayedText.length - 1)
            : currentRole.substring(0, displayedText.length + 1)
        );
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, roleIndex]);

  const scrollToProjects = () => {
    setActiveSection('projects');
    const element = document.getElementById('projects');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="about" className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Hi, I am<br />
            <span className="hero-name-gradient">Anfel</span>
          </h1>
          
          <p className="hero-role">
            I am a <span className="hero-role-text">
              {displayedText}
              <span className="cursor" />
            </span>
          </p>
          
          <p className="hero-description">
            I am a Bachelor's graduate in Information Technology and a Master's student in Information and
            Communication Sciences and Technologies. I specialize in mobile and web development,
            with a strong interest in creating user-friendly, 
            efficient, and innovative digital solutions. I am motivated, curious,
            and always eager to learn and grow in the tech field.
          </p>
          
          <button onClick={scrollToProjects} className="hero-button">
            View My Work
          </button>
        </div>

        <div className="hero-image-container">
          <div className="hero-image">
            <img 
              src="/profil.jpg" 
              alt="Photo de profil Anfel"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.parentElement.innerHTML = '<div class="hero-image-fallback">👩‍💻</div>';
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

// ============================================
// Skills Component
// ============================================
const Skills = () => {
  const skills = {
    "Langages": ["JavaScript", "HTML5", "CSS3", "Dart", "JavaFX","Python","C++"],
    "Frameworks & Libraries": ["React", "Vite", "Flutter","Laravel","Firebase"],
    "Outils & Autres": ["Git", "GitHub", "Jest", "npm","Canva","Matlab"]
  };

  return (
    <section id="skills" className="skills-section">
      <div className="skills-container">
        <h2 className="skills-title">
          Skills & <span className="text-purple">Technologies</span>
        </h2>
        <div className="skills-grid">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className="skill-card">
              <h3 className="skill-category">{category}</h3>
              <div className="skill-items">
                {items.map((skill) => (
                  <span key={skill} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============================================
// Projects Component
// ============================================
const Projects = () => {
  const projects = [
    {
      title: "LAB 1 prt1: HTML & CSS reminders",
      description: "This lab practices HTML & CSS by creating web pages with headings, images, lists, links, and multimedia, while exploring the DOM.",
      tech: ["HTML", "CSS"],
      github: "https://github.com/BouchetitAnfel/CAW-labs/tree/87a821f99bed2e6790d9f8694133f26250d35f7d/LAB1",
      demo: "https://tp1-todo.netlify.app"
    },
    {
      title: "LAB 1 prt2 ex3: HTML & CSS reminders",
      description: "This lab practices CSS selectors to style elements using classes, IDs, attributes, pseudo-classes, and combined selectors.",
      tech: ["CSS"],
      github: "https://github.com/BouchetitAnfel/CAW-labs/tree/87a821f99bed2e6790d9f8694133f26250d35f7d/LAB2/exo3",
      demo: "https://tp2-weather.netlify.app"
    },
    {
      title: "Lab3 : Node.js & NPM",
      description: "This lab introduces Node.js for server-side JavaScript programming, covering modules, file handling, and using NPM packages through practical exercises.",
      tech: ["JSON", "Node.js","NPM"],
      github: "https://github.com/BouchetitAnfel/CAW-labs/tree/14911332d556f8560bb05dc2ac4fff552d8346de/LAB3",
      demo: "https://tp3-cart.netlify.app"
    },
    {
      title: "Lab4 : Unit Testing in JavaScript -Initiation to Jest",
      description: "This lab introduces unit testing in JavaScript using Jest, teaching how to write, run, and verify test cases for JavaScript functions to ensure code correctness and reliability.",
      tech: ["Node.js","Jest"],
      github: "https://github.com/BouchetitAnfel/CAW-labs/tree/0c532a5822914a2ee0444691d04ef26db006808c/LAB4",
      demo: "https://tp4-blog.netlify.app"
    },
    {
      title: "Lab5 : React Component",
      description: "This lab practices building interactive React components using functions, handling events, managing state, and passing props to create dynamic UIs.",
      tech: ["React", "JSX"],
      github: "https://github.com/BouchetitAnfel/CAW-labs/tree/f2491f1499d730e78d2c4bfd75fc185760190ae7/src",
      demo: "https://serene-paprenjak-299f25.netlify.app/"
    },
    {
      title: "LAB 7: Kanban Board",
      description: "This lab builds a functional Kanban Board in React, focusing on component architecture, state management, task handling, and UI/UX enhancements.",
      tech: ["React", "Vite","Jest","JSX"],
      github: "https://github.com/BouchetitAnfel/CAW-labs/tree/lab7-kanban-board/kanban-board",
      demo: "https://cute-blancmange-f6018c.netlify.app/"
    }
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">
        <h2 className="projects-title">
          My <span className="text-purple">Projects</span>
        </h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-tech">
                {project.tech.map((tech) => (
                  <span key={tech} className="tech-tag">{tech}</span>
                ))}
              </div>
              <div className="project-links">
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
                  <Github size={16} />
                  Code
                </a>
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-link">
                    <ExternalLink size={16} />
                    Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============================================
// Contact Component
// ============================================
const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus('');

    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch('https://formspree.io/f/xaqyopqg', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message
        })
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus(''), 5000);
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <h2 className="contact-title">
          Get In <span className="text-purple">Touch</span>
        </h2>
        <p className="contact-subtitle">
          Do you have a project in mind? Feel free to contact me!
        </p>
        
        <div className="social-links">
          <a href="mailto:benghoriebanfel@gmail.com" className="social-link">
            <Mail size={20} />
            Email
          </a>
          <a href="https://www.linkedin.com/in/anfel-benghorieb-61bba2362/" target="_blank" rel="noopener noreferrer" className="social-link">
            <Linkedin size={20} />
            LinkedIn
          </a>
          <a href="https://github.com/anfelbenghorieb" target="_blank" rel="noopener noreferrer" className="social-link">
            <Github size={20} />
            GitHub
          </a>
        </div>

        <div className="contact-form-wrapper">
          <h3 className="form-title">Send me a message.</h3>
          <div className="contact-form">
            <input
              type="text"
              name="name"
              placeholder="First name"
              value={formData.name}
              onChange={handleChange}
              className="form-input"
            />
            <input
              type="email"
              name="email"
              placeholder="Your email"
              value={formData.email}
              onChange={handleChange}
              className="form-input"
            />
            <textarea
              name="message"
              rows="5"
              placeholder="Your message"
              value={formData.message}
              onChange={handleChange}
              className="form-textarea"
            />
            <button onClick={handleSubmit} className="form-submit" disabled={isSubmitting}>
              {isSubmitting ? 'Sending…' : 'Send'}
            </button>
            
            {status === 'success' && (
              <div className="status-message status-success">
                ✓ Message sent successfully!
              </div>
            )}
            
            {status === 'error' && (
              <div className="status-message status-error">
                ✗ Error sending the message. Please try again.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

// ============================================
// Footer Component
// ============================================
const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p>© 2025 Anfel Benghorieb. All rights reserved.</p>
      </div>
    </footer>
  );
};

// ============================================
// Main App Component
// ============================================
function App() {
  const [activeSection, setActiveSection] = useState('about');
  
  useEffect(() => {
    document.title = "Anfel Benghorieb - Portfolio";
  }, []);
  
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['about', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100;

      sections.forEach(section => {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="app">
      <AnimatedBackground />
      <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />
      <Hero setActiveSection={setActiveSection} />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;