import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-gradient-to-b from-blue-900 to-blue-800 text-white flex flex-col">
      
      {/* Brand */}
      <div className="p-6 text-2xl font-bold flex items-center gap-2 border-b border-blue-700">
        📱 <span>Sewa iPhone</span>
      </div>

      {/* Menu */}
      <nav className="flex-1 p-4 space-y-2">
        <MenuItem to="/dashboard/home" icon="🏠" label="Home" />
        <MenuItem to="/dashboard/iphone" icon="📦" label="Data iPhone" />
        <MenuItem to="/dashboard/sewa" icon="📄" label="Data Sewa" />
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-blue-700">
        <button className="w-full bg-red-500 hover:bg-red-600 py-2 rounded-xl font-semibold shadow">
          🚪 Logout
        </button>
      </div>
    </aside>
  );
}

/* ========== COMPONENT MENU ITEM ========== */

function MenuItem({ to, icon, label }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 rounded-xl transition ${
          isActive
            ? "bg-white text-blue-700 font-semibold shadow"
            : "text-blue-100 hover:bg-blue-700"
        }`
      }
    >
      <span className="text-xl">{icon}</span>
      <span>{label}</span>
    </NavLink>
  );
}
