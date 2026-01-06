export default function Card({ children }) {
  return <div style={styles.card}>{children}</div>;
}

const styles = {
  card: {
    border: "1px solid #ddd",
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    background: "#fff",
  },
};
