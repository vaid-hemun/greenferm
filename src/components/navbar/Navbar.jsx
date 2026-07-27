import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, HeartHandshake } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Initiatives", path: "/initiatives" },
  { name: "Gallery", path: "/gallery" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/95 backdrop-blur-xl shadow-lg py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 lg:px-8 flex justify-between items-center">

          {/* Logo */}

          <Link
            to="/"
            className={`flex items-center gap-2 font-black text-2xl transition ${
              scrolled ? "text-green-900" : "text-white"
            }`}
          >
            <HeartHandshake
              className="text-lime-400"
              size={28}
            />

            Greenfems
          </Link>

          {/* Desktop Menu */}

          <nav className="hidden lg:flex items-center gap-10">

            {links.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `relative font-medium tracking-wide transition ${
                    scrolled
                      ? "text-gray-700 hover:text-green-700"
                      : "text-white hover:text-lime-300"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.name}

                    <span
                      className={`absolute left-0 -bottom-2 h-[2px] rounded-full bg-lime-400 transition-all duration-300 ${
                        isActive ? "w-full" : "w-0"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}

          </nav>

          {/* Desktop Buttons */}

          <div className="hidden lg:flex items-center gap-4">

            <Link
              to="/contact"
              className={`px-6 py-3 rounded-full border transition-all duration-300 ${
                scrolled
                  ? "border-green-700 text-green-700 hover:bg-green-700 hover:text-white"
                  : "border-white text-white hover:bg-white hover:text-black"
              }`}
            >
              Contact
            </Link>

            <Link
              to="/donate"
              className="px-7 py-3 rounded-full bg-lime-400 hover:bg-lime-500 transition-all shadow-xl font-semibold"
            >
              Donate
            </Link>

          </div>

          {/* Mobile */}

          <button
            onClick={() => setMobileMenu(true)}
            className={`lg:hidden ${
              scrolled ? "text-black" : "text-white"
            }`}
          >
            <Menu size={30} />
          </button>

        </div>
      </header>

      {/* Mobile Drawer */}

      <AnimatePresence>

        {mobileMenu && (

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 bg-white z-[100]"
          >

            <div className="flex justify-between items-center h-20 px-6 border-b">

              <span className="text-2xl font-black text-green-900">
                Greenfems
              </span>

              <button onClick={() => setMobileMenu(false)}>
                <X size={30} />
              </button>

            </div>

            <nav className="flex flex-col gap-8 mt-12 px-8">

              {links.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  onClick={() => setMobileMenu(false)}
                  className="text-3xl font-bold text-green-900"
                >
                  {item.name}
                </NavLink>
              ))}

              <Link
                to="/donate"
                onClick={() => setMobileMenu(false)}
                className="mt-6 bg-lime-400 rounded-full py-4 text-center font-bold text-lg"
              >
                Donate Now
              </Link>

            </nav>

          </motion.div>

        )}

      </AnimatePresence>
    </>
  );
};

export default Navbar;