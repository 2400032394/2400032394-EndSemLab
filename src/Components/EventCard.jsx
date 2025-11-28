export default function EventCard({ event, onClick }) {
  return (
    <div style={styles.card} onClick={onClick}>
      <h2 style={styles.title}>{event.title}</h2>
      <p style={styles.meta}>{event.date}</p>
      <p style={styles.meta}>{event.location}</p>
      <button style={styles.button}>View Details</button>
    </div>
  );
}

const styles = {
  card: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    padding: "1rem",
    boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
    cursor: "pointer",
    transition: "transform 0.15s ease, box-shadow 0.15s ease",
  },
  title: {
    marginBottom: "0.5rem",
    fontSize: "1.1rem",
  },
  meta: {
    margin: "0.1rem 0",
    fontSize: "0.9rem",
    color: "#555",
  },
  button: {
    marginTop: "0.75rem",
    padding: "0.4rem 0.8rem",
    borderRadius: "999px",
    border: "none",
    fontSize: "0.85rem",
    cursor: "pointer",
  },
};
