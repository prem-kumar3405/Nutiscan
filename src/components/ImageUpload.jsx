import { useState } from "react";
import { Upload, Image as ImageIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function ImageUpload({ setResults }) {
  const [images, setImages] = useState({
    nails: null,
    tongue: null,
    eyes: null,
    face: null,
  });
  const navigate = useNavigate();

  const handleChange = (e, type) => {
    setImages({ ...images, [type]: e.target.files[0] });
  };

  const handleSubmit = () => {
    const dummyResults = {
      deficiencies: ["Iron", "Vitamin B12"],
      nutrients: ["Iron", "Vitamin B12", "Vitamin D"],
      suggestion: "Increase leafy greens, dairy, and citrus fruits.",
    };
    setResults(dummyResults);
    navigate("/analysis");
  };

  const renderUploadBox = (label, type) => (
    <motion.label
      whileHover={{ scale: 1.05 }}
      className="flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-6 cursor-pointer bg-white/70 backdrop-blur-lg hover:bg-emerald-50 transition group shadow"
    >
      {images[type] ? (
        <img
          src={URL.createObjectURL(images[type])}
          alt={label}
          className="h-24 w-24 object-cover rounded-lg mb-2 shadow-md"
        />
      ) : (
        <div className="flex flex-col items-center text-gray-500">
          <ImageIcon className="h-10 w-10 mb-2 group-hover:text-green-600" />
          <span className="text-sm">{label}</span>
        </div>
      )}
      <input
        type="file"
        accept="image/*"
        onChange={(e) => handleChange(e, type)}
        className="hidden"
      />
    </motion.label>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-gradient-to-br from-white to-green-50 p-6 rounded-2xl shadow-xl border border-gray-200/50"
    >
      <h2 className="text-2xl font-extrabold mb-6 text-center text-emerald-800 drop-shadow">
        📤 Upload Your Images
      </h2>
      <div className="grid grid-cols-2 gap-6">
        {renderUploadBox("Nails", "nails")}
        {renderUploadBox("Tongue", "tongue")}
        {renderUploadBox("Eyes", "eyes")}
        {renderUploadBox("Face", "face")}
      </div>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleSubmit}
        className="mt-6 w-full flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 to-green-700 text-white py-3 rounded-xl font-semibold shadow-md hover:shadow-xl transition"
      >
        <Upload className="h-5 w-5" />
        Analyze
      </motion.button>
    </motion.div>
  );
}
