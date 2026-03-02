import "./App.css";
import {
  Github,
  Linkedin,
  ExternalLink,
  HeartPulse,
  Target,
  ShoppingCart,
  GraduationCap,
} from "lucide-react";
import { motion } from "framer-motion";

export default function App() {
  return (
    <div className="container">

      {/* HERO */}
      <motion.section
        className="hero"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1>Nattala Manisha</h1>
        <p className="subtitle">
          AI & Machine Learning Enthusiast | Full-Stack Developer
        </p>

        <div className="socials">
          <a
            href="https://github.com/Nattala-Manisha-1"
            target="_blank"
            rel="noreferrer"
          >
            <Github size={22} />
          </a>
          <a
            href="https://www.linkedin.com/in/nattala-manisha-2859b724a/"
            target="_blank"
            rel="noreferrer"
          >
            <Linkedin size={22} />
          </a>
        </div>
      </motion.section>

      {/* EDUCATION */}
      <section className="education">
        <h2>Education</h2>
        <div className="project-card">
          <div className="project-title">
            <GraduationCap size={22} />
            <h3>B.Tech – Computer Science & Engineering</h3>
          </div>
          <p>
            Iam a Computer Science graduate.. passionate about Artificial Intelligence and Machine Learning, with strong foundations in Data Structures and full-stack development. I enjoy building intelligent systems, developing scalable web applications, and solving real-world problems using data-driven approaches.hands-on experience in Machine Learning, full-stack development, and data analysis. Hands-on experience in Machine Learning, full-stack development, and data analysis.
          </p>
        </div>
      </section>

      {/* SKILLS */}
      <section className="skills">
        <h2>Skills</h2>
        <div className="skill-grid">
          {[
  "Python",
  "Data Structures",
  "Django",
  "React",
  "Power BI",
  "Machine Learning",
  "JavaScript",
  "HTML / CSS",
  "REST APIs",
  "Git",
].map((skill, index) => (
            <span key={index}>{skill}</span>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="projects">
        <h2>Projects</h2>

        <div className="project-card">
          <div className="project-title">
            <HeartPulse size={22} className="heart-icon" />
            <h3>Heart Disease Prediction</h3>
          </div>
          <p>
            Built a classification ML model using medical datasets with
            preprocessing, feature scaling and model evaluation.
          </p>
          <a
            href="https://github.com/Nattala-Manisha-1/Classification_Project"
            target="_blank"
            rel="noreferrer"
          >
            <ExternalLink size={18} /> View Code
          </a>
        </div>

        <div className="project-card">
          <div className="project-title">
            <Target size={22} className="goal-icon" />
            <h3>Goal Achievement Predictor</h3>
          </div>
          <p>
            Developed a regression model to predict performance outcomes
            using structured behavioral datasets.
          </p>
          <a
            href="https://github.com/Nattala-Manisha-1/Regression-Project"
            target="_blank"
            rel="noreferrer"
          >
            <ExternalLink size={18} /> View Code
          </a>
        </div>

        <div className="project-card">
          <div className="project-title">
            <ShoppingCart size={22} className="amazon-icon" />
            <h3>Mini Amazon – E-Commerce App</h3>
          </div>
          <p>
            Full-stack e-commerce application with product listing,
            cart system and responsive UI built using Django.
          </p>
          <a
            href="https://verdant-cheesecake-41d2f0.netlify.app/"
            target="_blank"
            rel="noreferrer"
          >
            <ExternalLink size={18} /> Live Demo
          </a>
        </div>
      </section>

    </div>
  );
}