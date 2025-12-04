import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="flex justify-between items-center px-10 py-4 bg-black text-white shadow-lg">
      <h2 className="text-2xl font-bold">MyPortfolio</h2>

      <div className="flex gap-5">
        <Link className="hover:text-blue-400 transition" to="/">Home</Link>
        <Link className="hover:text-blue-400 transition" to="/about">Tentang</Link>
        <Link className="hover:text-blue-400 transition" to="/services">Layanan</Link>
        <Link className="hover:text-blue-400 transition" to="/portfolio">Portfolio</Link>
        <Link className="hover:text-blue-400 transition" to="/contact">Kontak</Link>
      </div>
    </nav>
  );
}

export default Navbar;
