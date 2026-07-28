import { useContext } from "react";
import { NavLink, useNavigate } from "react-router";
import { Zap } from "lucide-react";
import { Auth } from "../context/authContext";

const Navbar = () => {
  const { setLoggedInUser, cartItem, LoggedInUser } = useContext(Auth);
  const navigate = useNavigate();
  const cartQuantity = cartItem.reduce((sum, item) => sum + item.quantity, 0);

  const handleLogout = () => {
    setLoggedInUser(null);
    localStorage.removeItem("LoggedInUser");
    navigate("/register");
  };

  const linkClass = ({ isActive }) =>
    `cursor-pointer hover:text-white ${isActive ? "text-[#c8f400]" : "text-[#ffffff80]"}`;

  return (
    <header className="sticky top-0 z-30 transition-all duration-300 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
        <NavLink to="/main">
          <div className="flex items-center gap-2 shrink-0 active">
            <div className="w-8 h-8 bg-volt rounded-xl flex items-center justify-center text-black">
              <Zap />
            </div>
            <span className="font-heading font-bold text-lg">
              Sky<span className="text-volt">Mart</span>
            </span>
          </div>
        </NavLink>

        <nav className="hidden md:flex items-center gap-6">
          <NavLink to="/main" end className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/main/products" className={linkClass}>
            Shop
          </NavLink>
          <NavLink to="/main/about" className={linkClass}>
            About
          </NavLink>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden sm:flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-xl">
            <div className="w-6 h-6 bg-volt rounded-lg flex items-center justify-center text-ink text-xs font-bold">
              S
            </div>
            <span className="text-sm text-white/70 font-body max-w-[100px] truncate">
              {LoggedInUser?.name || "Guest"}
            </span>
          </div>

          <NavLink to="/main/cart">
            <div className="relative p-2.5 bg-white/8 hover:bg-white/12 border border-white/10 rounded-xl transition-all">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-shopping-cart"
              >
                <circle cx="8" cy="21" r="1"></circle>
                <circle cx="19" cy="21" r="1"></circle>
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path>
              </svg>
              {cartQuantity > 0 && (
                <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
                  {cartQuantity}
                </span>
              )}
            </div>
          </NavLink>

          <button
            title="Logout"
            onClick={handleLogout}
            className="p-2.5 bg-white/8 hover:bg-red-500/20 hover:border-red-500/30 border border-white/10 rounded-xl transition-all text-white/60 hover:text-red-400"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-log-out"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
              <polyline points="16 17 21 12 16 7"></polyline>
              <line x1="21" x2="9" y1="12" y2="12"></line>
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
