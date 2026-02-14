export interface PDFFile {
  id: string;
  name: string;
  size: number;
  uploadedAt: Date;
  status: "uploading" | "processing" | "ready" | "error";
  progress: number;
}

export interface ProcessingResult {
  id: string;
  action: "merge" | "split" | "sign" | "replace";
  inputFiles: string[];
  outputFileName: string;
  status: "processing" | "completed" | "error";
  createdAt: Date;
}

export interface HistoryItem {
  id: string;
  action: "merge" | "split" | "sign" | "replace";
  fileName: string;
  date: Date;
  status: "completed" | "error";
}

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function generateId() {
  return Math.random().toString(36).substring(2, 9);
}

export const mockApi = {
  async uploadFile(file: File, onProgress: (progress: number) => void): Promise<PDFFile> {
    const id = generateId();
    let progress = 0;
    
    while (progress < 100) {
      await delay(50 + Math.random() * 100);
      progress = Math.min(100, progress + Math.random() * 15 + 5);
      onProgress(Math.round(progress));
    }

    return {
      id,
      name: file.name,
      size: file.size,
      uploadedAt: new Date(),
      status: "ready",
      progress: 100,
    };
  },

  async mergePDFs(fileIds: string[]): Promise<ProcessingResult> {
    await delay(1500 + Math.random() * 1000);
    return {
      id: generateId(),
      action: "merge",
      inputFiles: fileIds,
      outputFileName: `merged_${Date.now()}.pdf`,
      status: "completed",
      createdAt: new Date(),
    };
  },

  async splitPDF(fileId: string, pages: number[]): Promise<ProcessingResult> {
    await delay(1200 + Math.random() * 800);
    return {
      id: generateId(),
      action: "split",
      inputFiles: [fileId],
      outputFileName: `split_${Date.now()}.pdf`,
      status: "completed",
      createdAt: new Date(),
    };
  },

  async signPDF(fileId: string, signatureData: string): Promise<ProcessingResult> {
    await delay(1000 + Math.random() * 500);
    return {
      id: generateId(),
      action: "sign",
      inputFiles: [fileId],
      outputFileName: `signed_${Date.now()}.pdf`,
      status: "completed",
      createdAt: new Date(),
    };
  },

  async replaceText(fileId: string, searchText: string, replaceText: string): Promise<ProcessingResult> {
    await delay(2000 + Math.random() * 1000);
    return {
      id: generateId(),
      action: "replace",
      inputFiles: [fileId],
      outputFileName: `edited_${Date.now()}.pdf`,
      status: "completed",
      createdAt: new Date(),
    };
  },

  async getHistory(): Promise<HistoryItem[]> {
    await delay(300);
    return [
      { id: "h1", action: "merge", fileName: "Q4_Report_Combined.pdf", date: new Date(Date.now() - 3600000), status: "completed" },
      { id: "h2", action: "sign", fileName: "Contract_NDA_2026.pdf", date: new Date(Date.now() - 7200000), status: "completed" },
      { id: "h3", action: "split", fileName: "Handbook_Pages_1-5.pdf", date: new Date(Date.now() - 86400000), status: "completed" },
      { id: "h4", action: "replace", fileName: "Invoice_Updated.pdf", date: new Date(Date.now() - 172800000), status: "completed" },
      { id: "h5", action: "merge", fileName: "Presentation_Final.pdf", date: new Date(Date.now() - 259200000), status: "completed" },
      { id: "h6", action: "sign", fileName: "Employment_Agreement.pdf", date: new Date(Date.now() - 345600000), status: "error" },
    ];
  },

  async downloadFile(fileId: string): Promise<void> {
    await delay(500);
  },
};
