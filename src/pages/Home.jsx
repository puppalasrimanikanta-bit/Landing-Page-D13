import { Link } from 'react-router-dom'
import image from "../assets/image.jpeg"
import './Home.css'

const stats = [
  { value: '8:1', label: 'Student to teacher ratio' },
  { value: '19', label: 'AP courses offered' },
  { value: '96%', label: 'Seniors admitted to a 4-year college' },
  { value: '32', label: 'Clubs & student organizations' },
]

const highlights = [
  {
    title: 'Small classes, real attention',
    body: 'No lecture hall ever holds more than 22 students. Teachers know your child by name, not by ID number.',
  },
  {
    title: 'A faculty that stays',
    body: 'Our average teacher has been at Ridgeview for eleven years. Continuity means mentors who watch a student grow across grades.',
  },
  {
    title: 'Built-in support, not an add-on',
    body: 'Learning specialists, college counselors, and advisors are woven into the daily schedule, not scheduled as an afterthought.',
  },
]

const events = [
  { date: 'AUG 21', title: 'First Day of Classes', tag: 'All Grades' },
  { date: 'SEP 12', title: 'Fall Open House', tag: 'Prospective Families' },
  { date: 'OCT 03', title: 'Parent-Teacher Conferences', tag: 'Grades 6\u201312' },
  { date: 'OCT 24', title: 'Homecoming & Alumni Weekend', tag: 'Community' },
]

export default function Home() {
  return (
    <main className="home">
      <section className="hero">
        <div className="hero__inner">
          <div className="hero__copy">
            <span className="hero__eyebrow">Smart logix, Grades 6&ndash;12</span>
            <h1>
              A school where your child is known,<br />not just enrolled.
            </h1>
            <p className="hero__lede">
              Ridgeview Academy pairs a rigorous college-prep curriculum with the kind of
              attention that only comes from small classes and teachers who stay. We've
              been doing this since 1962 &mdash; and we still learn every student's name
              by the second week of school.
            </p>
            <div className="hero__actions">
              <a href="#visit" className="btn btn--primary">Schedule a Visit</a>
              <Link to="/academics" className="btn btn--ghost">Explore Academics</Link>
            </div>
          </div>
         <div className='banner'>
            <img className="image" src={image} alt='/image'/>
         </div>
        </div>
      </section>

      <section className="stats">
        <div className="stats__inner">
          {stats.map((s) => (
            <div className="stats__item" key={s.label}>
              <span className="stats__value">{s.value}</span>
              <span className="stats__label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="highlights">
        <div className="section__inner">
          <span className="section__eyebrow">Why Families Choose Ridgeview</span>
          <h2>Three things every campus tour reveals</h2>
          <div className="highlights__grid">
            {highlights.map((h) => (
              <article className="highlight-card" key={h.title}>
                <h3>{h.title}</h3>
                <p>{h.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="academics-teaser">
        <div className="section__inner academics-teaser__inner">
          <div className="academics-teaser__copy">
            <span className="section__eyebrow">Academics</span>
            <h2>A curriculum built to stretch, not just to cover</h2>
            <p>
              From foundational literacy in the Middle School to nineteen Advanced
              Placement courses in the Upper School, every subject is taught by a
              faculty member who chose to specialize in it &mdash; not just assigned to
              cover it.
            </p>
            <Link to="/academics" className="btn btn--primary">View Curriculum & Faculty</Link>
          </div>
          <div className="academics-teaser__card">
            <span className="academics-teaser__tag">TIMETABLE SNAPSHOT</span>
            <ul>
              <li><span className="mono">ENG 302</span> AP Literature <em>Rm 214</em></li>
              <li><span className="mono">BIO 110</span> Biology I <em>Lab 3</em></li>
              <li><span className="mono">HIS 240</span> World History <em>Rm 118</em></li>
              <li><span className="mono">ART 105</span> Studio Art <em>Studio B</em></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="events">
        <div className="section__inner">
          <span className="section__eyebrow">On the Calendar</span>
          <h2>Upcoming Events</h2>
          <div className="events__list">
            {events.map((e) => (
              <div className="event-row" key={e.title}>
                <span className="event-row__date">{e.date}</span>
                <span className="event-row__title">{e.title}</span>
                <span className="event-row__tag">{e.tag}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-banner" id="visit">
        <div className="section__inner cta-banner__inner">
          <div>
            <h2>See it for yourself.</h2>
            <p>Tour the campus, sit in on a class, and meet the faculty your child would learn from.</p>
          </div>
          <a href="mailto:admissions@ridgeviewacademy.edu" className="btn btn--primary btn--large">
            Schedule a Visit
          </a>
        </div>
      </section>
    </main>
  )
}