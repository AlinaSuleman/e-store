import { Link } from "react-router-dom";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Home({ addToCart }) {
  return (
    <div className="p-10 flex flex-col items-center">
      <h1 className="text-5xl font-bold mb-6 animate-fadeIn delay-200">
        Welcome to Elegant Bags Collection
      </h1>
      <p className="text-lg mb-8 text-gray-700 animate-fadeIn delay-400">
        Discover premium bags for every occasion
      </p>
      <Link
        to="/products"
        className="bg-black text-white px-6 py-3 rounded hover:bg-gray-800 transition mb-10"
      >
        Shop Now
      </Link>

      <h2 className="text-3xl font-semibold mb-6">Featured Bags</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 w-full max-w-6xl">
        {products.slice(0, 4).map((p) => (
          <ProductCard key={p.id} product={p} addToCart={addToCart} />
        ))}
      </div>
    </div>
  );
}