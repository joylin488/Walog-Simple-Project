// App.jsx
import "./App.css";

function App() {
  return (
    <div className="portfolio">
      {/* Navbar */}
      <header className="navbar">
        <h1 className="logo">Joylin Walog</h1>

        <nav>
          <a href="# home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-text">
          <h2>Hello, I'm Joylin Walog 👋</h2>
          <h3>Student</h3>

          <p>
            "For me, self-motivation comes from genuine curiosity and personal pride in my growth. 
            I don't just study to pass a test; I’m driven by the satisfaction of mastering a difficult concept or solving a tough problem on my own. 
            Whether it’s staying on top of my coursework without being reminded,or teaching myself a new skill outside of class, 
            I love taking ownership of my education and seeing my hard work pay off.".
          </p>

          <button>View Projects</button>
        </div>
      </section>

      {/* About */}
      <section className="about" id="about">
        <h2>About Me</h2>

        <p>
        My self-motivation comes from being highly goal-oriented. 
        I look at my education as a stepping stone to my future, so I treat my studies like a job. 
        I love the satisfaction of breaking down massive projects, managing my own schedule, and hitting deadlines early. 
        
        For me, the drive is internal—I want to look back at the end of the semester knowing I gave 100% and truly earned my results."
        </p>
      </section>

      {/* Projects */}
      <section className="projects" id="projects">
        <h2>My Projects</h2>

        <div className="project-cards">
          <div className="card">
            <h3>Portfolio Website</h3>
            <p>A modern personal portfolio built with React.</p>
          </div>

          <div className="card">
            <h3>Todo App</h3>
            <p>A simple task manager application.</p>
          </div>

          <div className="card">
            <h3>Weather App</h3>
            <p>Shows live weather using an API.</p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="contact" id="contact">
        <h2>Contact Me</h2>

        <p>Email: joylinwalog@gmail.com</p>

        <button>Send Message</button>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 Joylin Walog | Portfolio Website</p>
      </footer>
    </div>
  );
}

export default App;