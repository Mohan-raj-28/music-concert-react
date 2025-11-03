import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import Events from "./Pages/Events";
import NotFound from "./Pages/NotFound";


const App = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/events" element={<Events />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
);

export default App;

