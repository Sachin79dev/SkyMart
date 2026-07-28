import { useEffect, useState } from "react";
import { Auth } from "./authContext";

export const AuthProvider = ({ children }) => {
  const [registeredUsers, setRegisteredUsers] = useState(
    JSON.parse(localStorage.getItem("registeredUsers")) || [],
  );
  const [LoggedInUser, setLoggedInUser] = useState(
    JSON.parse(localStorage.getItem("LoggedInUser")),
  );

  const [cartItem, setCartItem] = useState([]);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  const increamentQuantity = (id) => {
    setCartItem((prev) =>
      prev.map((val) =>
        val.id === id ? { ...val, quantity: val.quantity + 1 } : val,
      ),
    );
  };

  const decreamentQuantity = (id) => {
    setCartItem((prev) =>
      prev.map((val) =>
        val.id === id && val.quantity > 0
          ? { ...val, quantity: val.quantity - 1 }
          : val,
      ),
    );
  };

  return (
    <Auth.Provider
      value={{
        registeredUsers,
        setRegisteredUsers,
        LoggedInUser,
        setLoggedInUser,
        cartItem,
        darkMode,
        setCartItem,
        toggleDarkMode,
        increamentQuantity,
        decreamentQuantity,
      }}
    >
      {children}
    </Auth.Provider>
  );
};
