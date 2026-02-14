import { Upload, File, X, CheckCircle } from "lucide-react";
import { useState, useCallback, useId } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { mockApi, type PDFFile } from "@/lib/mock-api";

interface UploadZoneProps {
  onFileReady?: (file: PDFFile) => void;
  multiple?: boolean;
  label?: string;
}

export function UploadZone({ onFileReady, multiple = false, label }: UploadZoneProps) {
  const inputId = useId();
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<PDFFile[]>([]);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const processFile = useCallback(async (file: globalThis.File) => {
    setUploading(true);
    setProgress(0);
    try {
      const result = await mockApi.uploadFile(file, (p) => setProgress(p));
      setUploadedFiles((prev) => [...prev, result]);
      onFileReady?.(result);
    } finally {
      setUploading(false);
      setProgress(0);
    }
  }, [onFileReady]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files).filter(f => f.type === "application/pdf");
    if (files.length > 0) {
      for (const file of multiple ? files : [files[0]]) {
        await processFile(file);
      }
    }
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    for (const file of multiple ? Array.from(files) : [files[0]]) {
      await processFile(file);
    }
    e.target.value = "";
  };

  const removeFile = (id: string) => {
    setUploadedFiles((prev) => prev.filter((f) => f.id !== id));
  };

  return (
    <div className="w-full space-y-4">
      <div
        className={cn(
          "relative border-2 border-dashed rounded-2xl p-10 text-center transition-all duration-300 cursor-pointer",
          isDragging 
            ? "border-primary bg-primary/5 scale-[1.01]" 
            : "border-border hover:border-primary/50 hover:bg-muted/50",
          uploading && "pointer-events-none opacity-70"
        )}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => !uploading && document.getElementById(inputId)?.click()}
        data-testid="upload-zone"
      >
        <input
          type="file"
          id={inputId}
          className="hidden"
          accept=".pdf"
          multiple={multiple}
          onChange={handleFileSelect}
          data-testid="input-file-upload"
        />
        
        <div className="flex flex-col items-center gap-3">
          <div className="size-14 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <Upload className="size-7" />
          </div>
          <h3 className="text-lg font-semibold" data-testid="text-upload-label">{label || "Upload your PDF"}</h3>
          <p className="text-muted-foreground text-sm max-w-xs mx-auto">
            Drag and drop {multiple ? "your files" : "your file"} here, or click to browse
          </p>
        </div>

        {uploading && (
          <div className="mt-6 max-w-xs mx-auto">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-muted-foreground">Uploading...</span>
              <span className="font-medium" data-testid="text-upload-progress">{progress}%</span>
            </div>
            <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary rounded-full transition-all duration-200"
                style={{ width: `${progress}%` }}
                data-testid="progress-upload"
              />
            </div>
          </div>
        )}
      </div>

      {uploadedFiles.length > 0 && (
        <div className="space-y-2">
          {uploadedFiles.map((f) => (
            <div key={f.id} className="flex items-center gap-3 bg-card border border-border rounded-xl p-3 animate-in fade-in slide-in-from-bottom-2" data-testid={`card-file-${f.id}`}>
              <div className="size-10 rounded-lg bg-red-500/10 flex items-center justify-center text-red-500 shrink-0">
                <File className="size-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate" data-testid={`text-filename-${f.id}`}>{f.name}</p>
                <p className="text-xs text-muted-foreground" data-testid={`text-filesize-${f.id}`}>{(f.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
              <CheckCircle className="size-5 text-green-500 shrink-0" />
              <Button variant="ghost" size="icon" className="shrink-0 size-8" onClick={() => removeFile(f.id)} data-testid={`button-remove-${f.id}`}>
                <X className="size-4" />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
