// src/components/Footer.jsx
export default function Footer() {
  return (
    <footer className="bg-[#1D2A62] text-[#F5F3D8] py-4">
      <div className="container mx-auto text-center text-sm">
        © {new Date().getFullYear()} SehatSathi AI — Designed for AI-Manthan Hackathon
      </div>
    </footer>
  );
}
