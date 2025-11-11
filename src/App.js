import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import AddDeal from "./pages/AddDeal";
import EditDeal from "./pages/EditDeal";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddDeal />} />
        <Route path="/edit/:id" element={<EditDeal />} />
      </Routes>
    </Router>
  );
}

export default App;
