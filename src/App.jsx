import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronDown,
  Compass,
  Heart,
  MapPin,
  Menu,
  Minus,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  X,
} from "lucide-react";
import { destinations, packages } from "./data.js";

const money = (amount) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(amount);

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <a className="brand" href="#" aria-label="Roamly home">
        <span className="brand-mark"><Compass size={21} strokeWidth={2.2} /></span>
        roamly<span className="brand-period">.</span>
      </a>
      <button className="menu-toggle icon-button" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <X size={21} /> : <Menu size={21} />}
      </button>
      <nav className={menuOpen ? "main-nav nav-open" : "main-nav"}>
        <a href="#destinations" onClick={() => setMenuOpen(false)}>Explore</a>
        <a href="#experiences" onClick={() => setMenuOpen(false)}>Experiences</a>
        <a href="#about" onClick={() => setMenuOpen(false)}>Our story</a>
      </nav>
      <div className="header-actions">
        <button className="sign-in">Sign in</button>
        <a className="host-link" href="#about">Become a host <ArrowUpRight size={14} /></a>
      </div>
    </header>
  );
}

function Hero({ onSearch }) {
  const [query, setQuery] = useState("");

  function submitSearch(event) {
    event.preventDefault();
    onSearch(query);
    document.getElementById("destinations")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section className="hero">
      <div className="hero-photo" />
      <div className="hero-shade" />
      <div className="hero-content">
        <div className="eyebrow hero-eyebrow"><span /> YOUR NEXT CHAPTER STARTS HERE</div>
        <h1>Find your<br />somewhere<span>.</span></h1>
        <p>Thoughtful trips for the places that stay with you.</p>
        <a className="hero-discover" href="#destinations">Discover our journeys <ArrowDown size={16} /></a>
      </div>
      <form className="hero-search" onSubmit={submitSearch}>
        <label className="search-destination">
          <span className="search-icon"><MapPin size={18} /></span>
          <span className="field-copy">
            <span className="field-label">Where to?</span>
            <input
              aria-label="Search destinations"
              placeholder="Try “Kyoto” or “the coast”"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </span>
        </label>
        <div className="search-divider" />
        <div className="search-date">
          <CalendarDays size={18} />
          <span><span className="field-label">When</span><span className="field-value">Anytime</span></span>
          <ChevronDown size={15} className="muted-icon" />
        </div>
        <button className="search-button" type="submit"><Search size={18} /><span>Find a trip</span></button>
      </form>
      <div className="hero-note"><span className="note-line" /> A DIFFERENT KIND OF GETAWAY</div>
    </section>
  );
}

function DestinationCard({ destination, onBook }) {
  // Intentional practice bug: this local state resets when a filter unmounts the card.
  const [saved, setSaved] = useState(false);

  return (
    <article className="destination-card">
      <div className="destination-image-wrap">
        <img src={destination.image} alt={`${destination.name}, ${destination.country}`} className="destination-image" />
        <span className="destination-badge">{destination.badge}</span>
        <button className={`save-button ${saved ? "saved" : ""}`} aria-label={saved ? "Remove from saved trips" : "Save trip"} onClick={() => setSaved(!saved)}>
          <Heart size={17} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="destination-info">
        <div className="destination-heading">
          <div>
            <h3>{destination.name}</h3>
            <p><MapPin size={13} /> {destination.country} <span className="dot-separator">·</span> {destination.days} days</p>
          </div>
          <span className="rating"><Star size={14} fill="currentColor" /> {destination.rating}</span>
        </div>
        <p className="destination-description">{destination.description}</p>
        <div className="card-bottom">
          <div><strong>{money(destination.price)}</strong><span> / person</span></div>
          <button className="text-button" onClick={() => onBook(destination)}>Explore <ArrowRight size={15} /></button>
        </div>
      </div>
    </article>
  );
}

function Destinations({ searchQuery, onBook }) {
  const [activeFilter, setActiveFilter] = useState("All places");
  const filters = ["All places", "Europe", "Asia", "Africa", "South America"];
  const filteredDestinations = useMemo(() => {
    return destinations.filter((destination) => {
      const matchesRegion = activeFilter === "All places" || destination.region === activeFilter;
      // Intentional practice bug: search checks descriptive copy, not destination names.
      const matchesSearch = !searchQuery || destination.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesRegion && matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  return (
    <section className="section destinations-section" id="destinations">
      <div className="section-heading">
        <div>
          <div className="eyebrow"><span className="eyebrow-mark">✳</span> FIND YOUR PLACE</div>
          <h2>Somewhere worth<br className="desktop-break" /> getting lost.</h2>
        </div>
        <p className="section-intro">Small-group journeys, thoughtfully put together.<br />Big on feeling. Never just a checklist.</p>
      </div>
      <div className="destination-toolbar">
        <div className="filter-list" role="tablist" aria-label="Filter by region">
          {filters.map((filter) => (
            <button key={filter} role="tab" aria-selected={activeFilter === filter} className={activeFilter === filter ? "filter-chip active" : "filter-chip"} onClick={() => setActiveFilter(filter)}>
              {filter}
            </button>
          ))}
        </div>
        <span className="results-count">{searchQuery ? `Results for “${searchQuery}”` : "Handpicked for you"}</span>
      </div>
      {filteredDestinations.length > 0 ? (
        <div className="destination-grid">
          {filteredDestinations.map((destination) => <DestinationCard key={destination.id} destination={destination} onBook={onBook} />)}
        </div>
      ) : (
        <div className="empty-results">
          <Search size={23} />
          <h3>No places found just yet</h3>
          <p>Try a different search or browse all of our journeys.</p>
          <button className="text-button" onClick={() => window.dispatchEvent(new CustomEvent("clear-search"))}>See all places <ArrowRight size={15} /></button>
        </div>
      )}
      <a className="all-journeys" href="#experiences">View all journeys <ArrowRight size={16} /></a>
    </section>
  );
}

function StoryBanner() {
  return (
    <section className="story-banner" id="about">
      <img src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=2000&q=85" alt="Mountain lake at golden hour" />
      <div className="story-overlay" />
      <div className="story-content">
        <div className="eyebrow story-eyebrow"><Sparkles size={14} /> TRAVEL, WITH A LITTLE MORE SOUL</div>
        <h2>Go a little further.<br /><em>Feel a lot more.</em></h2>
        <a href="#experiences" className="story-link">The Roamly difference <ArrowUpRight size={16} /></a>
      </div>
      <div className="story-caption"><span>46°48' N, 9°50' E</span><span>Somewhere in the Swiss Alps</span></div>
    </section>
  );
}

function Experiences({ onBook }) {
  return (
    <section className="section experiences-section" id="experiences">
      <div className="experiences-heading">
        <div>
          <div className="eyebrow"><span className="eyebrow-mark">✳</span> A GOOD PLACE TO START</div>
          <h2>Journeys with<br />a point of view.</h2>
        </div>
        <p>All the good bits, already thought through.<br />Just bring your sense of wonder.</p>
      </div>
      <div className="package-grid">
        {packages.map((item, index) => (
          <article className={`package-card package-${index + 1}`} key={item.name}>
            <img src={item.image} alt="" />
            <div className="package-gradient" />
            <div className="package-topline"><span>{item.tag}</span><span><ArrowUpRight size={16} /></span></div>
            <div className="package-copy">
              <span className="package-kicker">THE ROAMLY EDIT</span>
              <h3>{item.name}</h3>
              <p>{item.detail}</p>
              <div className="package-footer">
                <span>From <strong>{money(item.price)}</strong> / person</span>
                <button aria-label={`Book ${item.name}`} onClick={() => onBook(destinations[index === 0 ? 1 : 0])}><ArrowRight size={17} /></button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function TrustStrip() {
  return (
    <section className="trust-strip">
      <div className="trust-item"><ShieldCheck size={19} /><span>Thoughtfully vetted stays</span></div>
      <div className="trust-item"><Users size={19} /><span>Small groups, always</span></div>
      <div className="trust-item"><Heart size={19} /><span>Local, in all the right ways</span></div>
      <div className="trust-review"><Star size={15} fill="currentColor" /> <strong>4.9/5</strong><span>from 2,400+ happy travellers</span></div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <a className="brand footer-brand" href="#"><span className="brand-mark"><Compass size={20} /></span> roamly<span className="brand-period">.</span></a>
      <p>Go well. Come back different.</p>
      <div className="footer-links"><a href="#about">About</a><a href="#experiences">Journeys</a><a href="mailto:hello@roamly.example">Get in touch</a></div>
      <span className="copyright">© 2025 Roamly Travel Co.</span>
    </footer>
  );
}

function BookingModal({ destination, onClose }) {
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);
  const [departure, setDeparture] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState(null);
  const total = adults + children + infants * 2;

  function adjust(setter, value, change, minimum = 0, maximum = 9) {
    setter(Math.min(maximum, Math.max(minimum, value + change)));
  }

  function submitBooking(event) {
    event.preventDefault();
    // Intentional practice bug: dates are required but never checked for order or whether they are in the past.
    if (!departure || !returnDate) {
      setError("Choose your travel dates to continue.");
      return;
    }
    setError("");
    // Intentional practice bug: confirmation always names the first destination in the list.
    setConfirmation({ destination: destinations[0], departure, returnDate, total });
  }

  if (confirmation) {
    return (
      <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
        <section className="booking-modal confirmation-modal" role="dialog" aria-modal="true" aria-labelledby="confirmation-title">
          <button className="modal-close icon-button" onClick={onClose} aria-label="Close confirmation"><X size={20} /></button>
          <div className="confirmation-icon"><Check size={25} /></div>
          <div className="eyebrow centered-eyebrow">IT'S HAPPENING</div>
          <h2 id="confirmation-title">Your next chapter<br />is calling.</h2>
          <p className="confirmation-lede">We've saved your trip details. Our travel team will be in touch shortly.</p>
          <div className="confirmation-summary">
            <div><span>Destination</span><strong>{confirmation.destination.name}, {confirmation.destination.country}</strong></div>
            <div><span>Dates</span><strong>{confirmation.departure} — {confirmation.returnDate}</strong></div>
            <div><span>Travellers</span><strong>{confirmation.total} people</strong></div>
            <div><span>Estimated total</span><strong>{money(confirmation.destination.price * confirmation.total)}</strong></div>
          </div>
          <button className="primary-button full-button" onClick={onClose}>Back to exploring <ArrowRight size={17} /></button>
          <p className="confirmation-reference">A little note from us is on its way · #RM-20481</p>
        </section>
      </div>
    );
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title">
        <button className="modal-close icon-button" onClick={onClose} aria-label="Close booking"><X size={20} /></button>
        <button className="back-link" onClick={onClose}><ArrowLeft size={15} /> Keep exploring</button>
        <div className="booking-heading">
          <div className="eyebrow"><span className="eyebrow-mark">✳</span> LET'S MAKE IT HAPPEN</div>
          <h2 id="booking-title">A little more<br />{destination.name}.</h2>
          <p>{destination.country} <span>·</span> {destination.days} days <span>·</span> from {money(destination.price)} / person</p>
        </div>
        <form className="booking-form" onSubmit={submitBooking}>
          <div className="date-fields">
            <label className="form-field">
              <span><CalendarDays size={16} /> Departure</span>
              <input aria-label="Departure date" type="date" value={departure} onChange={(event) => setDeparture(event.target.value)} />
            </label>
            <label className="form-field">
              <span><CalendarDays size={16} /> Return</span>
              <input aria-label="Return date" type="date" value={returnDate} onChange={(event) => setReturnDate(event.target.value)} />
            </label>
          </div>
          <div className="traveller-panel">
            <div className="traveller-panel-heading">
              <span><Users size={16} /> Travellers</span>
              <strong>{total} {total === 1 ? "traveller" : "travellers"}</strong>
            </div>
            {[
              ["Adults", "Ages 13+", adults, setAdults, 1],
              ["Children", "Ages 2–12", children, setChildren, 0],
              ["Infants", "Under 2", infants, setInfants, 0],
            ].map(([label, hint, value, setter, minimum]) => (
              <div className="traveller-row" key={label}>
                <div><strong>{label}</strong><span>{hint}</span></div>
                <div className="stepper">
                  <button type="button" aria-label={`Remove ${label.toLowerCase()}`} disabled={value <= minimum} onClick={() => adjust(setter, value, -1, minimum)}><Minus size={14} /></button>
                  <span>{value}</span>
                  <button type="button" aria-label={`Add ${label.toLowerCase()}`} onClick={() => adjust(setter, value, 1)}><Plus size={14} /></button>
                </div>
              </div>
            ))}
          </div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="booking-total"><span>Estimated from</span><strong>{money(destination.price * total)}</strong></div>
          <button className="primary-button full-button" type="submit">Continue to booking <ArrowRight size={17} /></button>
          <p className="booking-reassurance"><ShieldCheck size={14} /> No payment needed today</p>
        </form>
      </section>
    </div>
  );
}

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDestination, setSelectedDestination] = useState(null);

  useEffect(() => {
    const clearSearch = () => setSearchQuery("");
    window.addEventListener("clear-search", clearSearch);
    return () => window.removeEventListener("clear-search", clearSearch);
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero onSearch={setSearchQuery} />
        <TrustStrip />
        <Destinations searchQuery={searchQuery} onBook={setSelectedDestination} />
        <StoryBanner />
        <Experiences onBook={setSelectedDestination} />
      </main>
      <Footer />
      {selectedDestination && <BookingModal destination={selectedDestination} onClose={() => setSelectedDestination(null)} />}
    </>
  );
}
