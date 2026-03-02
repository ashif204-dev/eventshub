import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { EventContext } from "../context/EventContext";

/* ─── Inline SVG Icons (all constrained to w-4/h-4 or w-5/h-5) ─── */
const CalendarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16, minWidth: 16, flexShrink: 0 }}>
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const LocationIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16, minWidth: 16, flexShrink: 0 }}>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 20, height: 20, minWidth: 20, flexShrink: 0 }}>
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const PlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 18, height: 18, minWidth: 18, flexShrink: 0 }}>
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16, minWidth: 16, flexShrink: 0 }}>
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const ChevronLeftIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16, minWidth: 16, flexShrink: 0 }}>
    <polyline points="15 18 9 12 15 6" />
  </svg>
);

const ChevronRightIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16, minWidth: 16, flexShrink: 0 }}>
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

/* ─── SVG Filter Icons (small, 14px) ─── */
const SparklesIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style={{ width: 14, height: 14, minWidth: 14, flexShrink: 0 }}>
    <path d="M12 2L13.09 8.26L18 6L14.74 10.91L21 12L14.74 13.09L18 18L13.09 15.74L12 22L10.91 15.74L6 18L9.26 13.09L3 12L9.26 10.91L6 6L10.91 8.26L12 2Z" />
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

/* ─── Badge Color by Category ─── */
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
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

/* ─── Home Component ─── */
function Home() {
  const { events } = useContext(EventContext);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const eventsPerPage = 6;

  const filteredEvents = events
    .filter((event) => (filter === "All" ? true : event.type === filter))
    .filter((event) =>
      event.title.toLowerCase().includes(search.toLowerCase())
    );

  const indexOfLast = currentPage * eventsPerPage;
  const indexOfFirst = indexOfLast - eventsPerPage;
  const currentEvents = filteredEvents.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredEvents.length / eventsPerPage);

  return (
    <div className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        {/* ── Hero Header ── */}
        <header className="animate-fade-in mb-10 sm:mb-14">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
            <div>
              <p className="text-primary-400 font-semibold text-sm tracking-widest uppercase mb-2">
                EventFlow
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-primary-700 via-primary-500 to-primary-400 bg-clip-text text-transparent leading-tight">
                Explore Events
              </h1>
              <p className="mt-3 text-primary-400 text-base sm:text-lg max-w-xl">
                Discover community events near you — fitness, music, and more.
              </p>
            </div>
            <Link to="/create" className="btn-accent shrink-0" id="create-event-btn">
              <PlusIcon />
              Create Event
            </Link>
          </div>

          {/* ── Search Bar ── */}
          <div className="relative max-w-xl">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-primary-400">
              <SearchIcon />
            </div>
            <input
              id="search-events"
              type="text"
              placeholder="Search events by name..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
              className="search-input"
            />
          </div>
        </header>

        {/* ── Filter Pills ── */}
        <div className="animate-slide-up flex flex-wrap gap-2 mb-8" role="group" aria-label="Filter events by category">
          {["All", "Fitness", "Music"].map((type) => (
            <button
              key={type}
              onClick={() => { setFilter(type); setCurrentPage(1); }}
              className={`filter-pill ${filter === type ? "filter-pill-active" : "filter-pill-inactive"
                }`}
              id={`filter-${type.toLowerCase()}`}
            >
              <span className="inline-flex items-center gap-1.5">
                {type === "All" && <SparklesIcon />}
                {type === "Fitness" && <DumbbellIcon />}
                {type === "Music" && <MusicNoteIcon />}
                {type}
              </span>
            </button>
          ))}
        </div>

        {/* ── Events Grid ── */}
        {currentEvents.length === 0 ? (
          <div className="animate-fade-in text-center py-20">
            <div className="text-5xl mb-4" role="img" aria-label="search">
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="mx-auto text-primary-300" style={{ width: 48, height: 48 }}>
                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </div>
            <p className="text-primary-400 text-lg font-medium">No events found</p>
            <p className="text-primary-300 text-sm mt-1">Try a different search or filter</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentEvents.map((event, index) => (
              <div
                key={event.id}
                className={`glass-card overflow-hidden flex flex-col opacity-0 animate-slide-up stagger-${Math.min(index + 1, 6)}`}
              >
                {/* Card Image */}
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={getEventImage(event.type)}
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                  {/* Badge overlay */}
                  <div className="absolute top-3 left-3">
                    <span className={getBadgeClass(event.type)}>
                      <span className="inline-flex items-center gap-1">
                        {event.type === "Fitness" ? <DumbbellIcon /> : <MusicNoteIcon />}
                        {event.type}
                      </span>
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 flex flex-col flex-1">
                  {/* Title */}
                  <h2 className="text-lg font-bold text-primary-900 mb-3 leading-snug">
                    {event.title}
                  </h2>

                  {/* Meta */}
                  <div className="space-y-2 mb-5 flex-1">
                    <div className="flex items-center gap-2 text-sm text-primary-400">
                      <CalendarIcon />
                      <span>{formatDate(event.date)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-primary-400">
                      <LocationIcon />
                      <span>{event.location}</span>
                    </div>
                  </div>

                  {/* CTA */}
                  <Link
                    to={`/event/${event.id}`}
                    className="btn-primary w-full text-center"
                    id={`view-event-${event.id}`}
                  >
                    View Details
                    <ArrowRightIcon />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── Pagination ── */}
        {totalPages > 1 && (
          <div className="animate-fade-in mt-10 flex items-center justify-center gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="page-btn page-btn-inactive disabled:opacity-40 disabled:cursor-not-allowed"
              id="page-prev"
            >
              <ChevronLeftIcon />
            </button>

            {[...Array(totalPages)].map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPage(index + 1)}
                className={`page-btn ${currentPage === index + 1
                    ? "page-btn-active"
                    : "page-btn-inactive"
                  }`}
                id={`page-${index + 1}`}
              >
                {index + 1}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="page-btn page-btn-inactive disabled:opacity-40 disabled:cursor-not-allowed"
              id="page-next"
            >
              <ChevronRightIcon />
            </button>
          </div>
        )}

        {/* ── Footer ── */}
        <footer className="mt-16 pb-6 text-center">
          <p className="text-primary-300 text-xs tracking-wide">
            &copy; 2025 EventFlow &middot; Built with React
          </p>
        </footer>
      </div>
    </div>
  );
}

export default Home;