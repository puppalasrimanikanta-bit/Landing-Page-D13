import "./Event.css";

function Event() {
  return (
    <div className="events-banner">
      <div className="overlay">
        <h1>School Events</h1>
        <p>
          Discover exciting academic, cultural, and sports events happening in
          our school.
        </p>

        <div className="events-container">

          <div className="event-card">
            <img
              src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80"
              alt="Annual Day"
            />
            <h3>Annual Day</h3>
            <p>
              Celebrate our students' achievements with cultural performances,
              awards, and entertainment.
            </p>
            <button>Read More</button>
          </div>

          <div className="event-card">
            <img
              src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=800&q=80"
              alt="Sports Day"
            />
            <h3>Sports Day</h3>
            <p>
              Encourage teamwork and fitness through exciting indoor and outdoor
              sports competitions.
            </p>
            <button>Read More</button>
          </div>

          <div className="event-card">
            <img
              src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80"
              alt="Science Fair"
            />
            <h3>Science Fair</h3>
            <p>
              Students present innovative science projects and creative ideas to
              inspire learning.
            </p>
            <button>Read More</button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Event;