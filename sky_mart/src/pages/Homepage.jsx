import { useContext } from "react";
import { MoveRight } from "lucide-react";
import { Auth } from "../context/authContext";
import CategorySection from "../components/CategorySection";
import FeaturedProducts from "../components/FeaturedProducts";

const Homepage = () => {
  const { LoggedInUser, cartItem } = useContext(Auth);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="relative overflow-hidden rounded-3xl bg-[#111] border border-white/8 p-8 sm:p-12 mb-10">
        <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
          <div>
            <p className="text-volt/70 text-sm font-body tracking-widest uppercase mb-3">
              Good evening 👋
            </p>
            <h1 className="font-heading font-bold text-4xl sm:text-5xl text-white leading-tight mb-4">
              Welcome back,
              <span className="text-volt block">{LoggedInUser?.name}</span>
            </h1>
            <p className="text-white/40 font-body max-w-md">
              Discover today's picks — hand-curated products across electronics,
              fashion, and more.
            </p>
            <div className="flex gap-3 mt-6 flex-wrap">
              <a
                className="btn-volt flex items-center gap-2"
                href="/main/products"
              >
                Shop Now <MoveRight />
              </a>
              <a
                className="btn-ghost flex items-center gap-2"
                href="/main/products"
              >
                View All Products
              </a>
            </div>
          </div>
          <div className="shrink-0 flex flex-col gap-3">
            <div className="bg-volt/10 border border-volt/20 rounded-2xl px-6 py-4 text-center">
              <p className="font-heading font-bold text-4xl text-volt">20+</p>
              <p className="text-white/40 text-xs font-body mt-1">
                Products Available
              </p>
            </div>
            <div className="bg-white/4 border border-white/8 rounded-2xl px-6 py-4 text-center">
              <p className="font-heading font-bold text-2xl text-white">Free</p>
              <p className="text-white/40 text-xs font-body mt-1">
                Delivery on ₹999+
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        <div className="bg-[#111] border border-white/8 rounded-3xl p-6 flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 bg-volt/10 text-volt">
            <span>📦</span>
          </div>
          <div>
            <p className="font-heading font-bold text-2xl text-white">
              {cartItem.reduce((sum, item) => sum + item.quantity, 0)}
            </p>
            <p className="text-white/50 text-sm font-body">Cart Items</p>
          </div>
        </div>
        <div className="bg-[#111] border border-white/8 rounded-3xl p-6 flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 bg-blue-500/10 text-blue-400">
            <span>📈</span>
          </div>
          <div>
            <p className="font-heading font-bold text-2xl text-white">
              ${""}
              {cartItem.reduce(
                (sum, item) => sum + item.price * item.quantity,
                0,
              )}
            </p>
            <p className="text-white/50 text-sm font-body">Cart Value</p>
          </div>
        </div>
        <div className="bg-[#111] border border-white/8 rounded-3xl p-6 flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 bg-amber-500/10 text-amber-400">
            <span>⭐</span>
          </div>
          <div>
            <p className="font-heading font-bold text-2xl text-white">5</p>
            <p className="text-white/50 text-sm font-body">Top Products</p>
          </div>
        </div>
        <div className="bg-[#111] border border-white/8 rounded-3xl p-6 flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 bg-purple-500/10 text-purple-400">
            <span>🏷️</span>
          </div>
          <div>
            <p className="font-heading font-bold text-2xl text-white">6</p>
            <p className="text-white/50 text-sm font-body">Categories</p>
          </div>
        </div>
      </div>

      <CategorySection />

      <FeaturedProducts />
    </div>
  );
};

export default Homepage;
