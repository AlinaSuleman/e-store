import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md py-4 px-10 flex items-center justify-between">
      <div className="text-2xl font-bold text-black">
        Elegant Bags Collection
      </div>
      <div className="flex items-center gap-6">
        <Link to="/" className="hover:text-gray-700">Home</Link>
        <Link to="/products" className="hover:text-gray-700">Shop</Link>
        <Link to="/cart" className="hover:text-gray-700">Cart</Link>
        <Link to="/login" className="hover:text-gray-700">Login</Link>
      </div>
    </nav>
  );
}
