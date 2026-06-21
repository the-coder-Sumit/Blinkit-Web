import { useContext } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";

function ProductCard({ product }) {
  const {
    cart,
    addToCart,
    increaseQty,
    decreaseQty,
  } = useContext(CartContext);

  const {
    wishlist,
    toggleWishlist,
  } = useContext(WishlistContext);

  const isAdded = cart.find(
    (item) => item.id === product.id
  );

  const isWishlisted = wishlist.find(
    (item) => item.id === product.id
  );

  const handleAdd = () => {
    addToCart(product);

    toast.success(
      `${product.name} added to cart 🛒`
    );
  };

  return (
    <div className="border rounded-xl p-4 shadow hover:shadow-lg transition bg-white">
      
      <div className="relative">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-40 object-cover rounded-lg"
          />
        </Link>

        <button
          onClick={() => toggleWishlist(product)}
          className="absolute top-2 right-2 text-2xl"
        >
          {isWishlisted ? "❤️" : "🤍"}
        </button>
      </div>

      <Link to={`/product/${product.id}`}>
        <h3 className="font-semibold mt-3">
          {product.name}
        </h3>
      </Link>

      <div className="flex justify-between items-center mt-3">
        <p className="font-bold text-lg">
          ₹{product.price}
        </p>

        {isAdded ? (
          <div className="flex items-center gap-3 bg-green-600 text-white rounded px-3 py-2">
            <button
              onClick={() =>
                decreaseQty(product.id)
              }
            >
              -
            </button>

            <span>
              {isAdded.quantity}
            </span>

            <button
              onClick={() =>
                increaseQty(product.id)
              }
            >
              +
            </button>
          </div>
        ) : (
          <button
            onClick={handleAdd}
            className="bg-green-600 text-white px-4 py-2 rounded-lg"
          >
            ADD
          </button>
        )}
      </div>
    </div>
  );
}

export default ProductCard;