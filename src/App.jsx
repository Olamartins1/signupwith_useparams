import React from "react";
import Signup from "./Signup";
import Homepage from "./Homepage";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Homepage />} />
        {/* <Route path="/home" element={<Homepage />} /> */}
        {/* <Route path="/login" element={<Login />} /> */}
        <Route path="/signup" element={<Signup />} />
        <Route
          path="/home/:name/:email/:address/:phone"
          element={<Homepage />}
        />
        {/* <Route path="/" element={<Signup />} /> */}
        {/* <Route path="/navigate" element={<Navigatepage />} /> */}
      </Routes>
    </Router>
  );
};

export default App;
