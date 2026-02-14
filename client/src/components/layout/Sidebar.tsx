import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { FileText, Layout, Scissors, PenTool, History, Upload, Settings, LogOut, Sparkles } from "lucide-react";

export function Sidebar() {
  const [location] = useLocation();

  const links = [
    { href: "/dashboard", label: "Overview", icon: Layout },
    { href: "/dashboard/merge", label: "Merge PDFs", icon: FileText },
    { href: "/dashboard/split", label: "Split PDF", icon: Scissors },
    { href: "/dashboard/sign", label: "Sign Documents", icon: PenTool },
    { href: "/dashboard/ai", label: "AI Edit", icon: Sparkles },
    { href: "/dashboard/history", label: "History", icon: History },
  ];

  return (
    <div className="h-screen w-64 bg-sidebar border-r border-sidebar-border flex flex-col fixed left-0 top-0">
      <div className="p-6">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <div className="size-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
              <FileText className="size-5" />
            </div>
            <span>Fast Online Document Manager</span>
        </Link>
      </div>

      <div className="flex-1 px-4 py-2 space-y-1">
        {links.map((link) => {
          const isActive = location === link.href;
          const Icon = link.icon;
          
          return (
            <Link 
              key={link.href} 
              href={link.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                isActive 
                  ? "bg-primary/10 text-primary" 
                  : "text-muted-foreground hover:bg-sidebar-accent hover:text-foreground"
              )}
            >
                <Icon className="size-4" />
                {link.label}
            </Link>
          );
        })}
      </div>

      <div className="p-4 border-t border-sidebar-border space-y-1">
        <Link href="/settings" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-sidebar-accent hover:text-foreground transition-all">
            <Settings className="size-4" />
            Settings
        </Link>
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-all cursor-pointer">
          <LogOut className="size-4" />
          Logout
        </button>
      </div>
    </div>
  );
}
