import Footer from "../components/Footer"
import "../style.css"

function Home() {

  return (
    <div className="home-container">

      <section className="hero-section">

        <h1>Certificate Verification System</h1>

        <p>
          A secure platform to verify internship and training certificates.
          Enter your certificate ID to check authenticity instantly.
        </p>

        <button
          onClick={() => window.location.href="/verify"}
          className="hero-btn"
        >
          Verify Certificate
        </button>

      </section>


      <section className="features-section">

        <h2>Platform Features</h2>

        <div className="features-grid">

          <div className="feature-card">
            <h3>Fast Verification</h3>
            <p>Instantly verify certificates using a unique certificate ID.</p>
          </div>

          <div className="feature-card">
            <h3>Secure Database</h3>
            <p>All certificate data is stored securely in the database.</p>
          </div>

          <div className="feature-card">
            <h3>Admin Upload</h3>
            <p>Admin can upload student data through Excel files.</p>
          </div>

          <div className="feature-card">
            <h3>Download Certificate</h3>
            <p>Students can download verified certificates as PDF.</p>
          </div>

          <div className="feature-card">
            <h3>Reliable System</h3>
            <p>Prevents fake certificates and ensures authenticity.</p>
          </div>

          <div className="feature-card">
            <h3>User Friendly</h3>
            <p>Simple interface that anyone can easily use.</p>
          </div>

        </div>

      </section>
     <Footer></Footer>
    </div>
  )
}

export default Home