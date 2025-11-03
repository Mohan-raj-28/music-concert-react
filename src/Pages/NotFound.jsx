import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => (
  <div style={styles.container}>
    <h1 style={styles.title}>404 - Page Not Found</h1>
    <p style={styles.text}>Looks like this page wandered off backstage.</p>
    <Link to="/" style={styles.link}>
      Go Back Home
    </Link>
  </div>
);

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #2e026d, #15162c)",
    color: "#fff",
    textAlign: "center",
  },
  title: {
    fontSize: "3rem",
    marginBottom: "1rem",
  },
  text: {
    fontSize: "1.2rem",
    marginBottom: "2rem",
  },
  link: {
    textDecoration: "none",
    backgroundColor: "#6d28d9",
    color: "#fff",
    padding: "0.8rem 1.5rem",
    borderRadius: "8px",
    transition: "0.3s",
  },
};

export default NotFound;
