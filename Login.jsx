import { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setMessage("Please enter username and password");
      return;
    }

    setMessage("Login successful!");
    setEmail("");
    setPassword("");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      
      {/* MAIN CARD */}
      <div className="w-[520px] border border-gray-300">

        {/* HEADER STRIP (NUDE) */}
        <div className="bg-[#e3b7a0] py-4 text-center">
          <h2 className="tracking-widest font-semibold text-gray-800">
            WELCOME
          </h2>
        </div>

        {/* FORM BODY */}
        <div className="p-6">

          {/* MESSAGE */}
          {message && (
            <div className="mb-4 text-center text-sm text-green-700">
              {message}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-3">

            <input
              type="email"
              placeholder="Username / Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-400 px-3 py-2"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-400 px-3 py-2"
            />

            {/* OPTIONS ROW */}
            <div className="flex justify-between text-sm">
              <label className="flex items-center gap-1">
                <input type="checkbox" />
                Remember me
              </label>

              <span className="cursor-pointer hover:underline">
                Forgot Password?
              </span>
            </div>

            {/* LOGIN BUTTON */}
            <button
              type="submit"
              className="w-full bg-[#c0392b] text-white py-2 font-semibold"
            >
              LOGIN
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}