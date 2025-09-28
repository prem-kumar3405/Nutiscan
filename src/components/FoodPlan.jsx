import { motion } from "framer-motion";

export default function FoodPlan({ nutrients }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="relative bg-gradient-to-br from-green-50 to-emerald-100 p-6 sm:p-8 rounded-2xl shadow-xl border border-green-200/70 backdrop-blur-md"
    >
      <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-green-900 flex items-center gap-2">
        🥗 Suggested Food Plan
      </h2>

      <ul className="space-y-4">
        {nutrients.map((nutrient, idx) => (
          <motion.li
            key={idx}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.15 }}
            className="p-4 rounded-xl bg-white/90 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
          >
            {/* Nutrient name */}
            <div className="flex items-center gap-2">
              <span className="text-green-700 font-semibold text-lg">
                {nutrient}
              </span>
            </div>

            {/* Food suggestions */}
            <div className="text-gray-800 text-sm sm:text-base leading-relaxed">
              {nutrient === "Iron" && (
                <>
                  🍃 <span className="font-medium">Spinach, Kale, Lentils, Beans, Tofu, Red Meat</span>  
                  <br />💡 Iron is essential for making hemoglobin (oxygen transport).
                </>
              )}
              {nutrient === "Vitamin B12" && (
                <>
                  🥚 <span className="font-medium">Eggs, Milk, Yogurt, Cheese, Fish, Chicken</span>  
                  <br />💡 Important for nervous system health & energy production.
                </>
              )}
              {nutrient === "Vitamin D" && (
                <>
                  ☀️ <span className="font-medium">Sunlight, Fatty Fish (Salmon, Mackerel), Fortified Milk, Mushrooms</span>  
                  <br />💡 Helps absorb calcium & keeps bones strong.
                </>
              )}
              {nutrient === "Calcium" && (
                <>
                  🥛 <span className="font-medium">Milk, Yogurt, Cheese, Almonds, Broccoli, Sardines</span>  
                  <br />💡 Builds strong bones & teeth, prevents osteoporosis.
                </>
              )}
              {nutrient === "Protein" && (
                <>
                  🍗 <span className="font-medium">Chicken, Fish, Eggs, Lentils, Beans, Quinoa, Nuts</span>  
                  <br />💡 Required for muscle growth, repair, and immunity.
                </>
              )}
              {nutrient === "Fiber" && (
                <>
                  🌾 <span className="font-medium">Whole Grains, Oats, Apples, Carrots, Beans, Chia Seeds</span>  
                  <br />💡 Improves digestion & controls blood sugar.
                </>
              )}
              {nutrient === "Vitamin C" && (
                <>
                  🍊 <span className="font-medium">Oranges, Strawberries, Kiwi, Bell Peppers, Tomatoes</span>  
                  <br />💡 Boosts immunity & helps absorb iron.
                </>
              )}
              {nutrient !== "Iron" &&
                nutrient !== "Vitamin B12" &&
                nutrient !== "Vitamin D" &&
                nutrient !== "Calcium" &&
                nutrient !== "Protein" &&
                nutrient !== "Fiber" &&
                nutrient !== "Vitamin C" && (
                  <>
                    🥦 <span className="font-medium">Eat a variety of fruits, veggies & whole grains</span>  
                    <br />💡 Supports overall balanced nutrition.
                  </>
                )}
            </div>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}
