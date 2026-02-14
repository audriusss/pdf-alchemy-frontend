import { Button } from "@/components/ui/button";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { UploadZone } from "@/components/dashboard/UploadZone";
import { FileText, Scissors, PenTool, Sparkles } from "lucide-react";
import { Link } from "wouter";

const quickActions = [
  { href: "/dashboard/merge", label: "Merge PDFs", icon: FileText, color: "text-green-500", bg: "bg-green-500/10" },
  { href: "/dashboard/split", label: "Split PDF", icon: Scissors, color: "text-orange-500", bg: "bg-orange-500/10" },
  { href: "/dashboard/sign", label: "Sign Document", icon: PenTool, color: "text-blue-500", bg: "bg-blue-500/10" },
  { href: "/dashboard/ai", label: "AI Edit", icon: Sparkles, color: "text-purple-500", bg: "bg-purple-500/10" },
];

export default function Dashboard() {
  return (
    <DashboardLayout title="Overview" description="Welcome back. What would you like to do today?">
      <section className="mb-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {quickActions.map((action) => (
            <Link
              key={action.href}
              href={action.href}
              className="bg-card border border-border rounded-xl p-5 hover:border-primary/50 transition-all group cursor-pointer"
              data-testid={`link-quick-${action.label.toLowerCase().replace(/\s/g, "-")}`}
            >
              <div className={`size-10 rounded-lg ${action.bg} ${action.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                <action.icon className="size-5" />
              </div>
              <p className="font-medium text-sm">{action.label}</p>
            </Link>
          ))}
        </div>

        <UploadZone />
      </section>

      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Recent Documents</h2>
          <Link href="/dashboard/history">
            <Button variant="link" data-testid="link-view-all">View All</Button>
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { name: "Contract_Agreement_v1.pdf", time: "2 hours ago" },
            { name: "Quarterly_Report_Q4.pdf", time: "Yesterday" },
            { name: "NDA_Template_2026.pdf", time: "3 days ago" },
          ].map((doc, i) => (
            <div key={i} className="group bg-card border border-border rounded-xl p-4 hover:border-primary/50 transition-all cursor-pointer">
              <div className="aspect-[3/4] bg-muted/30 rounded-lg mb-4 flex items-center justify-center group-hover:bg-muted/50 transition-colors relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="w-1/2 h-2/3 bg-background shadow-lg rounded-sm" />
              </div>
              <h3 className="font-medium truncate text-sm">{doc.name}</h3>
              <p className="text-xs text-muted-foreground mt-1">Edited {doc.time}</p>
            </div>
          ))}
        </div>
      </section>
    </DashboardLayout>
  );
}
