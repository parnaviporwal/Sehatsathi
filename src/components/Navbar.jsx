// src/components/Navbar.jsx
import { Link } from "react-router-dom";
import Logo from "../assets/images/logo.jpeg"; // import your logo image

export default function Navbar() {
  return (
    <nav className="bg-[#182150] text-white border-b-2 border-[#87AECE] shadow-md">
      <div className="container mx-auto px-4 py-2 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img src={Logo} alt="SehatSathi AI Logo" className="h-10 w-auto mr-2" />
          
        </Link>

        {/* Nav Links */}
        <div className="hidden md:flex space-x-4 text-sm">
          <Link to="/" className="hover:text-[#87AECE] transition">Home</Link>
          <Link to="/about" className="hover:text-[#87AECE] transition">About</Link>
          <Link to="/diet" className="hover:text-[#87AECE] transition">Diet</Link>
          <Link to="/login" className="bg-[#AFD06E] text-[#1D2A62] px-3 py-1 rounded-md hover:bg-[#87AECE] transition">
            Login
          </Link>
        </div>
      </div>
    </nav>
  );
}
