import React from "react";
import SearchBar from "./component/searchBar";

export default function App() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Search Bar with Debounce</h1>
      <p style={styles.sub}>
        API call triggers only after user stops typing for <strong>500ms</strong>.
      </p>

      <SearchBar />
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "700px",
    margin: "40px auto",
    background: "white",
    padding: "24px",
    borderRadius: "10px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.12)",
    fontFamily: "system-ui, sans-serif"
  },
  title: {
    marginBottom: "10px"
  },
  sub: {
    marginBottom: "20px",
    color: "#4b5563"
  }
};
