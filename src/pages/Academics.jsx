import "./Academics.css";

const divisions = [
  {
    name: "Middle School",
    grades: "Grades 6–8",
    body: "A foundation year structure where students rotate through core subjects with two homeroom advisors who track their progress across every class.",
  },
  {
    name: "Upper School",
    grades: "Grades 9–12",
    body: "A departmental model with honors and AP tracks, built around a four-year plan that every student maps out with a college counselor.",
  },
];

const departments = [
  {
    name: "English & Humanities",
    courses: [
      { code: "ENG 101", title: "Foundations of Literature", level: "Core", credits: 1 },
      { code: "ENG 302", title: "AP English Literature", level: "AP", credits: 1 },
      { code: "HIS 240", title: "World History", level: "Core", credits: 1 },
      { code: "HIS 410", title: "AP U.S. History", level: "AP", credits: 1 },
    ],
  },
  {
    name: "Mathematics",
    courses: [
      { code: "MTH 120", title: "Algebra II", level: "Core", credits: 1 },
      { code: "MTH 260", title: "Precalculus", level: "Honors", credits: 1 },
      { code: "MTH 401", title: "AP Calculus BC", level: "AP", credits: 1 },
      { code: "MTH 330", title: "Statistics", level: "Honors", credits: 1 },
    ],
  },
  {
    name: "Science",
    courses: [
      { code: "BIO 110", title: "Biology I", level: "Core", credits: 1 },
      { code: "CHM 220", title: "Chemistry", level: "Core", credits: 1 },
      { code: "PHY 405", title: "AP Physics C", level: "AP", credits: 1 },
      { code: "ENV 230", title: "Environmental Science", level: "Honors", credits: 1 },
    ],
  },
  {
    name: "Arts & Languages",
    courses: [
      { code: "ART 105", title: "Studio Art", level: "Core", credits: 0.5 },
      { code: "MUS 150", title: "Concert Ensemble", level: "Core", credits: 0.5 },
      { code: "SPA 300", title: "Spanish IV", level: "Honors", credits: 1 },
      { code: "FRE 305", title: "AP French Language", level: "AP", credits: 1 },
    ],
  },
];

const faculty = [
  {
    name: "Dr. Miriam Osei",
    role: "Chair, English & Humanities",
    credentials: "Ph.D. Comparative Literature, Northwestern",
    bio: "Fourteen years at Ridgeview. Leads the AP Literature seminar and directs the fall student anthology.",
    initials: "MO",
  },
  {
    name: "Daniel Reyes",
    role: "Chair, Mathematics",
    credentials: "M.Ed. Mathematics Education, Boston College",
    bio: "Built the Calculus BC track from the ground up; coaches the Math Olympiad team most years.",
    initials: "DR",
  },
  {
    name: "Dr. Priya Chandran",
    role: "Chair, Science",
    credentials: "Ph.D. Molecular Biology, UC Davis",
    bio: "Runs the AP Physics C lab and the independent research program for seniors.",
    initials: "PC",
  },
  {
    name: "Elise Fontaine",
    role: "Chair, Arts & Languages",
    credentials: "M.F.A. Studio Art, RISD",
    bio: "Oversees the studio program and the spring language immersion trip to Lyon.",
    initials: "EF",
  },
];

export default function Academics() {
  return (
    <main className="academics">
      <section className="acad-hero">
        <div className="section__inner acad-hero__inner">
          <span className="section__eyebrow">Academics</span>

          <h1>A curriculum mapped out four years at a time.</h1>

          <p>
            Every student arrives with a plan, built alongside a college
            counselor, that carries them from their first foundation course to
            their final AP seminar.
          </p>
        </div>
      </section>

      <section className="divisions">
        <div className="section__inner">
          <div className="divisions__grid">
            {divisions.map((d) => (
              <article className="division-card" key={d.name}>
                <span className="division-card__grades mono">
                  {d.grades}
                </span>

                <h2>{d.name}</h2>

                <p>{d.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="catalog">
        <div className="section__inner">
          <span className="section__eyebrow">Course Catalog</span>

          <h2>Departments &amp; Course Codes</h2>

          <p className="catalog__lede">
            A sample of courses offered within each department.
          </p>

          <div className="catalog__grid">
            {departments.map((dept) => (
              <div className="dept-block" key={dept.name}>
                <h3 className="dept-block__title">{dept.name}</h3>

                <table className="dept-table">
                  <thead>
                    <tr>
                      <th>Code</th>
                      <th>Course</th>
                      <th>Level</th>
                      <th>Credits</th>
                    </tr>
                  </thead>

                  <tbody>
                    {dept.courses.map((c) => (
                                              <tr key={c.code}>
                        <td className="mono">{c.code}</td>

                        <td>{c.title}</td>

                        <td>
                          <span
                            className={`level-tag level-tag--${c.level.toLowerCase()}`}
                          >
                            {c.level}
                          </span>
                        </td>

                        <td className="mono">{c.credits}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="faculty">
        <div className="section__inner">

          <span className="section__eyebrow">Faculty</span>

          <h2>Department Chairs &amp; Faculty Highlights</h2>

          <div className="faculty__grid">
            {faculty.map((f) => (
              <article className="faculty-card" key={f.name}>

                <div
                  className="faculty-card__avatar"
                  aria-hidden="true"
                >
                  {f.initials}
                </div>

                <h3>{f.name}</h3>

                <span className="faculty-card__role">
                  {f.role}
                </span>

                <span className="faculty-card__credentials mono">
                  {f.credentials}
                </span>

                <p>{f.bio}</p>

              </article>
            ))}
          </div>

        </div>
      </section>

      <section className="acad-cta">
        <div className="section__inner acad-cta__inner">

          <div>
            <h2>Want the full four-year plan?</h2>

            <p>
              Our admissions team will walk you through course
              sequencing during your visit.
            </p>
          </div>

          <a
            href="mailto:admissions@ridgeviewacademy.edu"
            className="btn btn--primary btn--large"
          >
            Talk to Admissions
          </a>

        </div>
      </section>

    </main>
  );
}