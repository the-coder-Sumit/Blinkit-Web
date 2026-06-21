import { useContext } from "react";
import { WishlistContext } from "../context/WishlistContext";

function Wishlist() {
  const { wishlist } =
    useContext(WishlistContext);

  if (wishlist.length === 0) {
    return (
      <div className="text-center mt-20">
        <h1 className="text-3xl font-bold">
          Wishlist Empty ❤️
        </h1>
      </div>
    );
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">
        My Wishlist
      </h1>

      <div className="grid md:grid-cols-4 gap-5">
        {wishlist.map((item) => (
          <div
            key={item.id}
            className="border p-4 rounded-lg"
          >
            <img
              src={item.image}
              alt={item.name}
              className="h-40 w-full object-cover rounded"
            />

            <h3 className="mt-3 font-semibold">
              {item.name}
            </h3>

            <p>₹{item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Wishlist;