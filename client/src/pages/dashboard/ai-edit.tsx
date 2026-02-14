import { useState } from "react";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { UploadZone } from "@/components/dashboard/UploadZone";
import { ActionResult } from "@/components/dashboard/ActionResult";
import { Button } from "@/components/ui/button";
import { mockApi, type PDFFile, type ProcessingResult } from "@/lib/mock-api";

export default function AIEditPage() {
  const [file, setFile] = useState<PDFFile | null>(null);
  const [searchText, setSearchText] = useState("");
  const [replaceTextVal, setReplaceTextVal] = useState("");
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState<ProcessingResult | null>(null);

  const handleReplace = async () => {
    if (!file || !searchText) return;
    setProcessing(true);
    setResult(null);
    try {
      const res = await mockApi.replaceText(file.id, searchText, replaceTextVal);
      setResult(res);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <DashboardLayout title="AI Text Edit" description="Find and replace text in your PDF using AI.">
      <div className="max-w-2xl mx-auto">
        <UploadZone onFileReady={(f) => { setFile(f); setResult(null); }} label="Upload PDF for AI editing" />

        {file && !result && (
          <div className="mt-8 space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block" htmlFor="search-text">Find text</label>
              <input
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Text to find..."
                className="w-full bg-card border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                data-testid="input-search-text"
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block" htmlFor="replace-text">Replace with</label>
              <input
                type="text"
                value={replaceTextVal}
                onChange={(e) => setReplaceTextVal(e.target.value)}
                placeholder="Replacement text..."
                className="w-full bg-card border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                data-testid="input-replace-text"
              />
            </div>
            <div className="text-center pt-2">
              <Button
                size="lg"
                className="rounded-full px-10"
                onClick={handleReplace}
                disabled={processing || !searchText}
                data-testid="button-replace"
              >
                Replace Text
              </Button>
            </div>
          </div>
        )}

        <ActionResult result={result} processing={processing} />
      </div>
    </DashboardLayout>
  );
}
