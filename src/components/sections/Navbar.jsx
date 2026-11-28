import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

import Logo from "../ui/Logo";

const navItems = [
  { name: "Home", link: "#home" },
  { name: "About", link: "#about" },
  { name: "Education", link: "#education" },
  { name: "Pricing", link: "#pricing" },
  { name: "Services", link: "#services" },
  { name: "Why Us", link: "#whyus" },
];

const Navbar = () => {
  const navRef = useRef(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [navTheme, setNavTheme] = useState("dark");

  useEffect(() => {
    const zones = [...document.querySelectorAll("[data-nav-theme]")];

    const checkTheme = () => {
      const y = navRef.current.offsetHeight / 2;
      const current = zones.findLast((zone) => {
        const { top, bottom } = zone.getBoundingClientRect();
        return top <= y && bottom > y;
      });
      setNavTheme(current?.dataset.navTheme ?? "light");
    };

    checkTheme();
    window.addEventListener("scroll", checkTheme, { passive: true });
    window.addEventListener("resize", checkTheme);
    return () => {
      window.removeEventListener("scroll", checkTheme);
      window.removeEventListener("resize", checkTheme);
    };
  }, []);

  const isDark = navTheme === "dark";

  return (
    <nav
      ref={navRef}
      className={`w-full px-6 py-3 flex justify-center fixed top-0 left-0 z-50 ${
        isDark ? "text-white" : "text-[#0A1A44]"
      } transition-colors duration-300 backdrop-blur-sm`}
    >
      <div className="w-full max-w-7xl flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <Logo />

          <div className="md:flex hidden items-center gap-6">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.link}
                className="text-lg opacity-80 transition-opacity hover:opacity-100"
              >
                {item.name}
              </a>
            ))}
            <button
              className={`max-lg:hidden font-semibold px-6 py-2 transition-colors duration-300 rounded-xl ${
                isDark
                  ? "hover:bg-gray-200 text-black bg-white"
                  : "hover:bg-blue-700 text-white bg-blue-600"
              }`}
            >
              Get Started
            </button>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden p-4 flex flex-col gap-2 rounded-lg backdrop-blur-md text-white bg-black/90">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.link}
                onClick={() => setIsMenuOpen(false)}
                className="px-4 py-3 hover:bg-white/10 text-white/80"
              >
                {item.name}
              </a>
            ))}
            <button className="font-semibold px-4 py-3 self-start rounded-lg text-black bg-white">
              Get Started
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
