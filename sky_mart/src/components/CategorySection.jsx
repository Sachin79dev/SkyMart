import { useEffect, useState } from "react";
import axios from "axios";
import { ArrowRight } from "lucide-react";
import { NavLink } from "react-router";

const CategorySection = () => {
  const [categories, setCategories] = useState([]);

  const categoryIcons = {
    "men's clothing": "👕",
    "women's clothing": "👗",
    electronics: "💻",
    jewelery: "💍",
  };

  useEffect(() => {
    const getProducts = async () => {
      try {
        const res = await axios.get("https://fakestoreapi.com/products");
        const categoryCount = Object.entries(
          res.data.reduce((acc, product) => {
            acc[product.category] = (acc[product.category] || 0) + 1;
            return acc;
          }, {}),
        );
        setCategories(categoryCount);
      } catch (error) {
        console.log(error);
      }
    };

    getProducts();
  }, []);

  return (
    <section>
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-xl font-bold text-white">Shop by Category</h2>
        <NavLink to="/main/products">
          <button className="flex items-center gap-2 text-[#D9FF00] text-md font-semibold hover:gap-3 transition-all cursor-pointer">
            View All
            <ArrowRight size={18} />
          </button>
        </NavLink>
      </div>

      <div className="grid grid-cols-4 gap-6">
        {categories.map(([category, count]) => (
          <div
            key={category}
            className="py-6 rounded-2xl border border-[#3b3b3b] bg-[#111111] flex flex-col items-center justify-center hover:border-[#D9FF00] transition-all duration-300 cursor-pointer"
          >
            <div className="text-3xl mb-5">{categoryIcons[category] || "📦"}</div>
            <h3 className="text-white text-sm font-semibold capitalize">{category}</h3>
            <p className="text-gray-400 text-sm">
              {count} {count === 1 ? "item" : "items"}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CategorySection;
