import { useState, useEffect, useRef } from "react";
import {
  Search,
  Plus,
  Phone,
  Store,
  HelpCircle,
  Settings,
  Bell,
} from "lucide-react";
import InsertEmoticonIcon from "@mui/icons-material/InsertEmoticon";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const dropdownRef = useRef();

  // Load logged-in user from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("loggedInUser");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setUser(null);
    navigate("/login");
  };

  return (
    <div className="w-full bg-[#430027] text-white px-4 py-1 flex items-center justify-between shadow-md">
      {/* Left Section */}
      <div className="flex items-center gap-3 flex-1 max-w-xl">
        <div className="text-orange-400 h-10 w-10 py-1.5 ml-2.5">
          <InsertEmoticonIcon />
        </div>

        <div className="flex items-center bg-white/10 border border-white/20 rounded-full px-3 ml-9 w-full">
          <input
            type="text"
            placeholder="Search HubSpot"
            className="bg-transparent p-1.5 outline-none text-white placeholder-white/60 w-full"
          />
          <Search className="w-5 h-5 text-white/80" />
        </div>

        <button className="ml-2 w-8 h-8 flex p-1 items-center justify-center rounded-full border border-white/30 hover:bg-white/10">
          <Plus className="w-5 h-5" />
        </button>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-6 pr-4">
        <button className="flex items-center gap-1 text-white">
          <span className="text-sm">Upgrade</span>
        </button>

        <div className="w-px h-6 bg-white/20"></div>

        <Phone className="w-5 h-5 text-white/80 hover:text-white cursor-pointer" />
        <Store className="w-5 h-5 text-white/80 hover:text-white cursor-pointer" />
        <HelpCircle className="w-5 h-5 text-white/80 hover:text-white cursor-pointer" />
        <Settings className="w-5 h-5 text-white/80 hover:text-white cursor-pointer" />
        <Bell className="w-5 h-5 text-white/80 hover:text-white cursor-pointer" />

        <div className="w-px h-6 bg-white/20"></div>

        <span className="text-pink-400 font-medium cursor-pointer">
          Assistant
        </span>

        <div className="w-px h-6 bg-white/20"></div>

        {/* Profile */}
        <div
          className="relative flex items-center gap-2 cursor-pointer"
          ref={dropdownRef}
        >
          <div
            className="w-7 h-7 rounded-full bg-gray-300 flex items-center justify-center"
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            {user?.name?.[0]?.toUpperCase() || "G"}
          </div>
          <span className="text-sm">{user?.name || "Guest"}</span>

          {/* Dropdown */}
          {dropdownOpen && (
            <div className="absolute right-0 mt-10 w-44 bg-white text-black rounded-md shadow-lg overflow-hidden z-50">
              {!user ? (
                <>
                  <button
                    className="block w-full text-left px-4 py-2 hover:bg-gray-200"
                    onClick={() => navigate("/login")}
                  >
                    Login
                  </button>
                  <button
                    className="block w-full text-left px-4 py-2 hover:bg-gray-200"
                    onClick={() => navigate("/signup")}
                  >
                    Signup
                  </button>
                </>
              ) : (
                <>
                  {/* Admin panel only for admin */}
                  {user.role === "admin" && (
                    <button
                      className="block w-full text-left px-4 py-2 hover:bg-gray-200"
                      onClick={() => navigate("/")}
                    >
                      Admin Panel
                    </button>
                  )}
                  <button
                    className="block w-full text-left px-4 py-2 hover:bg-gray-200"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
