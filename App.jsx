import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';

const Dummy = ({ title }) => <div className="p-6 text-center">{title} Page</div>;

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<Dummy title="Create Post" />} />
        <Route path="/dashboard" element={<Dummy title="Admin Dashboard" />} />
        <Route path="/profile" element={<Dummy title="User Profile" />} />
      </Routes>
    </Router>
  );
}

export default App;