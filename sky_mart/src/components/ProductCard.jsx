import { useContext } from "react";
import { ShoppingCart } from "lucide-react";
import { Auth } from "../context/authContext";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";

const ProductCard = ({ product, isIncart }) => {
  const navigate = useNavigate();
  const { setCartItem, increamentQuantity, decreamentQuantity } = useContext(Auth);

  const addCart = (event) => {
    event.stopPropagation();
    setCartItem((prev) => [...prev, { ...product, quantity: 1 }]);
    toast.success("Product Added to the cart!!!");
  };

  const handleIncrement = (event) => {
    event.stopPropagation();
    increamentQuantity(product.id);
  };

  const handleDecrement = (event) => {
    event.stopPropagation();
    decreamentQuantity(product.id);
  };

  return (
    <div
      onClick={() => navigate(`/main/products/${product.id}`)}
      className="w-[260px] bg-[#171717] rounded-[28px] border border-[#2c2c2c] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-pointer"
    >
      <div className="relative bg-[#f6f6f6] h-[255px] p-4">
        <span className="absolute top-4 left-4 bg-[#6f6f6f] text-white text-[11px] font-medium px-3 py-1 rounded-full capitalize">
          {product.category}
        </span>
        <div className="flex items-center justify-center h-full">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-[165px] object-contain transition duration-300 hover:scale-105"
          />
        </div>
      </div>

      <div className="p-5">
        <p className="text-[#5d5d5d] text-xs font-medium capitalize mb-3 tracking-wide">
          {product.category}
        </p>
        <h2 className="text-white text-[18px] font-semibold leading-7 line-clamp-2 h-14">
          {product.title}
        </h2>

        <div className="flex items-center gap-1 mt-4">
          {[...Array(5)].map((_, i) => (
            <span key={i} className="text-[#FFC107] text-sm">
              ★
            </span>
          ))}
          <span className="text-[#707070] text-sm ml-1">({product.rating.count})</span>
        </div>

        <div className="border-t border-[#555] my-4"></div>

        <div className="flex justify-between items-center">
          <h3 className="text-[#D8FF00] text-[16px] font-extrabold">${product.price}</h3>

          {isIncart ? (
            <button className="flex items-center gap-4 justify-center bg-gray-700 rounded-xl text-white transition hover:bg-gray-800 px-4 py-2">
              <span onClick={handleDecrement} className="text-2xl">
                -
              </span>
              <span className="text-2xl">{isIncart.quantity}</span>
              <span onClick={handleIncrement} className="text-2xl">
                +
              </span>
            </button>
          ) : (
            <button
              onClick={addCart}
              className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white transition btn-volt hover:btn-volt cursor-pointer"
            >
              <ShoppingCart size={18} />
              Add
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
