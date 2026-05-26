import { motion } from "framer-motion"
import { TypeAnimation } from "react-type-animation"

function App() {

  const skills = [
    "Java",
    "Spring Boot",
    "Microservices",
    "REST APIs",
    "MySQL",
    "Docker",
    "AWS",
    "Jenkins",
    "Hibernate",
    "JWT Security",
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
      tech: "Spring Boot, JWT, MySQL",
      desc: "Built scalable supplier and product management platform using microservices architecture.",
    },
    {
      title: "Unified Data Security Platform",
      tech: "Java, Spring Boot, Security",
      desc: "Implemented role-based data masking and secure data governance system.",
    },
    {
      title: "Government Banking System",
      tech: "Microservices, APIs",
      desc: "Built real-time payout processing system handling high-volume transactions.",
    },
  ]

  return (

    // <div className="bg-black text-white min-h-screen">
    <div className="bg-black text-white min-h-screen relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500 opacity-20 blur-3xl rounded-full"></div>

<div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 opacity-20 blur-3xl rounded-full"></div>

      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-black/70 backdrop-blur-lg border-b border-gray-800">

        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-5">

          <h1 className="text-2xl font-bold">
            Anjali Pandey
          </h1>

          <div className="flex gap-6 text-sm md:text-base">

            <a href="#about" className="hover:text-gray-400">
              About
            </a>

            <a href="#skills" className="hover:text-gray-400">
              Skills
            </a>

            <a href="#projects" className="hover:text-gray-400">
              Projects
            </a>

            <a href="#security" className="hover:text-gray-400">
              Security
            </a>

            <a href="#contact" className="hover:text-gray-400">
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
        className="flex flex-col items-center justify-center text-center py-24 px-6"
      >

        <img
          src="/profile.jpg"
          alt="Anjali"
          className="w-44 h-44 rounded-full object-cover border-4 border-white shadow-2xl"
        />

        <h1 className="text-6xl font-bold mt-8">
          Anjali Pandey
        </h1>

        <TypeAnimation
  sequence={[
    "Java Backend Developer",
    2000,
    "Spring Boot Developer",
    2000,
    "Microservices Engineer",
    2000,
    "API Security Enthusiast",
    2000,
    "Bug Hunting Learner",
    2000,
  ]}
  wrapper="span"
  speed={50}
  repeat={Infinity}
  className="text-gray-400 mt-6 text-2xl block"
/>

        <p className="max-w-3xl mt-8 text-gray-500 leading-8">
          Backend-focused software engineer experienced in scalable APIs,
          microservices architecture, cloud deployments, secure authentication systems,
          and performance optimization.
        </p>

        <div className="flex gap-4 mt-10 flex-wrap justify-center">

          <a
            href="https://www.linkedin.com/in/anjali-pandey53/"
            target="_blank"
            rel="noreferrer"
            className="bg-white text-black px-6 py-3 rounded-xl font-semibold hover:scale-105 transition duration-300"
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
        className="max-w-6xl mx-auto px-6 py-24"
      >

        <h2 className="text-5xl font-bold mb-12">
          About Me
        </h2>

        <p className="text-gray-300 leading-9 text-lg">
          Passionate Java Backend Developer with experience designing scalable
          backend systems using Spring Boot, REST APIs, Hibernate, MySQL,
          Docker, Jenkins, and AWS.
          I enjoy building secure applications, optimizing performance,
          and exploring API security and bug hunting concepts.
        </p>

      </section>

      {/* SKILLS */}
      <section
        id="skills"
        className="max-w-6xl mx-auto px-6 py-24"
      >

        <h2 className="text-5xl font-bold mb-12">
          Skills
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">

          {skills.map((skill, index) => (

            <motion.div
              key={index}
              whileHover={{ scale: 1.08 }}
              className="border border-gray-700 rounded-2xl p-6 text-center shadow-lg hover:border-white transition duration-300"
            >

              {skill}

            </motion.div>

          ))}

        </div>

      </section>

      {/* EXPERIENCE */}
      <section className="max-w-6xl mx-auto px-6 py-24">

        <h2 className="text-5xl font-bold mb-12">
          Experience
        </h2>

        <div className="space-y-12">

          {experiences.map((exp, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="border-l-4 border-white pl-8"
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
        className="max-w-7xl mx-auto px-6 py-24"
      >

        <h2 className="text-5xl font-bold mb-12">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project, index) => (

            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="border border-gray-700 rounded-3xl p-8 hover:border-white transition duration-300 shadow-xl"
            >

              <h3 className="text-2xl font-bold mb-5">
                {project.title}
              </h3>

              <p className="text-blue-400 mb-5">
                {project.tech}
              </p>

              <p className="text-gray-300 leading-8">
                {project.desc}
              </p>

            </motion.div>

          ))}

        </div>

      </section>

      {/* BUG HUNTING SECTION */}
      <section
        id="security"
        className="max-w-6xl mx-auto px-6 py-24"
      >

        <h2 className="text-5xl font-bold mb-12">
          API Security & Bug Hunting
        </h2>

        <div className="border border-green-500 rounded-3xl p-10 bg-black shadow-2xl">

          <p className="text-green-400 text-lg leading-9">

            Passionate about backend security, authentication mechanisms,
            API authorization vulnerabilities, JWT security,
            and secure microservices architecture.

          </p>

          <div className="grid md:grid-cols-2 gap-6 mt-10">

            <div className="border border-gray-700 rounded-2xl p-6">

              <h3 className="text-2xl font-semibold mb-4 text-green-400">
                Security Interests
              </h3>

              <ul className="space-y-3 text-gray-300">

                <li>• JWT Authentication Security</li>
                <li>• API Authorization Flaws</li>
                <li>• OWASP API Security</li>
                <li>• Secure Backend Architecture</li>
                <li>• Data Protection & Masking</li>

              </ul>

            </div>

            <div className="border border-gray-700 rounded-2xl p-6">

              <h3 className="text-2xl font-semibold mb-4 text-green-400">
                Backend Engineering
              </h3>

              <ul className="space-y-3 text-gray-300">

                <li>• Microservices Architecture</li>
                <li>• REST API Development</li>
                <li>• CI/CD Pipelines</li>
                <li>• Docker Deployments</li>
                <li>• Cloud Infrastructure</li>

              </ul>

            </div>

          </div>

        </div>

      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="max-w-6xl mx-auto px-6 py-24"
      >

        <h2 className="text-5xl font-bold mb-12">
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

          {/* TERMINAL SECTION */}
<section className="max-w-6xl mx-auto px-6 py-24">

  <h2 className="text-5xl font-bold mb-12">
    Developer Console
  </h2>

  <motion.div
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    transition={{ duration: 1 }}
    className="bg-black border border-green-500 rounded-3xl p-8 shadow-2xl"
  >

    <div className="text-green-400 font-mono text-lg leading-10">

      <p>$ Initializing backend systems...</p>
      <p>$ Spring Boot services running...</p>
      <p>$ Docker containers deployed...</p>
      <p>$ Secure JWT authentication enabled...</p>
      <p>$ API gateway connected...</p>
      <p>$ Microservices architecture active...</p>
      <p>$ Monitoring security vulnerabilities...</p>
      <p>$ Optimizing database queries...</p>

    </div>

  </motion.div>

</section>

        </div>

      </section>

    </div>
  )
}

export default App