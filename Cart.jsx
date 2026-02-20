export default function Cart({ cart, updateQuantity }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="p-10 flex flex-col items-center">
      <h1 className="text-4xl font-bold mb-6">Your Cart</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-6xl">
            {cart.map((item) => (
              <div
                key={item.id}
                className="bg-white shadow rounded p-4 text-center"
              >
                <img
                  src={item.img}
                  alt={item.name}
                  className="h-40 mx-auto object-cover mb-2"
                />
                <h2 className="font-semibold mt-2">{item.name}</h2>
                <p>Rs {item.price}</p>
                <div className="flex items-center justify-center mt-2 gap-2">
                  <button
                    onClick={() => updateQuantity(item.id, -1)}
                    className="bg-gray-200 px-2 rounded hover:bg-gray-300"
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, 1)}
                    className="bg-gray-200 px-2 rounded hover:bg-gray-300"
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-bold mt-6">Total: Rs {total}</h2>
        </>
      )}
    </div>
  );
}