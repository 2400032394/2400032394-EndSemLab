import { useState } from "react";
import EventCard from "./Components/EventCard";
import EventModal from "./Components/EventModal";

const eventsData = [
  {
    id: 1,
    title: "React Conference 2025",
    date: "12 Dec 2025",
    location: "Online",
    description:
      "A full-day event covering modern React, hooks, performance optimization, and real-world case studies.",
  },
  {
    id: 2,
    title: "JavaScript Bootcamp",
    date: "20 Dec 2025",
    location: "Mumbai",
    description:
      "Hands-on workshop to master JS fundamentals, async programming, and tooling.",
  },
  {
    id: 3,
    title: "Web Dev Meetup",
    date: "05 Jan 2026",
    location: "Bangalore",
    description:
      "Casual meetup for frontend and backend developers to network and share knowledge.",
  },
];

export default function App() {
  const [selectedEvent, setSelectedEvent] = useState(null); // store clicked event
  const [isModalOpen, setIsModalOpen] = useState(false); // control visibility

  const handleEventClick = (event) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedEvent(null);
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.heading}>Upcoming Events</h1>

      <div style={styles.cardGrid}>
        {eventsData.map((event) => (
          <EventCard
            key={event.id}
            event={event}
            onClick={() => handleEventClick(event)}
          />
        ))}
      </div>

      {/* Modal */}
      <EventModal
        isOpen={isModalOpen}
        event={selectedEvent}
        onClose={handleCloseModal}
      />
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    padding: "2rem",
    fontFamily: "system-ui, sans-serif",
    backgroundColor: "#f5f5f5",
  },
  heading: {
    marginBottom: "1.5rem",
  },
  cardGrid: {
    display: "grid",
    gap: "1rem",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  },
};
