import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { ArrowLeft, ArrowRight, ShoppingCart, Heart, Shield, RotateCcw, Truck, Star } from "lucide-react";
import { axiosInstance } from "../config/axiosIntstance";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const getProduct = async () => {
      const res = await axiosInstance.get(`/products/${id}`);
      setProduct(res.data);
    };

    getProduct();
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-screen bg-black flex justify-center items-center text-white">
        Loading...
      </div>
    );
  }

  return (
    <section className="bg-black min-h-screen text-white px-24 py-12">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-400 mb-10 hover:text-[#c8f400] cursor-pointer">
        <ArrowLeft size={18} />
        Back
      </button>

      <div className="grid lg:grid-cols-2 gap-16">
        <div className="bg-white rounded-[40px] h-[600px] flex justify-center items-center p-20">
          <img src={product.image} alt={product.title} className="max-h-[420px] object-contain" />
        </div>

        <div>
          <span className="bg-[#202b00] text-[#D9FF00] px-4 py-2 rounded-full">{product.category}</span>
          <h1 className="text-2xl font-bold mt-6">{product.title}</h1>

          <div className="flex items-center gap-2 mt-6">
            {[1, 2, 3, 4, 5].map((item) => (
              <Star key={item} size={20} fill="#FFD43B" color="#FFD43B" />
            ))}
            <span className="text-xl ml-2">{product.rating.rate}</span>
            <span className="text-gray-500">({product.rating.count} reviews)</span>
          </div>

          <div className="border-t border-b border-[#3d3d3d] py-4 mt-8">
            <h2 className="text-2xl font-bold text-[#D9FF00]">${product.price}</h2>
          </div>

          <p className="text-gray-400 text-md leading-8 mt-8">{product.description}</p>

          <div className="flex gap-4 mt-10">
            <button className="flex-1 h-12 bg-[#D9FF00] rounded-2xl text-black text-sm font-bold flex items-center justify-center gap-3">
              <ShoppingCart />
              Add to Cart
            </button>
            <button className="w-16 border border-[#333] rounded-2xl flex justify-center items-center">
              <Heart />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-10">
            <div className="border border-[#3d3d3d] rounded-3xl p-6 text-center">
              <Truck className="mx-auto text-[#D9FF00]" />
              <p className="font-semibold mt-4">Free Delivery</p>
              <span className="text-gray-500 text-xs">Orders $50+</span>
            </div>
            <div className="border border-[#3d3d3d] rounded-3xl p-6 text-center">
              <Shield className="mx-auto text-[#D9FF00]" />
              <p className="font-semibold mt-4">Secure Pay</p>
              <span className="text-gray-500 text-xs">SSL Protected</span>
            </div>
            <div className="border border-[#3d3d3d] rounded-3xl p-6 text-center">
              <RotateCcw className="mx-auto text-[#D9FF00]" />
              <p className="font-semibold mt-4">Easy Returns</p>
              <span className="text-gray-500 text-xs">30 Days</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;
