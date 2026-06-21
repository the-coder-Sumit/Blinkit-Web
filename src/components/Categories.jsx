import categories from "../data/categories";

function Categories({
  selectedCategory,
  setSelectedCategory,
}) {
  return (
    <div className="px-8 py-6">
      <h2 className="text-2xl font-bold mb-5">
        Shop by Category
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
        <div
          onClick={() => setSelectedCategory("All")}
          className={`border rounded-xl p-4 shadow hover:shadow-lg cursor-pointer ${
            selectedCategory === "All"
              ? "bg-green-500 text-white"
              : ""
          }`}
        >
          <h3 className="text-center mt-3 font-medium">
            All
          </h3>
        </div>

        {categories.map((item) => (
          <div
            key={item.id}
            onClick={() =>
              setSelectedCategory(item.name)
            }
            className={`border rounded-xl p-4 shadow hover:shadow-lg cursor-pointer ${
              selectedCategory === item.name
                ? "bg-green-500 text-white"
                : ""
            }`}
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-20 h-20 mx-auto"
            />

            <h3 className="text-center mt-3 font-medium">
              {item.name}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Categories;