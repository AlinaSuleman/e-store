import { products } from "../data/products"; 
import ProductCard from "../components/ProductCard";

export default function Products({ addToCart }) {
  return (
    <div className="p-10 flex flex-col items-center">
      <h1 className="text-4xl font-bold mb-6 animate-fadeIn delay-200">
        Our Collection
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 w-full max-w-6xl">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} addToCart={addToCart} />
        ))}
      </div>
    </div>
  );
}