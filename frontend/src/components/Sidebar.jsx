
import { NavLink } from "react-router-dom";
import { Home, Compass, Clock, ThumbsUp, PlaySquare, User, Settings, LogOut, Film } from "lucide-react";
import { cn } from "../lib/utils";
import { useAuthStore } from "../store/useAuthStore";

const Sidebar = () => {
  const { isLoggedIn } = useAuthStore();

  const navItems = [
    { icon: Home, label: "Home", path: "/" },
    { icon: Compass, label: "Explore", path: "/explore" },
    { icon: Film, label: "Shorts", path: "/shorts" },
    { icon: PlaySquare, label: "Subscriptions", path: "/subscriptions" },
  ];

  const libraryItems = [
    { icon: Clock, label: "History", path: "/watch-history" },
    { icon: ThumbsUp, label: "Liked Videos", path: "/liked-videos" },
    { icon: PlaySquare, label: "Your Videos", path: "/channel-content" },
  ];

  return (
    <aside className="w-64 h-[calc(100vh-4rem)] sticky top-16 overflow-y-auto hidden md:flex flex-col py-4 border-r border-white/5 bg-card/30 backdrop-blur-xl scrollbar-hide">
      <div className="px-3 py-2">
        <div className="space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 group",
                  isActive
                    ? "bg-primary text-white shadow-lg shadow-primary/25"
                    : "text-muted-foreground hover:bg-white/5 hover:text-white hover:pl-4"
                )
              }
            >
              <item.icon className={cn("h-4 w-4 transition-transform duration-300 group-hover:scale-110")} />
              {item.label}
            </NavLink>
          ))}
        </div>
      </div>

      {isLoggedIn && (
        <div className="px-3 py-2 mt-4">
          <h3 className="mb-3 px-4 text-xs font-bold text-muted-foreground/50 uppercase tracking-widest">
            Library
          </h3>
          <div className="space-y-1">
            {libraryItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 group",
                    isActive
                      ? "bg-primary text-white shadow-lg shadow-primary/25"
                      : "text-muted-foreground hover:bg-white/5 hover:text-white hover:pl-4"
                  )
                }
              >
                <item.icon className={cn("h-4 w-4 transition-transform duration-300 group-hover:scale-110")} />
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}

      <div className="mt-auto px-3 py-2">
        <div className="space-y-1">
           <NavLink
              to="/settings"
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 group",
                  isActive
                    ? "bg-primary text-white shadow-lg shadow-primary/25"
                    : "text-muted-foreground hover:bg-white/5 hover:text-white hover:pl-4"
                )
              }
            >
              <Settings className="h-4 w-4 transition-transform duration-300 group-hover:rotate-90" />
              Settings
            </NavLink>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
