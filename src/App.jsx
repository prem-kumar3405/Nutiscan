import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Leaf } from "lucide-react";

import ImageUpload from "./components/ImageUpload";
import AnalysisResult from "./components/AnalysisResult";
import FoodPlan from "./components/FoodPlan";
import ProgressTracker from "./components/ProgressTracker";

function LandingPage({ setEntered }) {
  const navigate = useNavigate();

  const handleEnter = () => {
    setEntered(true);
    navigate("/"); // redirect to Upload page
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-gradient-to-br from-green-400 via-emerald-400 to-lime-300 text-white">
      {/* Navbar */}
      <header className="fixed top-0 left-0 w-full bg-green-900/40 backdrop-blur-md shadow-md z-50">
        <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="bg-green-200 text-green-900 p-2 rounded-xl shadow">
              <Leaf size={22} />
            </div>
            <span className="text-xl md:text-2xl font-extrabold tracking-wide">
              Nutri<span className="text-green-200">Scan</span>
            </span>
          </div>

          {/* Nav Links */}
          <div className="hidden md:flex space-x-6 text-sm font-medium">
            <a href="#about" className="hover:text-green-200 transition">About</a>
            <a href="#features" className="hover:text-green-200 transition">Features</a>
            <a href="#contact" className="hover:text-green-200 transition">Contact</a>
          </div>

          {/* Enter App Button */}
          <button
            onClick={handleEnter}
            className="bg-green-200 text-green-900 px-4 py-2 rounded-lg font-semibold shadow hover:bg-green-300 transition"
          >
            Enter App →
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center flex-grow text-center px-6 pt-40 pb-20">
        <motion.h1
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-6xl font-extrabold mb-6 drop-shadow-lg"
        >
          Smarter Nutrition with{" "}
          <span className="text-green-200">NutriScan</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-lg md:text-xl max-w-2xl mb-8 text-white/90"
        >
          AI-powered analysis of your nails, eyes, tongue & face to detect nutrient deficiencies and give you a personalized diet plan.
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleEnter}
          className="bg-white text-green-700 px-8 py-4 rounded-2xl font-bold text-lg shadow-lg hover:shadow-2xl hover:bg-gray-100 transition"
        >
          🚀 Get Started
        </motion.button>
      </div>

      {/* About Section */}
      <section id="about" className="px-6 py-20 bg-green-700/20 text-center">
        <h2 className="text-3xl font-bold mb-4 text-green-900">About Us</h2>
        <p className="max-w-2xl mx-auto text-green-800/90">
          NutriScan is your AI-powered health companion that helps identify potential nutrient deficiencies using just images of your body. We make health simple, smart, and accessible.
        </p>
      </section>

      {/* Features Section */}
      <section id="features" className="px-6 py-20 bg-green-600/20 text-center">
        <h2 className="text-3xl font-bold mb-8 text-green-900">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="bg-white/10 p-6 rounded-xl shadow hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-2">📷 Image Analysis</h3>
            <p>Upload pictures of nails, eyes, tongue, and face for instant insights.</p>
          </div>
          <div className="bg-white/10 p-6 rounded-xl shadow hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-2">🥗 Food Plans</h3>
            <p>Personalized nutrition plans based on your unique deficiencies.</p>
          </div>
          <div className="bg-white/10 p-6 rounded-xl shadow hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-2">📊 Progress Tracking</h3>
            <p>Track your nutrition journey and stay motivated with visual progress updates.</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-6 py-20 bg-green-800/30 text-center">
        <h2 className="text-3xl font-bold mb-4 text-green-200">Contact Us</h2>
        <p className="max-w-xl mx-auto text-white/90 mb-4">
          Have questions or feedback? We'd love to hear from you!
        </p>
        <a
          href="mailto:team@nutriscan.com"
          className="bg-green-200 text-green-900 px-6 py-3 rounded-lg font-semibold shadow hover:bg-green-300 transition"
        >
          📩 team@nutriscan.com
        </a>
      </section>
    </div>
  );
}

export default function App() {
  const [entered, setEntered] = useState(false);
  const [results, setResults] = useState(null);

  return (
    <Router>
      {!entered ? (
        <Routes>
          <Route path="*" element={<LandingPage setEntered={setEntered} />} />
        </Routes>
      ) : (
        <>
          {/* Persistent Navbar */}
          <header className="bg-green-800 text-white shadow-md sticky top-0 z-50">
            <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
              <Link to="/" className="flex items-center space-x-2">
                <div className="bg-green-200 text-green-900 p-2 rounded-xl shadow">
                  <Leaf size={22} />
                </div>
                <span className="text-xl font-extrabold">
                  Nutri<span className="text-green-200">Scan</span>
                </span>
              </Link>
              <div className="hidden md:flex space-x-6 text-sm font-medium">
                <Link to="/" className="hover:text-green-200 transition">Upload</Link>
                <Link to="/analysis" className="hover:text-green-200 transition">Analysis</Link>
              </div>
            </nav>
          </header>

          <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 p-6">
            <Routes>
              <Route path="/" element={<ImageUpload setResults={setResults} />} />
              <Route
                path="/analysis"
                element={
                  results ? (
                    <div className="space-y-6">
                      <AnalysisResult results={results} />
                      <FoodPlan nutrients={results.nutrients} />
                      <ProgressTracker />
                    </div>
                  ) : (
                    <p className="text-center text-gray-600">
                      No results yet. Please upload images.
                    </p>
                  )
                }
              />
            </Routes>
          </div>
        </>
      )}
    </Router>
  );
}
