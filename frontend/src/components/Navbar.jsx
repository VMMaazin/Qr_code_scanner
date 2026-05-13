import { NavLink } from "react-router-dom";
import { Boxes, QrCode, ScanLine } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/scanner", label: "Scanner" },
  { to: "/admin", label: "Admin" },
];

const Navbar = () => (
  <header className="sticky top-0 z-40 border-b border-line bg-ink/80 backdrop-blur-xl">
    <nav className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
      <NavLink to="/" className="flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-lg bg-mint text-ink">
          <QrCode className="h-6 w-6" />
        </span>
        <span>
          <span className="block text-base font-black">Smart QR Product Scanner</span>
          <span className="text-xs text-white/50">ESP32-CAM inventory intelligence</span>
        </span>
      </NavLink>
      <div className="flex flex-wrap gap-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `rounded-lg px-4 py-2 text-sm font-semibold transition ${
                isActive ? "bg-white text-ink" : "text-white/70 hover:bg-white/10 hover:text-white"
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </div>
    </nav>
  </header>
);

export default Navbar;
