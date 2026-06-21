export default function Header() {
  return (
    <nav className="bg-green-600 text-white p-4 flex justify-between">
      <h1 className="text-3xl font-bold">Blinkit</h1>

      <input
        type="text"
        placeholder="Search products..."
        className="bg-white text-black px-4 py-2 rounded w-96"
      />

      <button className="bg-yellow-400 text-black px-5 py-2 rounded">
        Cart
      </button>
    </nav>
  );
}