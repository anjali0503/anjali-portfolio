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

    <div className="bg-black text-white min-h-screen">

      {/* HERO SECTION */}
      <section className="flex flex-col items-center justify-center text-center py-20 px-6">

        <img
          src="/profile.jpg"
          alt="Anjali"
          className="w-40 h-40 rounded-full object-cover border-4 border-white"
        />

        <h1 className="text-5xl font-bold mt-6">
          Anjali Pandey
        </h1>

        <p className="text-gray-400 mt-4 text-xl">
          Java Backend Developer | Spring Boot | Microservices
        </p>

        <div className="flex gap-4 mt-6 flex-wrap justify-center">

          <a
            href="https://www.linkedin.com/in/anjali-pandey53/"
            target="_blank"
            rel="noreferrer"
            className="bg-white text-black px-5 py-2 rounded-lg font-semibold"
          >
            LinkedIn
          </a>

          <a
            href="/resume.pdf"
            download
            className="border border-white px-5 py-2 rounded-lg"
          >
            Resume
          </a>

          <a
            href="https://github.com/anjali0503"
            target="_blank"
            rel="noreferrer"
            className="border border-gray-500 px-5 py-2 rounded-lg"
          >
            GitHub
          </a>

        </div>
      </section>

      {/* ABOUT */}
      <section className="max-w-5xl mx-auto px-6 py-16">

        <h2 className="text-4xl font-bold mb-8">
          About Me
        </h2>

        <p className="text-gray-300 leading-8 text-lg">
          Passionate Java Backend Developer experienced in building scalable
          microservices, REST APIs, cloud deployments, and secure backend systems.
          Interested in API security, JWT authentication, and backend architecture.
        </p>

      </section>

      {/* SKILLS */}
      <section className="max-w-5xl mx-auto px-6 py-16">

        <h2 className="text-4xl font-bold mb-10">
          Skills
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">

          {skills.map((skill, index) => (
            <div
              key={index}
              className="border border-gray-700 rounded-xl p-5 text-center hover:bg-white hover:text-black transition duration-300"
            >
              {skill}
            </div>
          ))}

        </div>

      </section>

      {/* EXPERIENCE */}
      <section className="max-w-5xl mx-auto px-6 py-16">

        <h2 className="text-4xl font-bold mb-10">
          Experience
        </h2>

        <div className="space-y-8">

          {experiences.map((exp, index) => (
            <div
              key={index}
              className="border-l-4 border-white pl-6"
            >

              <h3 className="text-2xl font-semibold">
                {exp.role}
              </h3>

              <p className="text-gray-400 mt-2">
                {exp.company}
              </p>

              <p className="text-gray-500 text-sm mt-1">
                {exp.year}
              </p>

            </div>
          ))}

        </div>

      </section>

      {/* PROJECTS */}
      <section className="max-w-6xl mx-auto px-6 py-16">

        <h2 className="text-4xl font-bold mb-10">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project, index) => (
            <div
              key={index}
              className="border border-gray-700 rounded-2xl p-6 hover:border-white transition duration-300"
            >

              <h3 className="text-2xl font-semibold mb-4">
                {project.title}
              </h3>

              <p className="text-gray-400 mb-4">
                {project.tech}
              </p>

              <p className="text-gray-300 leading-7">
                {project.desc}
              </p>

            </div>
          ))}

        </div>

      </section>

      {/* CONTACT */}
      <section className="max-w-5xl mx-auto px-6 py-20">

        <h2 className="text-4xl font-bold mb-10">
          Contact
        </h2>

        <div className="space-y-6 text-lg">

          <p>
            📧 Email: tpanjali25@gmail.com
          </p>

          <p>
            🔗 LinkedIn:
            <a
              href="https://www.linkedin.com/in/anjali-pandey53/"
              target="_blank"
              rel="noreferrer"
              className="text-blue-400 ml-2"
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
              className="text-blue-400 ml-2"
            >
              anjali0503
            </a>
          </p>

        </div>

      </section>

    </div>
  )
}

export default App