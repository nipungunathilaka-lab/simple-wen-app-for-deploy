
import './App.css'

function App() {
  return (
    <>
      <main className="app">
        <section id="center">
          <div className="hero">
            <h1>Welcome to My Web App</h1>
            <p>
              Successfully deployed using React, Vite, GitHub Actions,
              and AWS EC2.
            </p>

            <a
              href="https://github.com/nipungunathilaka-lab/simple-wen-app-for-deploy"
              target="_blank"
              rel="noopener noreferrer"
              className="github-button"
            >
              View GitHub Repository
            </a>
          </div>
        </section>

        <section id="next-steps">
          <div className="info-card">
            <h2>Frontend</h2>
            <p>React + TypeScript + Vite</p>
          </div>

          <div className="info-card">
            <h2>CI/CD Pipeline</h2>
            <p>GitHub Actions</p>
          </div>

          <div className="info-card">
            <h2>Cloud Hosting</h2>
            <p>AWS EC2 + Nginx</p>
          </div>
        </section>

        <footer>
          <p>My DevOps Deployment Project | Built with React</p>
        </footer>
      </main>
    </>
  )
}

export default App
