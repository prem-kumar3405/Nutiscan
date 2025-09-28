import { motion } from "framer-motion";

export default function AnalysisResult({ results }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative bg-gradient-to-br from-green-50 to-emerald-100 p-6 rounded-2xl shadow-xl border border-emerald-200/50 backdrop-blur-md"
    >
      <h2 className="text-2xl font-bold mb-4 text-emerald-800">
        🧪 Analysis Results
      </h2>
      <p className="mb-2 text-gray-700 font-semibold">Detected Deficiencies:</p>
      <ul className="list-disc list-inside space-y-1 text-red-600 font-medium">
        {results.deficiencies.map((def, idx) => (
          <motion.li
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.2 }}
          >
            {def}
          </motion.li>
        ))}
      </ul>
      <p className="mt-6 text-gray-800 italic border-l-4 border-emerald-500 pl-3">
        💡 {results.suggestion}
      </p>
    </motion.div>
  );
}
