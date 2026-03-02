import { useState, useContext, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { EventContext } from "../context/EventContext";

/* ─── Inline SVG Icons (all with explicit pixel sizing) ─── */
const BackIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16, minWidth: 16, flexShrink: 0 }}>
    <line x1="19" y1="12" x2="5" y2="12" />
    <polyline points="12 19 5 12 12 5" />
  </svg>
);

const SaveIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 18, height: 18, minWidth: 18, flexShrink: 0 }}>
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const TitleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 14, height: 14, minWidth: 14, flexShrink: 0 }}>
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);

const CalendarSmIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 14, height: 14, minWidth: 14, flexShrink: 0 }}>
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const PinSmIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 14, height: 14, minWidth: 14, flexShrink: 0 }}>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const TagSmIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 14, height: 14, minWidth: 14, flexShrink: 0 }}>
    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
    <line x1="7" y1="7" x2="7.01" y2="7" />
  </svg>
);

const UserSmIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 14, height: 14, minWidth: 14, flexShrink: 0 }}>
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const DocSmIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 14, height: 14, minWidth: 14, flexShrink: 0 }}>
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
  </svg>
);

/* ─── Form Label Component ─── */
function FormLabel({ htmlFor, children, icon }) {
  return (
    <label htmlFor={htmlFor} className="flex items-center gap-2 text-sm font-semibold text-primary-600 mb-2">
      {icon && <span className="text-primary-400 inline-flex">{icon}</span>}
      {children}
    </label>
  );
}

/* ─── Create / Edit Event Component ─── */
function CreateEvent() {
  const { events, setEvents } = useContext(EventContext);
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);

  const [formData, setFormData] = useState({
    title: "",
    date: "",
    location: "",
    type: "Fitness",
    host: "",
    description: "",
  });

  useEffect(() => {
    if (isEditMode) {
      const existingEvent = events.find((event) => event.id === Number(id));
      if (existingEvent) setFormData(existingEvent);
    }
  }, [id, events, isEditMode]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditMode) {
      const updatedEvents = events.map((event) =>
        event.id === Number(id) ? { ...event, ...formData } : event
      );
      setEvents(updatedEvents);
    } else {
      const newEvent = { id: Date.now(), ...formData };
      setEvents([...events, newEvent]);
    }
    navigate("/");
  };

  return (
    <div className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">

        {/* ── Back Link ── */}
        <Link to="/" className="btn-ghost mb-6 inline-flex animate-fade-in" id="back-to-home">
          <BackIcon />
          Back to Events
        </Link>

        {/* ── Form Card ── */}
        <div className="glass-card p-8 sm:p-10 animate-slide-up">

          {/* Header */}
          <div className="mb-8">
            <p className="text-primary-400 font-semibold text-xs tracking-widest uppercase mb-2">
              {isEditMode ? "Edit Mode" : "New Event"}
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-primary-900 leading-tight">
              {isEditMode ? "Edit Event" : "Create Event"}
            </h1>
            <p className="text-primary-400 text-sm mt-2">
              {isEditMode
                ? "Update the event information below."
                : "Fill in the details to create a new community event."}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5" id="event-form">

            {/* Title */}
            <div>
              <FormLabel htmlFor="title" icon={<TitleIcon />}>Event Title</FormLabel>
              <input
                id="title"
                type="text"
                name="title"
                placeholder="e.g. Morning Yoga in the Park"
                value={formData.title}
                onChange={handleChange}
                required
                className="input-field"
              />
            </div>

            {/* Date & Location Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <FormLabel htmlFor="date" icon={<CalendarSmIcon />}>Date</FormLabel>
                <input
                  id="date"
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className="input-field"
                />
              </div>
              <div>
                <FormLabel htmlFor="location" icon={<PinSmIcon />}>Location</FormLabel>
                <input
                  id="location"
                  type="text"
                  name="location"
                  placeholder="e.g. Cubbon Park, Bangalore"
                  value={formData.location}
                  onChange={handleChange}
                  required
                  className="input-field"
                />
              </div>
            </div>

            {/* Category & Host Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <FormLabel htmlFor="type" icon={<TagSmIcon />}>Category</FormLabel>
                <select
                  id="type"
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="input-field appearance-none cursor-pointer"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%238b5cf6' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right 0.75rem center',
                    backgroundSize: '1.25rem',
                    paddingRight: '2.5rem',
                  }}
                >
                  <option value="Fitness">Fitness</option>
                  <option value="Music">Music</option>
                </select>
              </div>
              <div>
                <FormLabel htmlFor="host" icon={<UserSmIcon />}>Host Name</FormLabel>
                <input
                  id="host"
                  type="text"
                  name="host"
                  placeholder="e.g. Yoga with Anu"
                  value={formData.host}
                  onChange={handleChange}
                  required
                  className="input-field"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <FormLabel htmlFor="description" icon={<DocSmIcon />}>Description</FormLabel>
              <textarea
                id="description"
                name="description"
                placeholder="Describe what attendees can expect..."
                value={formData.description}
                onChange={handleChange}
                required
                rows={4}
                className="input-field resize-none"
              />
            </div>

            {/* Divider */}
            <div className="h-px bg-gradient-to-r from-transparent via-primary-200/60 to-transparent" />

            {/* Submit */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button type="submit" className="btn-primary flex-1" id="submit-event-btn">
                <SaveIcon />
                {isEditMode ? "Update Event" : "Create Event"}
              </button>
              <Link to="/" className="btn-ghost flex-1 text-center justify-center" id="cancel-btn">
                Cancel
              </Link>
            </div>
          </form>
        </div>

        {/* ── Footer ── */}
        <footer className="mt-12 pb-6 text-center">
          <p className="text-primary-300 text-xs tracking-wide">
            &copy; 2025 EventFlow &middot; Built with React
          </p>
        </footer>
      </div>
    </div>
  );
}

export default CreateEvent;