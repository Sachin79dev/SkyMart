import { useEffect, useState } from "react";
import { ArrowRight, ShoppingBag, Star, Zap, Shield, Tag } from "lucide-react";
import { axiosInstance } from "../config/axiosIntstance";
import { useNavigate } from "react-router";

const ProductList = ({ title, icon, data, product }) => (
  <div>
    <div className="flex justify-between items-center mb-7">
      <h2 className="flex items-center gap-3 text-xl font-bold text-white">
        {icon}
        {title}
      </h2>
      <button className="flex items-center gap-2 text-[#D9FF00] font-semibold">
        See all
        <ArrowRight size={18} />
      </button>
    </div>

    <div className="space-y-4" onClick={() => navigate(`/main/products/${product.id}`)}>
      {data.map((item) => (
        <div
          
          key={item.id}
          className="flex items-center justify-between border border-[#555] rounded-3xl p-4 hover:border-[#D9FF00] transition"
        >
          <div className="flex items-center gap-4">
            <img
              src={item.image}
              alt={item.title}
              className="w-16 h-16 rounded-xl bg-white object-contain p-2"
            />
            <div>
              <h3 className="text-white font-medium w-[250px] truncate">
                {item.title}
              </h3>
              <p className="text-[#D9FF00] font-bold text-xl">${item.price}</p>
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-[#202b00] flex items-center justify-center">
            <ShoppingBag size={18} className="text-[#D9FF00]" />
          </div>
        </div>
      ))}
    </div>
  </div>
);

const FeaturedProducts = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const getProducts = async () => {
      try {
        const res = await axiosInstance.get("/products");
        setProducts(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    getProducts();
  }, []);

  const topRated = [...products]
    .sort((a, b) => b.rating.rate - a.rating.rate)
    .slice(0, 5);
  const newArrivals = [...products].slice(-5);

  return (
    <section className="mt-14">
      <div className="grid lg:grid-cols-2 gap-8">
        <ProductList
          title="Top Rated"
          icon={<Star fill="#FFD43B" color="#FFD43B" size={24} />}
          data={topRated}
        />
        <ProductList
          title="New Arrivals"
          icon={<Zap fill="#D9FF00" color="#D9FF00" size={24} />}
          data={newArrivals}
        />
      </div>

      <div className="grid md:grid-cols-3 gap-6 mt-10">
        <div className="border border-[#404040] rounded-3xl p-6 flex gap-5 items-center">
          <Zap size={32} className="text-[#D9FF00]" />
          <div>
            <h3 className="text-white font-bold text-xl">Fast Delivery</h3>
            <p className="text-gray-500">Same-day on select items</p>
          </div>
        </div>
        <div className="border border-[#404040] rounded-3xl p-6 flex gap-5 items-center">
          <Shield size={32} className="text-[#60A5FA]" />
          <div>
            <h3 className="text-white font-bold text-xl">Secure Payments</h3>
            <p className="text-gray-500">100% encrypted checkout</p>
          </div>
        </div>
        <div className="border border-[#404040] rounded-3xl p-6 flex gap-5 items-center">
          <Tag size={32} className="text-[#4ADE80]" />
          <div>
            <h3 className="text-white font-bold text-xl">Best Prices</h3>
            <p className="text-gray-500">Price-match guarantee</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
