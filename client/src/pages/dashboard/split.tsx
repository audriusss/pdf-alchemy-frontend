import { useState } from "react";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { UploadZone } from "@/components/dashboard/UploadZone";
import { ActionResult } from "@/components/dashboard/ActionResult";
import { Button } from "@/components/ui/button";
import { mockApi, type PDFFile, type ProcessingResult } from "@/lib/mock-api";

export default function SplitPage() {
  const [file, setFile] = useState<PDFFile | null>(null);
  const [pageRange, setPageRange] = useState("1-3");
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState<ProcessingResult | null>(null);

  const handleFileReady = (f: PDFFile) => {
    setFile(f);
    setResult(null);
  };

  const handleSplit = async () => {
    if (!file) return;
    setProcessing(true);
    setResult(null);
    try {
      const pages = pageRange.split(",").map((p) => parseInt(p.trim())).filter(Boolean);
      const res = await mockApi.splitPDF(file.id, pages);
      setResult(res);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <DashboardLayout title="Split PDF" description="Extract specific pages from your document.">
      <div className="max-w-2xl mx-auto">
        <UploadZone onFileReady={handleFileReady} label="Upload PDF to split" />

        {file && !result && (
          <div className="mt-6 space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block" htmlFor="page-range">Page range</label>
              <input
                type="text"
                value={pageRange}
                onChange={(e) => setPageRange(e.target.value)}
                placeholder="e.g. 1-3, 5, 7-10"
                className="w-full bg-card border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                data-testid="input-page-range"
              />
              <p className="text-xs text-muted-foreground mt-1">Specify pages like 1-3, 5, 7-10</p>
            </div>
            <div className="text-center">
              <Button
                size="lg"
                className="rounded-full px-10"
                onClick={handleSplit}
                disabled={processing}
                data-testid="button-split"
              >
                Split Document
              </Button>
            </div>
          </div>
        )}

        <ActionResult result={result} processing={processing} />
      </div>
    </DashboardLayout>
  );
}
