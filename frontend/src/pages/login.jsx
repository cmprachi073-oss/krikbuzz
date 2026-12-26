import { useState } from "react";

function Login({ onLogin, onClose }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email.includes("@")) return setError("Enter a valid email address");
    if (password.length < 4) return setError("Password must be at least 4 characters long");
    const name = email.split("@")[0];
    localStorage.setItem("user", name);
    onLogin(name);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <form onSubmit={handleLogin} className="bg-white p-7 w-full max-w-sm rounded-xl shadow-md flex flex-col gap-3">
        <h2 className="text-2xl font-bold text-[#009270]">Login</h2>
        <p className="text-sm text-gray-500">Welcome to krikbuzz</p>
        {error && <div className="bg-red-100 text-red-600 text-sm p-2 rounded">{error}</div>}
        <input type="email" placeholder="Email" value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border border-gray-300 rounded p-2.5" />
        <input type="password" placeholder="Password" value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border border-gray-300 rounded p-2.5" />
        <button className="bg-[#009270] text-white py-2.5 rounded font-bold cursor-pointer">
          Login 
        </button>
        <button type="button" onClick={onClose} className="text-sm text-gray-500 cursor-pointer">
         GO Back
        </button>
        <button type="button" onClick={() => { setEmail("prachi@example.com"); setPassword("password"); }} className="text-sm text-gray-500 cursor-pointer">
          Use Demo Credentials
        </button>
      </form>
    </div>
  );
}
export default Login;