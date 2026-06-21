import { Link } from "react-router-dom";
import { useContext } from "react";

import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";

function Navbar({ searchTerm, setSearchTerm }) {
  const { cart } = useContext(CartContext);
  const { wishlist } = useContext(WishlistContext);

  const totalCartItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalWishlistItems = wishlist.length;

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-5">

        {/* Logo */}
        <Link to="/">
          <h1 className="text-4xl font-bold text-green-600">
            Blinkit
          </h1>
        </Link>

        {/* Search */}
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search for products..."
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(e.target.value)
            }
            className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        {/* Menu */}
        <div className="flex items-center gap-5">

          <Link
            to="/wishlist"
            className="font-semibold"
          >
            ❤️ Wishlist ({totalWishlistItems})
          </Link>

          <Link
            to="/cart"
            className="bg-green-600 text-white px-4 py-2 rounded-lg"
          >
            🛒 Cart ({totalCartItems})
          </Link>

          <Link
            to="/login"
            className="font-semibold"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="font-semibold"
          >
            Register
          </Link>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;