import { Sidebar } from "@/components/layout/Sidebar";
import { ReactNode } from "react";

interface DashboardLayoutProps {
  title: string;
  description?: string;
  children: ReactNode;
}

export function DashboardLayout({ title, description, children }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-background text-foreground flex">
      <Sidebar />
      <main className="flex-1 ml-64 p-8">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
            {description && <p className="text-muted-foreground mt-1">{description}</p>}
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium" data-testid="text-username">John Doe</p>
              <p className="text-xs text-muted-foreground">Pro Plan</p>
            </div>
            <div className="size-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
              JD
            </div>
          </div>
        </header>
        {children}
      </main>
    </div>
  );
}
