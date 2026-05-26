function App() {
  return (
    <div className="bg-black text-white min-h-screen flex items-center justify-center">
      <div className="text-center">
        <img
          src="/ANJALIPP.jpg"
          alt="Anjali"
          className="w-40 h-40 rounded-full mx-auto mb-4 object-cover"
        />

        <h1 className="text-5xl font-bold">
          Anjali Pandey
        </h1>

        <p className="mt-4 text-xl text-gray-300">
          Java Backend Developer | Spring Boot | Microservices
        </p>

        <div className="mt-6 flex gap-4 justify-center">
          <a
            href="https://www.linkedin.com/in/anjali-pandey53/"
            target="_blank"
            className="bg-white text-black px-5 py-2 rounded-lg"
          >
            LinkedIn
          </a>

          <a
            href="#"
            className="border border-white px-5 py-2 rounded-lg"
          >
            Resume
          </a>
        </div>
      </div>
    </div>
  )
}

export default App