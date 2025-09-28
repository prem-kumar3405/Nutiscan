import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function ProgressTracker() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Animate progress filling
    const timeout = setTimeout(() => setProgress(70), 500);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-gradient-to-br from-green-50 to-emerald-100 p-8 rounded-2xl shadow-lg border border-emerald-200/60 w-full max-w-lg mx-auto"
    >
      {/* Header */}
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-extrabold text-green-800">
          📊 Health Progress Tracker
        </h2>
        <p className="text-gray-600 text-sm mt-2">
          Track your daily nutrition & stay on goal 🚀
        </p>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-200 rounded-full h-5 overflow-hidden shadow-inner">
        <motion.div
          initial={{ width: "0%" }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="bg-gradient-to-r from-emerald-500 to-green-600 h-5 rounded-full"
        ></motion.div>
      </div>
      <p className="mt-3 text-sm text-gray-700 font-medium text-center">
        Your nutrient intake progress:{" "}
        <span className="font-bold text-green-700">{progress}%</span>
      </p>

      {/* Stats Section */}
      <div className="grid grid-cols-2 gap-4 mt-6">
        {[
          { label: "Calories", value: "1800 / 2500", emoji: "🔥" },
          { label: "Protein", value: "60g / 100g", emoji: "🥩" },
          { label: "Carbs", value: "150g / 220g", emoji: "🍞" },
          { label: "Fats", value: "40g / 70g", emoji: "🥑" },
        ].map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="bg-white rounded-xl shadow-md p-4 text-center border border-green-100"
          >
            <p className="text-2xl">{item.emoji}</p>
            <h3 className="font-bold text-green-700">{item.label}</h3>
            <p className="text-gray-600 text-sm">{item.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Goal Status */}
      <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-xl text-center shadow-sm">
        <h4 className="text-lg font-bold text-green-800">
          🎯 Daily Goal Status
        </h4>
        <p className="text-gray-700 mt-1">
          You're <span className="font-semibold">on track</span>! Keep going 💪
        </p>
      </div>

      {/* Tip Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="mt-6 p-4 bg-gradient-to-r from-emerald-500 to-green-600 text-white rounded-xl shadow-md text-center"
      >
        <p className="font-semibold">
          💡 Tip: Drink enough water to boost metabolism & stay hydrated!
        </p>
      </motion.div>
    </motion.div>
  );
}
