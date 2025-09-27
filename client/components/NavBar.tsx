import { Link, NavLink, useLocation } from "react-router-dom";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Bell, Bookmark, LogOut, Settings, Sparkles, User } from "lucide-react";
import { useMemo } from "react";

export type NavVariant = "landing" | "app";

export default function NavBar({ variant }: { variant: NavVariant }) {
  const location = useLocation();

  const navItems = useMemo(
    () => [
      { to: "/", label: "Home" },
      { to: "/research", label: "Research" },
      { to: "/saved", label: "Saved Studies" },
      { to: "/notifications", label: "Notifications" },
      { to: "/settings", label: "Settings" },
    ],
    [],
  );

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur supports-[backdrop-filter]:bg-background/70 border-b border-border/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link to={variant === "landing" ? "/landingpage" : "/"} className="group inline-flex items-center gap-2">
            <div className="h-7 w-7 rounded-md bg-gradient-to-br from-brand via-brand2 to-brand3 shadow-brandGlow" />
            <span className="font-extrabold tracking-tight text-lg bg-clip-text text-transparent bg-gradient-to-r from-brand to-brand3">Knowlytic</span>
          </Link>
        </div>

        {variant === "landing" ? (
          <nav className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-sm text-foreground/80 hover:text-foreground transition-colors">About</a>
          </nav>
        ) : (
          <nav className="hidden md:flex items-center gap-4">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `text-sm px-3 py-2 rounded-md transition-colors ${
                    isActive || location.pathname === item.to
                      ? "text-foreground bg-foreground/5"
                      : "text-foreground/75 hover:text-foreground hover:bg-foreground/5"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-3">
          <ThemeToggle />
          {variant === "landing" ? (
            <div className="flex items-center gap-2">
              <Link to="/">
                <Button variant="ghost" className="hover:shadow-brandGlow">Login</Button>
              </Link>
              <Link to="/">
                <Button className="bg-gradient-to-r from-brand to-brand3 text-white hover:opacity-90 hover:shadow-brandGlow">
                  <Sparkles className="mr-2 h-4 w-4" /> Sign Up
                </Button>
              </Link>
            </div>
          ) : (
            <>
              <Link to="/notifications" className="hidden sm:inline-flex">
                <Button size="icon" variant="ghost" className="hover:shadow-brandGlow" aria-label="Notifications">
                  <Bell className="h-5 w-5" />
                </Button>
              </Link>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="inline-flex items-center gap-2 rounded-full border border-border/60 px-2 py-1 hover:border-brand/70 hover:shadow-brandGlow transition-colors">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src="" alt="Profile" />
                      <AvatarFallback>AS</AvatarFallback>
                    </Avatar>
                    <span className="hidden sm:flex flex-col text-left leading-none">
                      <span className="text-sm font-semibold">Ayush Shukla</span>
                      <span className="text-xs text-foreground/60">ayush@example.com</span>
                    </span>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuGroup>
                    <DropdownMenuItem asChild>
                      <Link to="/profile" className="w-full inline-flex items-center">
                        <User className="mr-2 h-4 w-4" /> View Profile
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link to="/settings" className="w-full inline-flex items-center">
                        <Settings className="mr-2 h-4 w-4" /> Edit Profile
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link to="/saved" className="w-full inline-flex items-center">
                        <Bookmark className="mr-2 h-4 w-4" /> Bookmarks
                      </Link>
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-destructive">
                    <LogOut className="mr-2 h-4 w-4" /> Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
