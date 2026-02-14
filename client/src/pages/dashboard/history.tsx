import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Download, FileText, Scissors, PenTool, Sparkles, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { mockApi, type HistoryItem } from "@/lib/mock-api";
import { formatDistanceToNow } from "date-fns";

const actionIcons: Record<string, { icon: typeof FileText; color: string; bg: string }> = {
  merge: { icon: FileText, color: "text-green-500", bg: "bg-green-500/10" },
  split: { icon: Scissors, color: "text-orange-500", bg: "bg-orange-500/10" },
  sign: { icon: PenTool, color: "text-blue-500", bg: "bg-blue-500/10" },
  replace: { icon: Sparkles, color: "text-purple-500", bg: "bg-purple-500/10" },
};

export default function HistoryPage() {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    mockApi.getHistory().then((data) => {
      setHistory(data);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <DashboardLayout title="History" description="Your recent document activity.">
        <div className="flex items-center justify-center py-20">
          <Loader2 className="size-8 text-primary animate-spin" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="History" description="Your recent document activity.">
      <div className="max-w-3xl">
        <div className="space-y-3">
          {history.map((item) => {
            const meta = actionIcons[item.action];
            const Icon = meta.icon;
            return (
              <div key={item.id} className="flex items-center gap-4 bg-card border border-border rounded-xl p-4 hover:border-primary/30 transition-colors group">
                <div className={`size-10 rounded-lg ${meta.bg} ${meta.color} flex items-center justify-center shrink-0`}>
                  <Icon className="size-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">{item.fileName}</p>
                  <p className="text-xs text-muted-foreground capitalize">{item.action} · {formatDistanceToNow(item.date, { addSuffix: true })}</p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  {item.status === "completed" ? (
                    <CheckCircle className="size-5 text-green-500" />
                  ) : (
                    <AlertCircle className="size-5 text-destructive" />
                  )}
                  <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity" data-testid={`button-download-${item.id}`}>
                    <Download className="size-4" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}
