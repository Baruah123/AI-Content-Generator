
import React, { useState, useEffect } from 'react';
import { Sparkles, Menu, X, Sun, Moon, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { useIsMobile } from '@/hooks/use-mobile';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const Header: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const isMobile = useIsMobile();
  
  // Check for system preference on initial load
  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);
  
  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    if (isDarkMode) {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  };
  
  const navItems = [
    { name: "Features", path: "/features" },
    { name: "Pricing", path: "/pricing" },
    { name: "Testimonials", path: "/testimonials" },
    { name: "API", path: "/api" }
  ];
  
  return (
    <header className="w-full py-4 backdrop-blur-md bg-background/60 dark:bg-background/40 border-b border-border/20 sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2 sm:space-x-3 animate-fade-in">
          <Link to="/" className="flex items-center space-x-2 sm:space-x-3">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-primary/20 blur-md"></div>
              <div className="relative bg-gradient-to-br from-primary to-accent p-1.5 sm:p-2 rounded-full overflow-hidden shadow-glow">
                <Sparkles className="h-5 w-5 sm:h-6 sm:w-6 text-white animate-pulse-slow" />
              </div>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent bg-300% animate-gradient-shift truncate">
              AI Content Generator
            </h1>
          </Link>
        </div>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-4 lg:space-x-8">
          <nav className="hidden md:flex items-center space-x-4 lg:space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={cn(
                  "group inline-flex h-9 w-max items-center justify-center rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  "text-foreground/70 hover:text-primary hover:bg-primary/10",
                  "focus:bg-primary/10 focus:text-primary focus:outline-none",
                  "relative"
                )}
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </nav>
          
          <Button 
            onClick={toggleDarkMode} 
            variant="ghost" 
            size="icon" 
            className="ml-2 rounded-full hover:bg-primary/10"
            aria-label="Toggle dark mode"
          >
            {isDarkMode ? (
              <Sun className="h-5 w-5 text-yellow-400" />
            ) : (
              <Moon className="h-5 w-5 text-primary" />
            )}
          </Button>
          
          <div className="hidden md:flex items-center space-x-4">
            <Link to="/login">
              <Button variant="outline" className="rounded-full px-4 font-medium border-primary/20 hover:bg-primary/5">
                Login
              </Button>
            </Link>
            <Link to="/signup">
              <Button className="rounded-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-md shadow-primary/20 px-4 font-medium">
                Sign Up <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
        
        {/* Mobile Controls */}
        <div className="flex md:hidden items-center space-x-3">
          <Button 
            onClick={toggleDarkMode} 
            variant="ghost" 
            size="icon" 
            className="rounded-full hover:bg-primary/10"
            aria-label="Toggle dark mode"
          >
            {isDarkMode ? (
              <Sun className="h-5 w-5 text-yellow-400" />
            ) : (
              <Moon className="h-5 w-5 text-primary" />
            )}
          </Button>
          
          {/* Mobile Menu using Sheet component */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px] pt-12">
              <SheetHeader className="mb-6">
                <SheetTitle className="text-xl font-bold tracking-tight bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                  AI Content Generator
                </SheetTitle>
                <SheetDescription>
                  Create amazing content with AI
                </SheetDescription>
              </SheetHeader>
              <nav className="flex flex-col space-y-6 pb-6 border-b border-border/20">
                {navItems.map((item) => (
                  <SheetClose asChild key={item.name}>
                    <Link 
                      to={item.path}
                      className="text-lg font-medium text-foreground/80 hover:text-primary transition-colors group relative"
                    >
                      {item.name}
                      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                  </SheetClose>
                ))}
              </nav>
              <div className="flex flex-col space-y-4 w-full mt-6 pt-6">
                <SheetClose asChild>
                  <Link to="/login">
                    <Button variant="outline" className="w-full rounded-full py-6 font-medium border-primary/20">
                      Login
                    </Button>
                  </Link>
                </SheetClose>
                <SheetClose asChild>
                  <Link to="/signup">
                    <Button className="w-full rounded-full py-6 bg-gradient-to-r from-primary to-accent font-medium">
                      Sign Up <ChevronRight className="h-5 w-5 ml-2" />
                    </Button>
                  </Link>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
