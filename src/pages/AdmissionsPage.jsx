import './AdmissionsPage.css'

const steps = [
  'Fill the online inquiry form to express your interest.',
  'Attend a campus visit or school interaction session.',
  'Submit the application form along with supporting documents.',
  'Complete the assessment and receive admission confirmation.',
]

const eligibility = [
  'Children aged 3–18 years, depending on the grade applied for.',
  'Previous report cards and transfer certificates for higher grades.',
  'A student-friendly approach that values curiosity and discipline.',
]

const documents = [
  'Birth certificate or age proof',
  'Recent passport-size photographs',
  'Previous academic records',
  'Address and parent ID proof',
]

function AdmissionsPage() {
  return (
    <div className="admissions-page">
      <section className="hero-section">
        <div className="hero-content">
          <p className="eyebrow">Admissions 2026–27</p>
          <h1>Begin your child’s journey with a school that inspires confidence.</h1>
          <p className="hero-text">
            Sunrise International School offers a balanced environment where parents can
            trust the academic focus, caring teachers, and vibrant student life.
          </p>
          <div className="hero-actions">
            <a href="#forms" className="primary-btn">
              Download Form
            </a>
            <a href="#process" className="secondary-btn">
              View Process
            </a>
          </div>
        </div>

        <div className="hero-card">
          <h2>Why parents choose us</h2>
          <ul>
            <li>Experienced faculty and personalized support</li>
            <li>Strong academics with creative and sports opportunities</li>
            <li>Safe campus and parent-friendly communication</li>
          </ul>
        </div>
      </section>

      <section id="process" className="info-section">
        <div className="section-heading">
          <p className="eyebrow">Admission Process</p>
          <h2>Simple steps for a smooth start</h2>
        </div>
        <div className="card-grid">
          {steps.map((step, index) => (
            <article className="info-card" key={step}>
              <span className="step-number">0{index + 1}</span>
              <p>{step}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="info-section split-layout">
        <div className="panel">
          <p className="eyebrow">Eligibility</p>
          <h2>Who can apply</h2>
          <ul className="check-list">
            {eligibility.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="panel accent-panel">
          <p className="eyebrow">Required Documents</p>
          <h2>Keep these ready</h2>
          <ul className="check-list">
            {documents.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="forms" className="info-section">
        <div className="section-heading">
          <p className="eyebrow">Forms & Contact</p>
          <h2>Everything you need to begin</h2>
        </div>

        <div className="form-wrapper">
          <form className="admission-form">
            <div className="form-row">
              <label>
                Child’s Name
                <input type="text" placeholder="Enter full name" />
              </label>
              <label>
                Grade Applying For
                <input type="text" placeholder="e.g. Grade 4" />
              </label>
            </div>

            <div className="form-row">
              <label>
                Parent/Guardian Name
                <input type="text" placeholder="Enter parent name" />
              </label>
              <label>
                Email Address
                <input type="email" placeholder="example@email.com" />
              </label>
            </div>

            <div className="form-row">
              <label>
                Phone Number
                <input type="tel" placeholder="Enter mobile number" />
              </label>
              <label>
                Preferred Visit Slot
                <input type="text" placeholder="e.g. Saturday 11 AM" />
              </label>
            </div>

            <label>
              Message
              <textarea rows="4" placeholder="Tell us about your child or any questions you have."></textarea>
            </label>

            <button type="submit" className="primary-btn">Submit Form</button>
          </form>

          <aside className="contact-card">
            <h3>Need help right away?</h3>
            <p>Call our admissions office for guidance on dates, fees, and campus visits.</p>
            <ul>
              <li>Phone: +91 987965 43210</li>
              <li>Email: admissions@smartlogix.edu</li>
              <li>Visit: 14, Green Park Road, Hyderabad</li>
            </ul>
          </aside>
        </div>
      </section>
    </div>
  )
}

export default AdmissionsPage