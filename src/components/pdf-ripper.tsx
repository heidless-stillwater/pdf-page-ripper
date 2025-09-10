"use client";

import { useState, useEffect } from 'react';
import type { FileInfo } from '@/types';
import { PdfUploaderAndSplitter } from '@/components/pdf-uploader-splitter';
import { ResultsDisplay } from '@/components/results-display';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal } from 'lucide-react';

interface UploadedPdf {
  name: string;
  size: number;
  wrkDir: string;
}

export function PdfRipper() {
  const [uploadedPdf, setUploadedPdf] = useState<UploadedPdf | null>(null);
  const [splitPages, setSplitPages] = useState<FileInfo[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);


  const handleUploadSuccess = (pdf: UploadedPdf) => {
    setUploadedPdf(pdf);
    setError(null);
    setSplitPages([]); // Clear previous results on new upload
  };

  const handleSplitSuccess = (pages: FileInfo[]) => {
    setSplitPages(pages);
    setError(null);
  };

  const handleActionError = (errorMessage: string) => {
    setError(errorMessage);
  };
  
  const handleNewUpload = () => {
    setUploadedPdf(null);
    setSplitPages([]);
    setError(null);
  }

  return (
    <div className="container mx-auto p-4 md:p-6 lg:p-8">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
        <div className="lg:col-span-2 flex flex-col gap-8">
         {isClient && (
            <PdfUploaderAndSplitter
              onUploadSuccess={handleUploadSuccess}
              onSplitSuccess={handleSplitSuccess}
              onActionError={handleActionError}
              onNewUpload={handleNewUpload}
              uploadedPdf={uploadedPdf}
            />
          )}
        </div>
        <div className="lg:col-span-3">
          {error && (
             <Alert variant="destructive" className="mb-4 animate-in fade-in-50">
                <Terminal className="h-4 w-4" />
                <AlertTitle>An Error Occurred</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          <ResultsDisplay 
            splitPages={splitPages} 
            wrkDir={uploadedPdf?.wrkDir} 
            onActionError={handleActionError}
          />
        </div>
      </div>
    </div>
  );
}
