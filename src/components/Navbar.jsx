import { useState } from "react";
import { Menu, X } from "lucide-react"; // آیکن‌های زیبا و سبک

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-slate-900 text-white fixed top-0 left-0 z-50">
        <div className="block md:hidden bg-red-600 text-white text-center">Mobile View</div>
<div className="hidden md:block bg-green-600 text-white text-center">Desktop View</div>

      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        {/* لوگو */}
        <h1 className="text-2xl font-bold text-indigo-400">Zahra Heshmati</h1>

        {/* منوی دسکتاپ */}
        <div className="hidden md:flex flex-row gap-28 text-lg font-medium">
          <span className="hover:text-indigo-400 cursor-pointer transition-colors duration-300">Home</span>
          <span className="hover:text-indigo-400 cursor-pointer transition-colors duration-300">About</span>
          <span className="hover:text-indigo-400 cursor-pointer transition-colors duration-300">Projects</span>
          <span className="hover:text-indigo-400 cursor-pointer transition-colors duration-300">Contact</span>
        </div>

        {/* آیکن موبایل */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* منوی کشویی موبایل */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-slate-800 text-white transform ${
          isOpen ? "translate-x-0" : "translate-x-full"
        } transition-transform duration-300 ease-in-out md:hidden z-40`}
      >
        <div className="flex flex-col items-start p-6 space-y-6 mt-20 text-lg font-medium">
          <span
            className="hover:text-indigo-400 cursor-pointer transition-colors duration-300"
            onClick={() => setIsOpen(false)}
          >
            Home
          </span>
          <span
            className="hover:text-indigo-400 cursor-pointer transition-colors duration-300"
            onClick={() => setIsOpen(false)}
          >
            About
          </span>
          <span
            className="hover:text-indigo-400 cursor-pointer transition-colors duration-300"
            onClick={() => setIsOpen(false)}
          >
            Projects
          </span>
          <span
            className="hover:text-indigo-400 cursor-pointer transition-colors duration-300"
            onClick={() => setIsOpen(false)}
          >
            Contact
          </span>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;




