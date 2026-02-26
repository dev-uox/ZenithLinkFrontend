import { useEffect, useState, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import logo from "../../assets/logos/logo.svg";

export default function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cloudOpen, setCloudOpen] = useState(false);

  const location = useLocation();
  const desktopDropdownRef = useRef(null);
  const mobileDropdownRef = useRef(null);

  /* ---------------- Auth ---------------- */
  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(Boolean(token));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  /* ---------------- Route change close ---------------- */
  useEffect(() => {
    setMenuOpen(false);
    setCloudOpen(false);
  }, [location.pathname]);

  /* ---------------- Outside click close ---------------- */
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        desktopDropdownRef.current &&
        !desktopDropdownRef.current.contains(e.target) &&
        mobileDropdownRef.current &&
        !mobileDropdownRef.current.contains(e.target)
      ) {
        setCloudOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  /* ---------------- ESC + Scroll Lock ---------------- */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setCloudOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);

    document.body.classList.toggle("overflow-hidden", menuOpen);

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("overflow-hidden");
    };
  }, [menuOpen]);

  const isActive = (path) => location.pathname.startsWith(path);

  const linkBase =
    "text-gray-900 text-base lg:text-lg font-medium transition hover:text-[#1f6300]";
  const linkActive = "text-[#1f6300]";

  /* ================================ */
  return (
    <div className="relative">
      {/* ---------- Topbar ---------- */}
      <div className="h-8 bg-[#1f6300] flex items-center justify-between md:justify-end px-4 md:px-16">
        <a
          href="mailto:sales@zenithlink.us"
          className="hidden sm:flex text-white font-bold"
        >
          sales@zenithlink.us
        </a>

        <div className="flex gap-3 ml-auto">
          <FaFacebookF className="text-white hover:opacity-80 cursor-pointer" />
          <FaXTwitter className="text-white hover:opacity-80 cursor-pointer" />
          <FaInstagram className="text-white hover:opacity-80 cursor-pointer" />
        </div>
      </div>

      {/* ---------- Header ---------- */}
      <header className="sticky top-0 bg-white border-b z-50">
        <div className="flex items-center justify-between px-4 md:px-16 py-2">
          {/* Logo */}
          <Link to="/" aria-label="Home">
            <img src={logo} className="w-36 sm:w-48 md:w-56" />
          </Link>

          {/* -------- Desktop Nav -------- */}
          <nav className="hidden lg:flex items-center gap-6">
            {[
              ["Spectrum Business", "/internet/spectrum-business"],
              ["AT&T Business", "/internet/att-business"],
              ["Comcast Business", "/internet/comcast-business"],
              ["Acc Business", "/internet/acc-business"],
            ].map(([label, path]) => (
              <Link
                key={path}
                to={path}
                className={`${linkBase} ${
                  isActive(path) ? linkActive : ""
                } border-r pr-4`}
              >
                {label}
              </Link>
            ))}

            {/* Cloud dropdown */}
            <div
              ref={desktopDropdownRef}
              className="relative"
              onMouseEnter={() => setCloudOpen(true)}
              onMouseLeave={() => setCloudOpen(false)}
            >
              <button className={`${linkBase} flex items-center gap-1 border-r pr-4`}>
                Cloud Services
                <ChevronDown size={18} className={cloudOpen ? "rotate-180" : ""} />
              </button>

              {cloudOpen && (
                <div className="absolute top-full mt-2 w-56 bg-white border rounded shadow-lg">
                  <Link className="block px-4 py-2 hover:bg-gray-100" to="/internet/ringcentral">
                    RingCentral
                  </Link>
                  <Link className="block px-4 py-2 hover:bg-gray-100" to="/internet/cloudsevices/spectrumvoip">
                    Spectrum VoIP
                  </Link>
                </div>
              )}
            </div>

            <Link
              to="/contact-us"
              className={`${linkBase} ${isActive("/contact-us") ? linkActive : ""}`}
            >
              Contact Us
            </Link>

            {isLoggedIn && (
              <>
                <Link to="/admin" className={`${linkBase} border-l pl-4`}>
                  Admin
                </Link>
                <button
                  onClick={handleLogout}
                  className="px-3 py-1 bg-red-600 text-white rounded"
                >
                  Logout
                </button>
              </>
            )}
          </nav>

          {/* -------- Mobile Toggle -------- */}
          <button
            className="lg:hidden text-3xl"
            onClick={() => setMenuOpen(true)}
          >
            <Menu />
          </button>
        </div>

        {/* -------- Mobile Drawer -------- */}
        {menuOpen && (
          <aside className="fixed inset-0 z-50 flex">
            <div
              className="flex-1 bg-black/40"
              onClick={() => setMenuOpen(false)}
            />
            <div className="w-[86%] max-w-sm bg-white shadow-xl p-4">
              <div className="flex justify-between items-center mb-4">
                <img src={logo} className="h-10" />
                <button onClick={() => setMenuOpen(false)}>
                  <X />
                </button>
              </div>

              <nav className="space-y-2">
                {[
                  ["Spectrum Business", "/internet/spectrum-business"],
                  ["AT&T Business", "/internet/AttBusiness"],
                  ["Comcast Business", "/internet/ComcastBusiness"],
                  ["Acc Business", "/internet/AccBusiness"],
                ].map(([label, path]) => (
                  <Link
                    key={path}
                    to={path}
                    onClick={() => setMenuOpen(false)}
                    className={`${linkBase} block py-2 border-b`}
                  >
                    {label}
                  </Link>
                ))}

                {/* Mobile Cloud */}
                <div ref={mobileDropdownRef}>
                  <button
                    className="flex justify-between w-full py-2"
                    onClick={() => setCloudOpen(!cloudOpen)}
                  >
                    Cloud Services <ChevronDown />
                  </button>
                  {cloudOpen && (
                    <div className="ml-3 border-l pl-3">
                      <Link to="/internet/cloudsevices/ringcentralvoip" className="block py-2">
                        RingCentral
                      </Link>
                      <Link to="/internet/cloudsevices/spectrumvoip" className="block py-2">
                        Spectrum VoIP
                      </Link>
                    </div>
                  )}
                </div>

                <Link to="/contact-us" className={`${linkBase} block py-2`}>
                  Contact Us
                </Link>

                {isLoggedIn && (
                  <>
                    <Link to="/admin" className={`${linkBase} block py-2`}>
                      Admin
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full mt-3 py-2 bg-red-600 text-white rounded"
                    >
                      Logout
                    </button>
                  </>
                )}
              </nav>
            </div>
          </aside>
        )}
      </header>
    </div>
  );
}
