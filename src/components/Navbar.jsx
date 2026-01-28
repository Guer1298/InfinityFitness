import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { CiSearch } from "react-icons/ci";
import { CgProfile } from "react-icons/cg";
import { RiShoppingBag4Line } from "react-icons/ri";
import { TbMenu } from "react-icons/tb";
import { IoIosArrowBack } from "react-icons/io";
import { useContext } from "react";
import { ShopContext } from "../context/ShopContext";


const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);

  const { setShowSearch,getCartCount } = useContext(ShopContext);

  return (
    <>
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 z-40 h-16 bg-white/80 backdrop-blur-md border-b border-black/5">
        <div className="h-full max-w-7xl mx-auto flex items-center justify-between px-6 md:px-12">

          {/* Logo */}
          <Link
            to="/"
            className="text-xs tracking-[0.18em] uppercase font-medium"
          >
            INFINITY
            <span className="opacity-60 ml-1">FITNESS</span>
          </Link>

          {/* Desktop Links */}
          <ul className="hidden md:flex gap-10 text-xs font-light">
            {[
              { to: "/", label: "Home" },
              { to: "/collection", label: "Productos" },
              { to: "/about", label: "Descubre Infinity" },
            ].map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  className={({ isActive }) =>
                    `transition-opacity ${
                      isActive ? "opacity-100" : "opacity-50 hover:opacity-100"
                    }`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-6">
            <CiSearch onClick={()=>setShowSearch(true)} className="w-5 opacity-60 hover:opacity-100 transition cursor-pointer" />

            {/* Profile */}
            <div className="relative">
              <button
                onClick={() => setUserOpen(!userOpen)}
                className="opacity-60 hover:opacity-100 transition"
              >
                <CgProfile className="w-5" />
              </button>

              {userOpen && (
                <div className="absolute right-0 mt-3 w-44 rounded-xl bg-white shadow-sm border border-black/5 text-xs">
                  {["Mi cuenta", "Mis pedidos", "Cerrar sesión"].map(item => (
                    <button
                      key={item}
                      className="block w-full text-left px-4 py-2 hover:bg-black/5 transition"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Cart */}
            <Link to="/cart" className="relative opacity-60 hover:opacity-100 transition">
              <RiShoppingBag4Line className="w-5" />
              <span className="absolute -top-1 -right-2 h-4 min-w-4 px-1 rounded-full bg-black text-white text-[10px] flex items-center justify-center">
                {getCartCount()}
              </span>
            </Link>

            {/* Mobile menu */}
            <button
              onClick={() => setMenuOpen(true)}
              className="md:hidden opacity-60 hover:opacity-100 transition"
            >
              <TbMenu className="w-5" />
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE MENU */}
      {menuOpen && (
        <aside className="fixed inset-0 z-50 md:hidden">
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black/20"
            onClick={() => setMenuOpen(false)}
          />

          {/* Panel */}
          <div className="absolute right-0 top-0 h-full w-full bg-white px-8 pt-8 flex flex-col">
            <button
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 mb-16 text-sm opacity-60"
            >
              <IoIosArrowBack />
              Back
            </button>

            <nav className="flex flex-col gap-10 text-2xl font-light">
              {[
                { to: "/", label: "Home" },
                { to: "/collection", label: "Productos" },
                { to: "/about", label: "Descubre Infinity" },
              ].map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </NavLink>
              ))}
            </nav>

            <footer className="mt-auto pb-6 text-xs text-black/40">
              © {new Date().getFullYear()} INFINITY FITNESS
            </footer>
          </div>
        </aside>
      )}
    </>
  );
};

export default Navbar;
