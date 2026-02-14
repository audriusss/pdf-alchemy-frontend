import { useState, useRef, useCallback, useEffect } from "react";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { UploadZone } from "@/components/dashboard/UploadZone";
import { ActionResult } from "@/components/dashboard/ActionResult";
import { Button } from "@/components/ui/button";
import { Eraser } from "lucide-react";
import { mockApi, type PDFFile, type ProcessingResult } from "@/lib/mock-api";

export default function SignPage() {
  const [file, setFile] = useState<PDFFile | null>(null);
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState<ProcessingResult | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasSignature, setHasSignature] = useState(false);

  const setupCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.strokeStyle = "hsl(230, 85%, 65%)";
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
  }, []);

  useEffect(() => {
    setupCanvas();
  }, [setupCanvas, file]);

  const getPos = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    if ("touches" in e) {
      return { x: e.touches[0].clientX - rect.left, y: e.touches[0].clientY - rect.top };
    }
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const { x, y } = getPos(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    setIsDrawing(true);
    setHasSignature(true);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const { x, y } = getPos(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasSignature(false);
    setupCanvas();
  };

  const handleSign = async () => {
    if (!file || !hasSignature) return;
    setProcessing(true);
    setResult(null);
    try {
      const res = await mockApi.signPDF(file.id, "signature-data");
      setResult(res);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <DashboardLayout title="Sign Documents" description="Draw your signature and apply it to any PDF.">
      <div className="max-w-2xl mx-auto">
        <UploadZone onFileReady={(f) => { setFile(f); setResult(null); }} label="Upload PDF to sign" />

        {file && !result && (
          <div className="mt-8 space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium">Draw your signature</label>
                <Button variant="ghost" size="sm" onClick={clearCanvas} data-testid="button-clear-signature">
                  <Eraser className="size-4 mr-1" /> Clear
                </Button>
              </div>
              <div className="bg-card border border-border rounded-xl overflow-hidden">
                <canvas
                  ref={canvasRef}
                  width={600}
                  height={200}
                  className="w-full cursor-crosshair touch-none"
                  onMouseDown={startDrawing}
                  onMouseMove={draw}
                  onMouseUp={stopDrawing}
                  onMouseLeave={stopDrawing}
                  onTouchStart={startDrawing}
                  onTouchMove={draw}
                  onTouchEnd={stopDrawing}
                  data-testid="canvas-signature"
                />
              </div>
            </div>
            <div className="text-center">
              <Button
                size="lg"
                className="rounded-full px-10"
                onClick={handleSign}
                disabled={processing || !hasSignature}
                data-testid="button-sign"
              >
                Apply Signature
              </Button>
            </div>
          </div>
        )}

        <ActionResult result={result} processing={processing} />
      </div>
    </DashboardLayout>
  );
}
