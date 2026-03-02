import { useParams, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { EventContext } from "../context/EventContext";

/* ─── Inline SVG Icons (all with explicit pixel sizing) ─── */
const CalendarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ width: 20, height: 20, minWidth: 20, flexShrink: 0 }}>
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const LocationIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ width: 20, height: 20, minWidth: 20, flexShrink: 0 }}>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const UserIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ width: 20, height: 20, minWidth: 20, flexShrink: 0 }}>
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const TagIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ width: 20, height: 20, minWidth: 20, flexShrink: 0 }}>
    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
    <line x1="7" y1="7" x2="7.01" y2="7" />
  </svg>
);

const BackIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16, minWidth: 16, flexShrink: 0 }}>
    <line x1="19" y1="12" x2="5" y2="12" />
    <polyline points="12 19 5 12 12 5" />
  </svg>
);

const DumbbellIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 14, height: 14, minWidth: 14, flexShrink: 0 }}>
    <path d="M6.5 6.5h11M6 12h12M17.5 17.5h-11M4 10v4M20 10v4M2 11v2M22 11v2" />
  </svg>
);

const MusicNoteIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 14, height: 14, minWidth: 14, flexShrink: 0 }}>
    <path d="M9 18V5l12-2v13" />
    <circle cx="6" cy="18" r="3" />
    <circle cx="18" cy="16" r="3" />
  </svg>
);

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16, minWidth: 16, flexShrink: 0 }}>
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const PencilIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16, minWidth: 16, flexShrink: 0 }}>
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);

const TrashIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16, minWidth: 16, flexShrink: 0 }}>
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
  </svg>
);

/* ─── Badge Color ─── */
function getBadgeClass(type) {
  switch (type) {
    case "Fitness": return "badge badge-fitness";
    case "Music": return "badge badge-music";
    default: return "badge badge-default";
  }
}

/* ─── Get Event Image by Category ─── */
function getEventImage(type) {
  switch (type) {
    case "Fitness": return "/fitness.png";
    case "Music": return "/music.png";
    default: return "/fitness.png";
  }
}

/* ─── Format Date ─── */
function formatDate(dateString) {
  const date = new Date(dateString + "T00:00:00");
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

/* ─── Event Details Component ─── */
function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { events, setEvents } = useContext(EventContext);
  const event = events.find((e) => e.id === Number(id));

  const handleDelete = () => {
    const updatedEvents = events.filter((e) => e.id !== Number(id));
    setEvents(updatedEvents);
    navigate("/");
  };

  /* ── Not Found State ── */
  if (!event) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="glass-card p-10 text-center max-w-md animate-scale-in">
          <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-primary-400" style={{ width: 32, height: 32 }}>
              <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-primary-900 mb-2">Event Not Found</h2>
          <p className="text-primary-400 mb-6">
            This event may have been removed or doesn&apos;t exist.
          </p>
          <button onClick={() => navigate("/")} className="btn-primary" id="go-back-btn">
            <BackIcon />
            Back to Events
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">

        {/* ── Back Button ── */}
        <button
          onClick={() => navigate(-1)}
          className="btn-ghost mb-6 animate-fade-in"
          id="back-btn"
        >
          <BackIcon />
          Back
        </button>

        {/* ── Detail Card ── */}
        <div className="glass-card overflow-hidden animate-slide-up">

          {/* Hero Image */}
          <div className="relative h-56 sm:h-64 overflow-hidden">
            <img
              src={getEventImage(event.type)}
              alt={event.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
            <div className="absolute bottom-4 left-6 right-6">
              <span className={getBadgeClass(event.type)}>
                <span className="inline-flex items-center gap-1">
                  {event.type === "Fitness" ? <DumbbellIcon /> : <MusicNoteIcon />}
                  {event.type}
                </span>
              </span>
            </div>
          </div>

          <div className="p-8 sm:p-10">
            {/* Title */}
            <h1 className="text-3xl sm:text-4xl font-extrabold text-primary-900 leading-tight mb-6">
              {event.title}
            </h1>

            {/* Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="flex items-center gap-3 p-4 rounded-xl bg-primary-50/60 border border-primary-100/50">
                <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center text-primary-500 shrink-0">
                  <CalendarIcon />
                </div>
                <div>
                  <p className="text-xs font-medium text-primary-400 uppercase tracking-wider">Date</p>
                  <p className="text-sm font-semibold text-primary-800">{formatDate(event.date)}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 rounded-xl bg-primary-50/60 border border-primary-100/50">
                <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center text-primary-500 shrink-0">
                  <LocationIcon />
                </div>
                <div>
                  <p className="text-xs font-medium text-primary-400 uppercase tracking-wider">Location</p>
                  <p className="text-sm font-semibold text-primary-800">{event.location}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 rounded-xl bg-primary-50/60 border border-primary-100/50">
                <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center text-primary-500 shrink-0">
                  <UserIcon />
                </div>
                <div>
                  <p className="text-xs font-medium text-primary-400 uppercase tracking-wider">Host</p>
                  <p className="text-sm font-semibold text-primary-800">{event.host}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 rounded-xl bg-primary-50/60 border border-primary-100/50">
                <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center text-primary-500 shrink-0">
                  <TagIcon />
                </div>
                <div>
                  <p className="text-xs font-medium text-primary-400 uppercase tracking-wider">Category</p>
                  <p className="text-sm font-semibold text-primary-800">{event.type}</p>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-gradient-to-r from-transparent via-primary-200/60 to-transparent mb-6" />

            {/* Description */}
            <div className="mb-8">
              <h2 className="text-sm font-semibold text-primary-500 uppercase tracking-wider mb-3">About this event</h2>
              <p className="text-primary-700 leading-relaxed">{event.description}</p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3">
              <button className="btn-accent flex-1 min-w-[120px]" id="rsvp-btn">
                <CheckIcon />
                RSVP
              </button>
              <button
                onClick={() => navigate(`/edit/${event.id}`)}
                className="btn-warning flex-1 min-w-[120px]"
                id="edit-event-btn"
              >
                <PencilIcon />
                Edit
              </button>
              <button
                onClick={handleDelete}
                className="btn-danger flex-1 min-w-[120px]"
                id="delete-event-btn"
              >
                <TrashIcon />
                Delete
              </button>
            </div>
          </div>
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

export default EventDetails;