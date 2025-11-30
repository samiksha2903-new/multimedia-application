
import { Search, Upload, Bell, User, Menu } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import { useThemeStore } from "../store/useThemeStore";
import { Button } from "./Button";
import { Input } from "./Input";
import { cn } from "../lib/utils";

const NavBar = () => {
  const { authUser, isLoggedIn, logout } = useAuthStore();
  const { theme, switchTheme } = useThemeStore();
  const navigate = useNavigate();

  return (
    <nav className="h-16 fixed top-0 left-0 right-0 z-50 glass border-b-0 px-4 flex items-center justify-between transition-all duration-300">
      {/* Logo & Menu */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="md:hidden text-muted-foreground hover:text-primary">
          <Menu className="h-5 w-5" />
        </Button>
        <Link to="/" className="flex items-center gap-2 group">
          <div className="h-9 w-9 bg-gradient-to-br from-primary to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform duration-300">
             <span className="text-white font-bold text-xl">S</span>
          </div>
          <span className="font-bold text-xl tracking-tight hidden sm:block bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 group-hover:from-primary group-hover:to-purple-400 transition-all duration-300">StreamX</span>
        </Link>
      </div>

      {/* Search Bar */}
      <div className="hidden md:flex items-center max-w-md w-full mx-4">
        <div className="relative w-full group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors duration-300" />
          <Input 
            type="search" 
            placeholder="Search videos..." 
            className="pl-10 bg-secondary/30 border-transparent focus:bg-secondary/50 focus:border-primary/50 focus:ring-1 focus:ring-primary/50 rounded-full transition-all duration-300"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={switchTheme} className="text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-full">
            {theme === 'dark' ? "☀️" : "🌙"}
        </Button>
        
        {isLoggedIn ? (
          <>
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-full">
              <Upload className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-full">
              <Bell className="h-5 w-5" />
            </Button>
            <div className="dropdown dropdown-end ml-2">
               <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar ring-2 ring-primary/20 hover:ring-primary transition-all duration-300">
                <div className="w-9 h-9 rounded-full">
                  <img src={authUser?.data?.avatar || "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"} alt="avatar" />
                </div>
              </div>
              <ul tabIndex={0} className="mt-3 z-[1] p-2 shadow-lg shadow-black/50 menu menu-sm dropdown-content bg-card/90 backdrop-blur-md border border-white/5 rounded-xl w-52 text-foreground">
                <li>
                  <Link to="/channel-content" className="justify-between hover:bg-primary/10 hover:text-primary rounded-lg">
                    Your Channel
                  </Link>
                </li>
                <li><Link to="/settings" className="hover:bg-primary/10 hover:text-primary rounded-lg">Settings</Link></li>
                <li><button onClick={logout} className="hover:bg-destructive/10 hover:text-destructive rounded-lg">Logout</button></li>
              </ul>
            </div>
          </>
        ) : (
          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button variant="ghost" className="hover:bg-primary/10 hover:text-primary">Login</Button>
            </Link>
            <Link to="/signup">
              <Button className="bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20 rounded-full px-6">Sign Up</Button>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default NavBar;
