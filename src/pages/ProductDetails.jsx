import { useParams, Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { toast } from "react-toastify";

import products from "../data/products";
import { CartContext } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { addToCart } = useContext(CartContext);

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <div className="text-center mt-20">
        <h1 className="text-3xl font-bold">
          Product Not Found
        </h1>
      </div>
    );
  }

  const handleAdd = () => {
    addToCart(product);

    toast.success(
      `${product.name} added to cart 🛒`
    );
  };

  const handleBuyNow = () => {
    addToCart(product);

    toast.success(
      `${product.name} added successfully`
    );

    navigate("/cart");
  };

  return (
    <div className="max-w-7xl mx-auto p-8">

      <Link
        to="/"
        className="text-green-600 font-semibold"
      >
        ← Back To Home
      </Link>

      <div className="grid md:grid-cols-2 gap-12 mt-8">

        {/* Product Image */}
        <div>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-[500px] object-cover rounded-xl shadow-lg"
          />
        </div>

        {/* Product Details */}
        <div>

          <h1 className="text-4xl font-bold">
            {product.name}
          </h1>

          <div className="flex items-center gap-4 mt-4">
            <span className="bg-green-600 text-white px-3 py-1 rounded">
              ⭐ 4.5
            </span>

            <span className="text-gray-500">
              500+ Ratings
            </span>
          </div>

          <h2 className="text-4xl font-bold text-green-600 mt-6">
            ₹{product.price}
          </h2>

          <p className="text-gray-600 mt-2">
            Inclusive of all taxes
          </p>

          <div className="mt-6">
            <h3 className="font-bold text-xl">
              Product Description
            </h3>

            <p className="text-gray-700 mt-3 leading-7">
              {product.name} is a premium quality
              grocery item sourced from trusted
              suppliers. Fresh, hygienic and packed
              carefully to ensure best quality.
              Perfect for daily household needs.
            </p>
          </div>

          <div className="mt-6">
            <p>
              🚚 Delivery in <b>10 Minutes</b>
            </p>

            <p className="mt-2">
              📦 Category: Grocery
            </p>

            <p className="mt-2">
              🔒 100% Fresh Guarantee
            </p>
          </div>

          <div className="flex gap-4 mt-8">

            <button
              onClick={handleAdd}
              className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700"
            >
              Add To Cart
            </button>

            <button
              onClick={handleBuyNow}
              className="bg-yellow-500 text-white px-8 py-3 rounded-lg hover:bg-yellow-600"
            >
              Buy Now
            </button>

          </div>

        </div>

      </div>
    </div>
  );
}

export default ProductDetails;