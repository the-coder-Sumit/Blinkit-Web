import products from "../data/products";
import ProductCard from "./ProductCard";

function ProductSection({
  searchTerm,
  selectedCategory,
}) {

  const filteredProducts =
    products.filter((product) => {

      const matchesSearch =
        product.name
          .toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          );

      const matchesCategory =
        selectedCategory === "All" ||
        product.category ===
          selectedCategory;

      return (
        matchesSearch &&
        matchesCategory
      );
    });

  return (
    <div className="px-8 py-8">
      <h2 className="text-2xl font-bold mb-5">
        Best Sellers
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-5">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(
            (product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            )
          )
        ) : (
          <h2 className="text-xl font-semibold">
            No Product Found 😢
          </h2>
        )}
      </div>
    </div>
  );
}

export default ProductSection;