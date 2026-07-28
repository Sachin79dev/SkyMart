import { useContext } from "react";
import CartItem from "../components/CartItem";
import { Auth } from "../context/authContext";

const CartScreen = () => {
  const { cartItem } = useContext(Auth);

  return (
    <div className="grid h-[95%] grid-cols-3 gap-5">
      {cartItem.map((elem) => (
        <CartItem key={elem.id} item={elem} />
      ))}
    </div>
  );
};

export default CartScreen;
