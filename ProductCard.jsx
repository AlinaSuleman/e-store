export default function ProductCard({ product, addToCart }) {
  return (
    <div className="bg-white shadow rounded p-4 text-center hover:shadow-lg transition">
      <img
        src={product.img}
        alt={product.name}
        className="h-40 mx-auto object-cover mb-2"
      />
      <h2 className="font-semibold mt-2">{product.name}</h2>
      <p>Rs {product.price}</p>
      <button
        onClick={() => addToCart(product)}
        className="bg-black text-white px-4 py-2 mt-3 rounded hover:scale-105 transition"
      >
        Add to Cart
      </button>
    </div>
  );
}