import {
  Bookmark,
  User,
  Megaphone,
  Images,
  ShoppingCart,
  Wallet,
  Bell,
  Database,
  Share2,
  BarChart2,
  Sparkle,
  ChevronDown,
} from "lucide-react";
import { useState, useRef } from "react";

const Sidebar = () => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const closeTimeout = useRef(null);

  const handleMouseEnter = (id) => {
    if (closeTimeout.current) clearTimeout(closeTimeout.current);
    setOpenDropdown(id);
  };

  const handleMouseLeave = () => {
    closeTimeout.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 300); // 0.3 sec delay before hide
  };

  const menuItems = [
    { id: 1, icon: <Bookmark className="w-5 h-5" />, label: "Saved", subItems: ["Saved 1", "Saved 2", "Saved 3"] },
    { id: 2, icon: <User className="w-5 h-5" />, label: "CRM", active: true, labelClass: "font-bold", subItems: ["Contacts", "Teams", "Permissions"] },
    { id: 3, icon: <Megaphone className="w-5 h-5" />, label: "Marketing", subItems: ["Campaigns", "Ads", "Analytics"] },
    { id: 4, icon: <Images className="w-5 h-5" />, label: "Media", subItems: ["Media Library", "Brand Kit"] },
    { id: 5, icon: <ShoppingCart className="w-5 h-5" />, label: "Commerce", subItems: ["Products", "Checkout", "Orders"] },
    { id: 6, icon: <Wallet className="w-5 h-5" />, label: "Finance", subItems: ["Billing", "Invoices", "Payments"] },
    { id: 7, icon: <Bell className="w-5 h-5" />, label: "Notifications", subItems: ["Notifications", "Alerts", "Settings"] },
    { id: 8, icon: <Database className="w-5 h-5" />, label: "Database", subItems: ["Database 1", "Database 2", "Backups"] },
    { id: 9, icon: <Share2 className="w-5 h-5" />, label: "Integrations", subItems: ["Integration 1", "Integration 2", "Integration 3"] },
    { id: 10, icon: <BarChart2 className="w-5 h-5" />, label: "Analytics", subItems: ["Reports", "Charts", "Insights"] },
  ];

  return (
    <div className="fixed left-0 top-[40px] w-16 bg-[#430027] flex flex-col items-center py-4 z-50"
         style={{ height: "calc(100vh - 40px)" }}>

      <div className="flex-1 overflow-y-auto w-full flex flex-col items-center gap-2 scroll-invisible"
           style={{ overflowX: "visible" }}>

        {menuItems.map((item) => (
          <div key={item.id} className="w-full flex justify-center" style={{ position: "static" }}>

            <div className="relative"
                 onMouseEnter={() => handleMouseEnter(item.id)}
                 onMouseLeave={handleMouseLeave}>

              {/* Sidebar icon */}
              <button
                className={`
                  w-10 h-10 flex items-center justify-center rounded-lg 
                  transition-all text-white
                  ${item.active ? "bg-pink-800 shadow-lg" : "text-white/50 hover:bg-pink-900/30 hover:text-white"}
                `}
                aria-label={item.label}
              >
                {item.icon}
              </button>

              {/* Dropdown */}
              {openDropdown === item.id && (
                <div
                  className="fixed bg-[#430027] text-white rounded-lg shadow-2xl py-2 px-1 mt-1 
                             min-w-[180px] z-[9999] animate-in fade-in duration-200"
                  style={{
                    backdropFilter: "blur(8px)",
                    left: "72px", // more gap added
                    top: `${(menuItems.findIndex((m) => m.id === item.id) * 48) + 60}px`,
                  }}
                >
                  {/* Label */}
                  <div className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wide mb-1 ${item.labelClass || "text-white/60"}`}>
                    {item.label}
                  </div>

                  {/* Sub Menu */}
                  <div className="flex flex-col gap-0.5">
                    {item.subItems?.map((sub, i) => (
                      <button
                        key={i}
                        className={`
                          px-3 py-2 rounded-md cursor-pointer text-sm text-left transition-all
                          text-white hover:bg-pink-600/20 hover:text-white
                          ${sub === "Contacts" ? "bg-pink-500/30 text-white font-semibold" : ""}
                        `}
                      >
                        {sub}
                      </button>
                    ))}
                  </div>
                </div>
              )}

            </div>

          </div>
        ))}
      </div>

      {/* Bottom */}
      <div className="w-full flex flex-col items-center gap-2 pt-2 border-t border-white/10">
        <button className="w-10 h-10 flex items-center justify-center rounded-lg text-white/50 hover:text-white hover:bg-pink-900/40 transition">
          <Sparkle className="w-5 h-5 text-white" />
        </button>

        <button className="w-full py-3 flex items-center justify-center hover:bg-pink-900/30 transition">
          <ChevronDown className="w-5 h-5 text-white" />
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
