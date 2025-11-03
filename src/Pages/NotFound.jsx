import React from "react";
import Navbar from "../components/Navbar";

const NotFound = () => (
  <>
    <Navbar />
    <div style={{ textAlign: "center", marginTop: "80px" }}>
      <h1>404</h1>
      <p>Page not found</p>
    </div>
  </>
);

export default NotFound;
