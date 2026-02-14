import { useState } from "react";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { UploadZone } from "@/components/dashboard/UploadZone";
import { ActionResult } from "@/components/dashboard/ActionResult";
import { Button } from "@/components/ui/button";
import { mockApi, type PDFFile, type ProcessingResult } from "@/lib/mock-api";

export default function MergePage() {
  const [files, setFiles] = useState<PDFFile[]>([]);
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState<ProcessingResult | null>(null);

  const handleFileReady = (file: PDFFile) => {
    setFiles((prev) => [...prev, file]);
    setResult(null);
  };

  const handleMerge = async () => {
    if (files.length < 2) return;
    setProcessing(true);
    setResult(null);
    try {
      const res = await mockApi.mergePDFs(files.map((f) => f.id));
      setResult(res);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <DashboardLayout title="Merge PDFs" description="Combine up to 50 PDF documents into one.">
      <div className="max-w-2xl mx-auto">
        <UploadZone 
          onFileReady={handleFileReady} 
          multiple 
          label="Upload PDFs to merge (select multiple)" 
        />

        {files.length >= 2 && !result && (
          <div className="mt-6 text-center">
            <Button
              size="lg"
              className="rounded-full px-10"
              onClick={handleMerge}
              disabled={processing}
              data-testid="button-merge"
            >
              Merge {files.length} Files
            </Button>
          </div>
        )}

        {files.length === 1 && (
          <p className="text-center text-muted-foreground text-sm mt-4">Upload at least one more file to merge.</p>
        )}

        <ActionResult result={result} processing={processing} />
      </div>
    </DashboardLayout>
  );
}
