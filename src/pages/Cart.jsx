import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {
  const {
    cart,
    increaseQty,
    decreaseQty,
  } = useContext(CartContext);

  const total = cart.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h1 className="text-3xl font-bold">
          Your Cart is Empty 🛒
        </h1>
      </div>
    );
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">
        My Cart
      </h1>

      {cart.map((item) => (
        <div
          key={item.id}
          className="flex justify-between border p-4 rounded mb-4"
        >
          <div>
            <h3 className="font-semibold">
              {item.name}
            </h3>

            <p>₹{item.price}</p>
          </div>

          <div className="flex gap-3 items-center">
            <button
              onClick={() =>
                decreaseQty(item.id)
              }
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              -
            </button>

            <span>{item.quantity}</span>

            <button
              onClick={() =>
                increaseQty(item.id)
              }
              className="bg-green-500 text-white px-3 py-1 rounded"
            >
              +
            </button>
          </div>
        </div>
      ))}

      <h2 className="text-2xl font-bold mt-5">
        Total: ₹{total}
      </h2>
    </div>
  );
}

export default Cart;