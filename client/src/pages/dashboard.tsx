import { Button } from "@/components/ui/button";
import { Sidebar } from "@/components/layout/Sidebar";
import { UploadZone } from "@/components/dashboard/UploadZone";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background text-foreground flex">
      <Sidebar />
      <main className="flex-1 ml-64 p-8">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Overview</h1>
            <p className="text-muted-foreground mt-1">Welcome back, here's what's happening with your documents.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium">John Doe</p>
              <p className="text-xs text-muted-foreground">Pro Plan</p>
            </div>
            <div className="size-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
              JD
            </div>
          </div>
        </header>

        <section className="mb-12">
          <UploadZone />
        </section>

        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">Recent Documents</h2>
            <Button variant="link">View All</Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="group bg-card border border-border rounded-xl p-4 hover:border-primary/50 transition-all cursor-pointer">
                <div className="aspect-[3/4] bg-muted/30 rounded-lg mb-4 flex items-center justify-center group-hover:bg-muted/50 transition-colors relative overflow-hidden">
                   <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                   <div className="w-1/2 h-2/3 bg-background shadow-lg rounded-sm" />
                </div>
                <h3 className="font-medium truncate">Contract_Agreement_v{i}.pdf</h3>
                <p className="text-sm text-muted-foreground mt-1">Edited 2 hours ago</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
