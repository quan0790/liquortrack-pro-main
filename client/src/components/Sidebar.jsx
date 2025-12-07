import React, { useEffect, useState } from "react";
import { LayoutDashboard, Package, ShoppingCart, FileText, Users, Settings, LogOut, Menu } from "lucide-react";
import { NavLink } from "./NavLink"; // Adjust relative path as needed
import { cn } from "../lib/utils";
import { Tooltip, TooltipTrigger, TooltipContent } from "./ui/tooltip"; // import your tooltip

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Inventory", href: "/inventory", icon: Package },
  { name: "POS", href: "/pos", icon: ShoppingCart },
  { name: "Sales", href: "/sales", icon: FileText },
  { name: "Reports", href: "/reports", icon: FileText },
  { name: "Suppliers", href: "/suppliers", icon: Users },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const [user, setUser] = useState({ name: "", role: "" });
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem("user"));
    if (loggedInUser) setUser(loggedInUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/auth";
  };

  return (
    <div
      className={cn(
        "flex h-screen flex-col bg-[#1f1f2e] text-gray-200 border-r border-gray-700 transition-width duration-300",
        collapsed ? "w-20" : "w-64"
      )}
    >
      {/* Logo & Collapse Button */}
      <div className="flex h-16 items-center justify-between border-b border-gray-700 px-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#5c2c90]">
            <ShoppingCart className="h-6 w-6 text-white" />
          </div>
          {!collapsed && (
            <div>
              <h1 className="text-lg font-bold text-white">LiquorMIS</h1>
              <p className="text-xs text-gray-400">Management System</p>
            </div>
          )}
        </div>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1 text-gray-400 hover:text-white"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-2 py-4">
        {navigation.map((item) => {
          const Icon = item.icon;
          return (
            <Tooltip key={item.name}>
              <TooltipTrigger asChild>
                <NavLink
                  to={item.href}
                  end
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-400 transition-colors hover:bg-[#5c2c90] hover:text-white",
                    collapsed && "justify-center"
                  )}
                  activeClassName="bg-[#5c2c90] text-white"
                >
                  <Icon className="h-5 w-5" />
                  {!collapsed && item.name}
                </NavLink>
              </TooltipTrigger>
              {collapsed && <TooltipContent>{item.name}</TooltipContent>}
            </Tooltip>
          );
        })}
      </nav>

      {/* User Section */}
      <div className="border-t border-gray-700 p-4">
        <Tooltip>
          <TooltipTrigger asChild>
            <div
              className={cn(
                "flex items-center gap-3 rounded-lg bg-[#2c2c3c] p-3 cursor-pointer",
                collapsed && "justify-center"
              )}
              onClick={handleLogout}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#5c2c90] text-white font-semibold">
                {user.name ? user.name.charAt(0) : "U"}
              </div>
              {!collapsed && (
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">
                    {user.name || "Unknown User"}
                  </p>
                  <p className="text-xs text-gray-400">{user.role || "Role"}</p>
                </div>
              )}
              <LogOut className="h-4 w-4 text-gray-400" />
            </div>
          </TooltipTrigger>
          {collapsed && <TooltipContent>Logout</TooltipContent>}
        </Tooltip>
      </div>
    </div>
  );
}
