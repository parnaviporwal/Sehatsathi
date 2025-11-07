import { Link } from "react-router-dom";

export default function Login() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-[#F5F3D8]">
      <div className="bg-white shadow-md rounded-2xl p-8 w-80 border border-[#87AECE]">
        <h1 className="text-xl font-semibold text-center text-[#1D2A62] mb-4">
          Login
        </h1>
        <form className="space-y-4">
          <div>
            <label className="block text-sm text-[#1D2A62] mb-1">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border border-[#87AECE] rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#AFD06E]"
            />
          </div>
          <div>
            <label className="block text-sm text-[#1D2A62] mb-1">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full border border-[#87AECE] rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#AFD06E]"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-[#AFD06E] text-[#1D2A62] text-sm py-2 rounded-md hover:bg-[#87AECE]"
          >
            Login
          </button>
        </form>

        <p className="text-xs text-center text-[#437118] mt-4">
          Don’t have an account?{" "}
          <Link to="/register" className="text-[#1D2A62] underline">
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
}
