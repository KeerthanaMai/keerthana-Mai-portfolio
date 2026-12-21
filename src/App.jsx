
import "./App.css";

function App() {
  return (
    <div className="portfolio">

      {/* Navigation */}
      <nav className="navbar">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#education">Education</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#internships">Internships</a>
        <a href="#web">Web Projects</a>
        <a href="#achievements">Achievements</a>
        <a href="#contact">Contact</a>
      </nav>

      {/* Home Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <div className="hero-text">
            <p className="intro">HELLO, I'M</p>
            <h1>Keerthana Mai <span>T C A</span></h1>
            <h2>Mechatronics Engineering Student</h2>

            <p>
              Interested in mechanical design, CAD modelling,
              manufacturing technologies and industrial automation.
              Passionate about learning and developing practical
              engineering solutions.
            </p>

            <div className="hero-buttons">
              <a href="#contact" className="primary-btn">
                Contact Me
              </a>

              <a
                href="https://linkedin.com/in/keerthana-mai-t-c-a92a458374"
                target="_blank"
                rel="noreferrer"
                className="secondary-btn"
              >
                LinkedIn
              </a>

              <a
                href="/Keerthana_Mai_Resume.pdf"
                download
                className="resume-btn"
              >
                Download Resume
              </a>
            </div>
          </div>

          <div className="hero-image">
            <img
              src="/keerthana%20photo.png"
              alt="Keerthana Mai"
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="section about" id="about">
        <h2>About Me</h2>
        <p>
          I am a Mechatronics Engineering student at Kamaraj College
          of Engineering and Technology, Virudhunagar. I have a strong
          interest in CAD-based design, mechanical systems,
          manufacturing processes and automation.

          I enjoy working on practical engineering projects and
          exploring how mechanical and electronic systems work
          together to solve real-world problems. I am looking forward
          to gaining industrial experience and improving my technical
          knowledge.
        </p>
      </section>

      {/* Education Section */}
      <section className="section education" id="education">
        <h2>Education</h2>

        <div className="card-grid">
          <div className="info-card education-card">
            <h3>B.E. Mechatronics Engineering</h3>
            <p>Kamaraj College of Engineering and Technology</p>
            <p>Virudhunagar, Tamil Nadu</p>
            <p><strong>Duration:</strong> 2024 – Present</p>
            <p><strong>CGPA:</strong> 8.6</p>
          </div>

          <div className="info-card education-card">
            <h3>Higher Secondary Certificate (12th)</h3>
            <p>TVS Sundaram School, Madurai</p>
            <p><strong>Year:</strong> 2024</p>
            <p><strong>Percentage:</strong> 77%</p>
          </div>

          <div className="info-card education-card">
            <h3>Secondary School Certificate (10th)</h3>
            <p>TVS Sundaram School, Madurai</p>
            <p><strong>Year:</strong> 2022</p>
            <p><strong>Percentage:</strong> 76%</p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="section skills" id="skills">
        <h2>Technical Skills</h2>

        <div className="card-grid">
          <div className="info-card">
            <h3>CAD & Design</h3>
            <p>SolidWorks</p>
            <p>CAD Modelling</p>
            <p>Mechanical Design</p>
          </div>

          <div className="info-card">
            <h3>Programming</h3>
            <p>Python</p>
            <p>C Programming</p>
          </div>

          <div className="info-card">
            <h3>Hardware & Embedded Systems</h3>
            <p>Arduino</p>
            <p>ESP32</p>
            <p>Sensor Interfacing</p>
          </div>

          <div className="info-card">
            <h3>Engineering Knowledge</h3>
            <p>Manufacturing Processes</p>
            <p>Industrial Automation</p>
            <p>Mechanical Systems</p>
          </div>
        </div>
      </section>

      {/* Engineering Projects */}
      <section className="section projects" id="projects">
        <h2>Engineering Projects</h2>

        <div className="card-grid">
          <div className="info-card">
            <h3>Industrial Safety Monitoring System</h3>
            <p>
              An ESP32-based safety monitoring project designed
              to monitor environmental conditions and provide
              alerts through a warning system.
            </p>
            <strong>Technologies:</strong>
            <p>ESP32, Sensors, Buzzer, Relay</p>
          </div>

          <div className="info-card">
            <h3>Autonomous Fabric Roll Processing System</h3>
            <p>
              An ongoing engineering project focused on fabric
              roll feeding, alignment and cutting to reduce
              manual processing work.
            </p>
            <strong>Focus Areas:</strong>
            <p>Mechanical Design, Fabrication, Material Handling</p>
          </div>

          <div className="info-card">
            <h3>Smart Waste Segregation System</h3>
            <p>
              A prototype concept focused on separating waste
              materials using sensors and an embedded control system.
            </p>
            <strong>Technologies:</strong>
            <p>Arduino, Sensors, Embedded Systems</p>
          </div>

          <div className="info-card">
            <h3>Goat Shed Counter</h3>
            <p>
              An Arduino-based counting system designed to count
              movement using infrared sensors and provide an
              audible alert.
            </p>
            <strong>Technologies:</strong>
            <p>Arduino, IR Sensors, Buzzer</p>
          </div>
        </div>
      </section>

      {/* Internships */}
      <section className="section internships" id="internships">
        <h2>Internships</h2>

        <div className="internship-list">
          <div className="info-card">
            <h3>JK Fenner (India) Ltd.</h3>
            <p><strong>Location:</strong> Madurai</p>
            <p><strong>Duration:</strong> 15 Days</p>
            <p>
              Gained industrial exposure to rubber component
              manufacturing processes, including mixing,
              calendaring, RFL dipping, drum building, cutting,
              curing and quality testing.
            </p>
            <p>
              Also received an introduction to Power BI dashboards.
            </p>
          </div>

          <div className="info-card">
            <h3>KV Technology Services Pvt. Ltd.</h3>
            <p><strong>Location:</strong> Madurai</p>
            <p>
              Worked on an internship project titled
              Industrial Safety Monitoring System using ESP32.
            </p>
            <p>
              Gained introductory knowledge of IoT, sensor-based
              monitoring, warning alerts and relay control concepts.
            </p>
          </div>
        </div>
      </section>

      {/* Web Development Projects */}
      <section className="section web" id="web">
        <h2>Web Development Projects</h2>

        <p className="section-description">
          Along with my core engineering interests, I explore
          web development to improve my programming and
          problem-solving skills.
        </p>

        <div className="card-grid">
          <div className="info-card">
            <h3>Movie Explorer</h3>
            <p>
              A React-based web application for exploring
              movie information using an API.
            </p>
            <a
              href="https://github.com/KeerthanaMai"
              target="_blank"
              rel="noreferrer"
            >
              View GitHub
            </a>
          </div>

          <div className="info-card">
            <h3>Cartoon Explorer</h3>
            <p>
              A web application developed to explore different
              cartoon characters and related information.
            </p>
            <a
              href="https://github.com/KeerthanaMai"
              target="_blank"
              rel="noreferrer"
            >
              View GitHub
            </a>
          </div>

          <div className="info-card">
            <h3>Weather Dashboard</h3>
            <p>
              A weather dashboard project developed to
              display weather-related information.
            </p>
            <a
              href="https://github.com/KeerthanaMai"
              target="_blank"
              rel="noreferrer"
            >
              View GitHub
            </a>
          </div>

          <div className="info-card">
            <h3>Pokémon Explorer</h3>
            <p>
              A web project developed to explore Pokémon
              information through an API.
            </p>
            <a
              href="https://github.com/KeerthanaMai"
              target="_blank"
              rel="noreferrer"
            >
              View GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="section achievements" id="achievements">
        <h2>Achievements & Training</h2>

        <div className="card-grid">
          <div className="info-card">
            <h3>Best Representative Award</h3>
            <p>Academic Year 2025–2026</p>
          </div>

          <div className="info-card">
            <h3>Industry Ready CAD with SolidWorks</h3>
            <p>
              Completed a 5-day hands-on training programme
              focused on CAD modelling using SolidWorks.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section contact" id="contact">
        <h2>Contact Me</h2>

        <p>
          I am open to internship opportunities, industrial
          exposure and learning experiences in the fields of
          Mechatronics, Mechanical Design and Manufacturing.
        </p>

        <div className="contact-links">
          <a href="mailto:tcakeerthanamai@gmail.com">
            Email: tcakeerthanamai@gmail.com
          </a>

          <a href="tel:+918903469456">
            Phone: +91 8903469456
          </a>

          <a
            href="https://linkedin.com/in/keerthana-mai-t-c-a92a458374"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/KeerthanaMai"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <p>
          © 2026 Keerthana Mai T C A. All Rights Reserved.
        </p>
      </footer>

    </div>
  );
}

export default App;
