export default function EventModal({ isOpen, event, onClose }) {
  if (!isOpen || !event) return null; // don't render anything if closed

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div
        style={styles.modal}
        onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
      >
        <h2 style={styles.title}>{event.title}</h2>
        <p style={styles.meta}>
          <strong>Date:</strong> {event.date}
        </p>
        <p style={styles.meta}>
          <strong>Location:</strong> {event.location}
        </p>
        <p style={styles.description}>{event.description}</p>

        <button style={styles.closeButton} onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    backgroundColor: "rgba(0,0,0,0.45)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 999,
  },
  modal: {
    backgroundColor: "#fff",
    borderRadius: "16px",
    padding: "1.5rem",
    maxWidth: "400px",
    width: "90%",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
  },
  title: {
    marginBottom: "0.5rem",
  },
  meta: {
    margin: "0.25rem 0",
    fontSize: "0.9rem",
    color: "#444",
  },
  description: {
    marginTop: "0.75rem",
    marginBottom: "1rem",
    fontSize: "0.95rem",
  },
  closeButton: {
    padding: "0.4rem 0.9rem",
    borderRadius: "999px",
    border: "none",
    cursor: "pointer",
    fontSize: "0.9rem",
  },
};
