import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import DarkToggle from "./DarkToggle";

function Navbar() {
  const cart = useSelector((state) => state.cart.items);

  return (
    <div className="sticky top-0 z-50 backdrop-blur-lg bg-white/70 dark:bg-gray-900/70 border-b border-gray-200 dark:border-gray-800 px-6 py-4 flex justify-between items-center">
      
      <h1 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">
        ShopX
      </h1>

      <div className="flex items-center gap-6 text-sm font-medium">
        <Link to="/" className="hover:text-indigo-500 transition">Home</Link>

        <Link to="/cart" className="relative hover:scale-110 transition">
          🛒
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-3 bg-indigo-600 text-white text-xs px-2 rounded-full animate-pulse">
              {cart.length}
            </span>
          )}
        </Link>

        <DarkToggle />
      </div>
    </div>
  );
}

export default Navbar;