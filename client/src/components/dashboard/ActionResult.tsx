import { Button } from "@/components/ui/button";
import { Download, CheckCircle, Loader2, AlertCircle } from "lucide-react";
import { type ProcessingResult } from "@/lib/mock-api";

interface ActionResultProps {
  result: ProcessingResult | null;
  processing: boolean;
}

export function ActionResult({ result, processing }: ActionResultProps) {
  if (!processing && !result) return null;

  return (
    <div className="mt-8 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-3">
      {processing && (
        <div className="flex flex-col items-center gap-4 p-8 bg-card border border-border rounded-2xl text-center">
          <Loader2 className="size-10 text-primary animate-spin" />
          <div>
            <h3 className="font-semibold text-lg">Processing your document...</h3>
            <p className="text-muted-foreground text-sm mt-1">This usually takes a few seconds</p>
          </div>
        </div>
      )}

      {!processing && result && (
        <div className="flex flex-col items-center gap-4 p-8 bg-card border border-border rounded-2xl text-center">
          {result.status === "completed" ? (
            <>
              <CheckCircle className="size-10 text-green-500" />
              <div>
                <h3 className="font-semibold text-lg">Done!</h3>
                <p className="text-muted-foreground text-sm mt-1">{result.outputFileName}</p>
              </div>
              <Button className="rounded-full px-8 mt-2" data-testid="button-download">
                <Download className="size-4 mr-2" />
                Download Result
              </Button>
            </>
          ) : (
            <>
              <AlertCircle className="size-10 text-destructive" />
              <div>
                <h3 className="font-semibold text-lg">Something went wrong</h3>
                <p className="text-muted-foreground text-sm mt-1">Please try again</p>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
