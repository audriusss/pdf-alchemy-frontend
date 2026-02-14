import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { FileText, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
        isScrolled ? "bg-background/80 backdrop-blur-md border-border/50 py-3" : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
          <div className="size-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
            <FileText className="size-5" />
          </div>
          <span className="hidden sm:inline">Fast Online Document Manager</span>
          <span className="sm:hidden">FODM</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="link-features">Features</a>
          <a href="#how-it-works" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="link-how-it-works">How it Works</a>
          <a href="#pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="link-pricing">Pricing</a>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
          <Link href="/login" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="link-login">
            Log in
          </Link>
          <Button className="rounded-full px-6" asChild>
            <Link href="/dashboard" data-testid="link-get-started">Get Started</Link>
          </Button>
        </div>

        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <button 
            className="text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-background border-b border-border p-4 flex flex-col gap-4 animate-in slide-in-from-top-5">
          <a href="#features" className="text-sm font-medium p-2" onClick={() => setMobileMenuOpen(false)}>Features</a>
          <a href="#how-it-works" className="text-sm font-medium p-2" onClick={() => setMobileMenuOpen(false)}>How it Works</a>
          <a href="#pricing" className="text-sm font-medium p-2" onClick={() => setMobileMenuOpen(false)}>Pricing</a>
          <div className="h-px bg-border my-2" />
          <Link href="/login" className="text-sm font-medium p-2" onClick={() => setMobileMenuOpen(false)}>
            Log in
          </Link>
          <Button className="w-full rounded-full" asChild>
            <Link href="/dashboard" onClick={() => setMobileMenuOpen(false)}>Get Started</Link>
          </Button>
        </div>
      )}
    </nav>
  );
}
