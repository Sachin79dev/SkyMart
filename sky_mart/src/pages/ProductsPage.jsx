import { useContext, useEffect, useState } from "react";
import { axiosInstance } from "../config/axiosIntstance";
import ProductCard from "../components/ProductCard";
import { Auth } from "../context/authContext";
import { Search } from "lucide-react";

const ProductsPage = () => {
  const { cartItem } = useContext(Auth);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const filteredProducts = data.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase()),
  );

  useEffect(() => {
    const getProductsData = async () => {
      try {
        const res = await axiosInstance.get("/products");
        setData(res.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    getProductsData();
  }, []);

  if (loading) {
    return (
      <div
        className="flex min-h-[60vh] items-center justify-center"
        role="status"
      >
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-300 border-t-black dark:border-gray-700 dark:border-t-white" />
      </div>
    );
  }

  return (
    <div className="px-8 py-8 min-h-screen">
      {/* Heading */}

      <h1 className="text-3xl font-bold text-white">All Products</h1>

      <p className="text-gray-500 mt-3 mb-8">
        {filteredProducts.length} products found
      </p>

      {/* Search */}

      <div className="border border-[#444] rounded-3xl p-5 mb-10">
        <div className="relative">
          <Search
            size={22}
            className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-500"
          />

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#1d1d1d] text-white rounded-2xl h-14 pl-14 pr-5 outline-none border border-[#333] focus:border-[#D9FF00]"
          />
        </div>
      </div>

      {/* Products */}

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((elem) => {
            const isIncart = cartItem.find((val) => val.id === elem.id);

            return (
              <ProductCard key={elem.id} product={elem} isIncart={isIncart} />
            );
          })
        ) : (
          <div className="col-span-full flex justify-center py-20">
            <h2 className="text-2xl text-gray-400">No products found.</h2>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductsPage;
