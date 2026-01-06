import { useState } from "react";
import ProductList from "./components/ProductList.jsx";

export default function App() {
  const [showProducts, setShowProducts] = useState(true);
  const [name, setName] = useState("");

  function handleToggle() {
    setShowProducts((prev) => !prev);
  }

  function handleNameChange(e) {
    setName(e.target.value);
  }

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>React Product Dashboard</h1>

      <button onClick={handleToggle} style={styles.button}>
        {showProducts ? "Hide Products" : "Show Products"}
      </button>

      <div style={styles.inputRow}>
        <label style={styles.label} htmlFor="nameInput">
          Your name:
        </label>
        <input
          id="nameInput"
          type="text"
          value={name}
          onChange={handleNameChange}
          placeholder="Type your name..."
          style={styles.input}
        />
      </div>

      <p style={styles.hello}>Hello, {name}</p>

      {showProducts && <ProductList />}
    </div>
  );
}

const styles = {
  page: {
    maxWidth: 700,
    margin: "40px auto",
    padding: 20,
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif',
  },
  title: { marginBottom: 16 },
  button: {
    padding: "10px 14px",
    border: "1px solid #333",
    background: "white",
    borderRadius: 8,
    cursor: "pointer",
    marginBottom: 18,
  },
  inputRow: { display: "flex", alignItems: "center", gap: 10 },
  label: { fontWeight: 600 },
  input: {
    flex: 1,
    padding: "10px 12px",
    border: "1px solid #aaa",
    borderRadius: 8,
  },
  hello: { marginTop: 14, marginBottom: 18, fontSize: 18 },
};
