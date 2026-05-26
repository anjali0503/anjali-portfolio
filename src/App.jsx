import { motion } from "framer-motion"
import { TypeAnimation } from "react-type-animation"

function App() {

  const skills = [
    "Java",
    "Spring Boot",
    "Spring Security",
    "Microservices",
    "REST APIs",
    "OAuth 2.0",
    "JWT Authentication",
    "RBAC Authorization",
    "MySQL",
    "Redis",
    "Kafka",
    "Docker",
    "AWS",
    "Jenkins",
    "Hibernate",
    "API Gateway",
    "CI/CD Pipelines",
    "Secure API Design",
    "Performance Optimization",
    "System Design",
  ]

  const experiences = [
    {
      company: "Sileo Technologies",
      role: "Associate Developer",
      year: "2026 - Present",
    },
    {
      company: "MindGate Solutions",
      role: "Software Developer",
      year: "2022 - 2025",
    },
    {
      company: "Catseye Systems",
      role: "System Engineer",
      year: "2022",
    },
  ]

  const projects = [
    {
      title: "UPMart B2B Marketplace",
      tech: "Spring Boot, JWT, MySQL, Microservices",
      desc: "Developed scalable supplier and product management microservices with secure JWT authentication, RBAC authorization, API optimization, and distributed backend architecture.",
    },

    {
      title: "Unified Data Security Platform",
      tech: "Java, Spring Security, OAuth2, Docker",
      desc: "Built enterprise-grade data security platform with role-based data masking, secure authentication workflows, API protection mechanisms, and compliance-focused access control.",
    },

    {
      title: "Government Banking System",
      tech: "Microservices, Kafka, REST APIs",
      desc: "Designed secure payout processing services handling high-volume financial transactions with optimized APIs, asynchronous communication, and production-grade backend reliability.",
    },

    {
      title: "Secure Authentication System",
      tech: "Spring Security, JWT, OAuth2",
      desc: "Implemented authentication and authorization workflows including JWT token validation, role-based access control, secure session handling, and API security best practices.",
    },

    {
      title: "Real-Time Event Processing Service",
      tech: "Kafka, Spring Boot, Redis",
      desc: "Developed asynchronous event-driven microservices architecture for scalable backend processing with caching, optimized response handling, and distributed communication.",
    },
  ]

  return (
    <div className="bg-[#050816] text-white min-h-screen relative overflow-hidden">

      {/* BACKGROUND GLOW */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500 opacity-20 blur-3xl rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 opacity-20 blur-3xl rounded-full"></div>

      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-black/40 backdrop-blur-lg border-b border-gray-800">

        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-5">

          <h1 className="text-2xl font-bold">
            Anjali Pandey
          </h1>

          <div className="flex gap-6 text-sm md:text-base flex-wrap">

            <a href="#about" className="hover:text-purple-400 transition">
              About
            </a>

            <a href="#skills" className="hover:text-purple-400 transition">
              Skills
            </a>

            <a href="#projects" className="hover:text-purple-400 transition">
              Projects
            </a>

            <a href="#security" className="hover:text-purple-400 transition">
              Security
            </a>

            <a href="#contact" className="hover:text-purple-400 transition">
              Contact
            </a>

          </div>

        </div>

      </nav>

      {/* HERO SECTION */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="flex flex-col items-center justify-center text-center py-28 px-6 relative z-10"
      >

        <img
          src="/profile.jpg"
          alt="Anjali"
          className="w-44 h-44 rounded-full object-cover border-4 border-white shadow-2xl"
        />

        <h1 className="text-6xl md:text-7xl font-extrabold mt-8 bg-gradient-to-r from-purple-400 via-pink-500 to-blue-500 text-transparent bg-clip-text">
          Anjali Pandey
        </h1>

        <TypeAnimation
          sequence={[
            "Java Backend Engineer",
            2000,
            "Spring Security Engineer",
            2000,
            "Secure API Developer",
            2000,
            "OAuth2 & JWT Security",
            2000,
            "Scalable Microservices Developer",
            2000,
          ]}
          wrapper="span"
          speed={50}
          repeat={Infinity}
          className="text-gray-300 mt-6 text-2xl block"
        />

        <p className="max-w-3xl mt-8 text-gray-400 leading-8 text-lg">
          Backend-focused Java Developer with experience building scalable
          microservices, secure REST APIs, and enterprise-grade backend systems
          using Spring Boot, Spring Security, Docker, Jenkins, and AWS.
          Passionate about API security, authentication systems, RBAC authorization,
          OAuth2, JWT security, performance optimization, and distributed architecture.
        </p>

        <div className="flex gap-4 mt-10 flex-wrap justify-center">

          <a
            href="https://www.linkedin.com/in/anjali-pandey53/"
            target="_blank"
            rel="noreferrer"
            className="bg-gradient-to-r from-blue-500 to-purple-500 px-6 py-3 rounded-xl font-semibold hover:scale-105 transition duration-300 shadow-xl"
          >
            LinkedIn
          </a>

          <a
            href="/resume.pdf"
            download
            className="border border-white px-6 py-3 rounded-xl hover:bg-white hover:text-black transition duration-300"
          >
            Download Resume
          </a>

          <a
            href="https://github.com/anjali0503"
            target="_blank"
            rel="noreferrer"
            className="border border-gray-500 px-6 py-3 rounded-xl hover:border-white transition duration-300"
          >
            GitHub
          </a>

        </div>

      </motion.section>

      {/* ABOUT */}
      <section
        id="about"
        className="max-w-6xl mx-auto px-6 py-24 relative z-10"
      >

        <h2 className="text-5xl md:text-6xl font-extrabold mb-12">
          About Me
        </h2>

        <p className="text-gray-300 leading-9 text-lg">
          Passionate Java Backend Engineer specializing in scalable backend systems,
          secure REST APIs, distributed microservices architecture, and cloud-native applications.
          Experienced in Spring Boot, Spring Security, OAuth2, JWT authentication,
          Docker, Jenkins, Kafka, Redis, and AWS deployments.
          Strong interest in secure backend engineering, performance optimization,
          API security, and enterprise system design.
        </p>

      </section>

      {/* SKILLS */}
      <section
        id="skills"
        className="max-w-6xl mx-auto px-6 py-24 relative z-10"
      >

        <h2 className="text-5xl md:text-6xl font-extrabold mb-12">
          Skills
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">

          {skills.map((skill, index) => (

            <motion.div
              key={index}
              whileHover={{ scale: 1.08 }}
              className="border border-gray-700 bg-white/5 backdrop-blur-lg rounded-2xl p-6 text-center shadow-2xl hover:border-white transition duration-300"
            >

              {skill}

            </motion.div>

          ))}

        </div>

      </section>

      {/* EXPERIENCE */}
      <section className="max-w-6xl mx-auto px-6 py-24 relative z-10">

        <h2 className="text-5xl md:text-6xl font-extrabold mb-12">
          Experience
        </h2>

        <div className="space-y-12">

          {experiences.map((exp, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="border-l-4 border-purple-500 pl-8"
            >

              <h3 className="text-3xl font-semibold">
                {exp.role}
              </h3>

              <p className="text-gray-400 mt-3 text-lg">
                {exp.company}
              </p>

              <p className="text-gray-500 mt-2">
                {exp.year}
              </p>

            </motion.div>

          ))}

        </div>

      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className="max-w-7xl mx-auto px-6 py-24 relative z-10"
      >

        <h2 className="text-5xl md:text-6xl font-extrabold mb-12">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project, index) => (

            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="border border-gray-700 bg-white/5 backdrop-blur-lg rounded-3xl p-8 hover:border-white transition duration-300 shadow-2xl"
            >

              <h3 className="text-2xl font-bold mb-5">
                {project.title}
              </h3>

              <p className="text-purple-400 mb-5">
                {project.tech}
              </p>

              <p className="text-gray-300 leading-8">
                {project.desc}
              </p>

            </motion.div>

          ))}

        </div>

      </section>

      {/* SECURITY */}
      <section
        id="security"
        className="max-w-6xl mx-auto px-6 py-24 relative z-10"
      >

        <h2 className="text-5xl md:text-6xl font-extrabold mb-12">
          API Security & Backend Engineering
        </h2>

        <div className="border border-green-500 bg-black/40 backdrop-blur-lg rounded-3xl p-10 shadow-2xl">

          <p className="text-green-400 text-lg leading-9">
            Passionate about secure backend systems, authentication workflows,
            API protection mechanisms, distributed architecture,
            and enterprise-grade backend engineering.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mt-10">

            <div className="border border-gray-700 rounded-2xl p-6 bg-white/5">

              <h3 className="text-2xl font-semibold mb-4 text-green-400">
                Security Interests
              </h3>

              <ul className="space-y-3 text-gray-300">
                <li>• OAuth 2.0 & JWT Authentication</li>
                <li>• RBAC & Authorization Security</li>
                <li>• OWASP API Security</li>
                <li>• Secure Session Management</li>
                <li>• API Gateway Security</li>
                <li>• Authentication & Access Control</li>
                <li>• Vulnerability Analysis</li>
                <li>• Secure Microservices Architecture</li>
              </ul>

            </div>

            <div className="border border-gray-700 rounded-2xl p-6 bg-white/5">

              <h3 className="text-2xl font-semibold mb-4 text-green-400">
                Backend Engineering
              </h3>

              <ul className="space-y-3 text-gray-300">
                <li>• Distributed Microservices Architecture</li>
                <li>• RESTful API Development</li>
                <li>• Kafka Event-Driven Systems</li>
                <li>• Docker & Containerization</li>
                <li>• CI/CD Pipelines with Jenkins</li>
                <li>• Cloud Deployment (AWS)</li>
                <li>• Database Query Optimization</li>
                <li>• Production Support & RCA</li>
              </ul>

            </div>

          </div>

        </div>

      </section>

      {/* ENTERPRISE EXPERTISE */}
      <section className="max-w-6xl mx-auto px-6 py-24 relative z-10">

        <h2 className="text-5xl md:text-6xl font-extrabold mb-12">
          Enterprise Expertise
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {[
            "Secure Authentication Systems",
            "Role-Based Access Control",
            "OAuth2 & JWT Security",
            "Distributed Microservices",
            "CI/CD & DevOps",
            "Performance Optimization",
            "Docker Containerization",
            "Production Issue Resolution",
            "API Security Best Practices",
          ].map((item, index) => (

            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="border border-gray-700 bg-white/5 rounded-2xl p-6 text-center shadow-xl"
            >

              <p className="text-lg font-semibold text-purple-300">
                {item}
              </p>

            </motion.div>

          ))}

        </div>

      </section>

      {/* TERMINAL */}
      <section className="max-w-6xl mx-auto px-6 py-24 relative z-10">

        <h2 className="text-5xl md:text-6xl font-extrabold mb-12">
          Developer Console
        </h2>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="bg-black border border-green-500 rounded-3xl p-8 shadow-2xl"
        >

          <div className="text-green-400 font-mono text-lg leading-10">

            <p>$ Initializing distributed backend systems...</p>
            <p>$ Secure OAuth2 authentication enabled...</p>
            <p>$ JWT token validation active...</p>
            <p>$ API gateway security configured...</p>
            <p>$ Kafka event streaming initialized...</p>
            <p>$ Docker containers orchestrated...</p>
            <p>$ CI/CD deployment pipeline running...</p>
            <p>$ Monitoring production services...</p>
            <p>$ Vulnerability scanning completed...</p>
            <p>$ Database optimization successful...</p>

          </div>

        </motion.div>

      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="max-w-6xl mx-auto px-6 py-24 relative z-10"
      >

        <h2 className="text-5xl md:text-6xl font-extrabold mb-12">
          Contact
        </h2>

        <div className="space-y-6 text-xl">

          <p>
            📧 Email: tpanjali25@gmail.com
          </p>

          <p>
            🔗 LinkedIn:
            <a
              href="https://www.linkedin.com/in/anjali-pandey53/"
              target="_blank"
              rel="noreferrer"
              className="text-blue-400 ml-3"
            >
              anjali-pandey53
            </a>
          </p>

          <p>
            💻 GitHub:
            <a
              href="https://github.com/anjali0503"
              target="_blank"
              rel="noreferrer"
              className="text-blue-400 ml-3"
            >
              anjali0503
            </a>
          </p>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="border-t border-gray-800 py-10 mt-10 relative z-10">

        <div className="max-w-7xl mx-auto px-6 text-center">

          <h3 className="text-2xl font-bold">
            Anjali Pandey
          </h3>

          <p className="text-gray-500 mt-4">
            Java Backend Engineer • Secure APIs • Microservices • OAuth2 • Spring Security
          </p>

          <p className="text-gray-600 mt-6 text-sm">
            © 2026 All Rights Reserved
          </p>

        </div>

      </footer>

    </div>
  )
}

export default App