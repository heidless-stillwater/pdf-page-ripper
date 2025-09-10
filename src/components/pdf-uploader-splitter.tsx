"use client";

import { useState, useRef, type FormEvent, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { uploadPdf, splitPdf } from '@/app/actions';
import { UploadCloud, FileCheck, Loader2, Scissors, RotateCcw } from 'lucide-react';
import type { FileInfo } from '@/types';

interface UploadedPdf {
  name: string;
  size: number;
  wrkDir: string;
}

interface Props {
  uploadedPdf: UploadedPdf | null;
  onUploadSuccess: (file: UploadedPdf) => void;
  onSplitSuccess: (pages: FileInfo[]) => void;
  onActionError: (error: string) => void;
  onNewUpload: () => void;
}

export function PdfUploaderAndSplitter({ uploadedPdf, onUploadSuccess, onSplitSuccess, onActionError, onNewUpload }: Props) {
  const [isUploading, setIsUploading] = useState(false);
  const [isSplitting, setIsSplitting] = useState(false);
  const [pageRange, setPageRange] = useState('1-1');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    onActionError('');

    const formData = new FormData();
    formData.append('pdf', file);
    
    const result = await uploadPdf(formData);
    
    if (result.success && result.file) {
      onUploadSuccess(result.file);
    } else {
      onActionError(result.error || 'An unknown error occurred during upload.');
      // Reset file input if upload fails
      if(fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
    setIsUploading(false);
  };
  
  const handleSplit = async (e: FormEvent) => {
    e.preventDefault();
    if (!uploadedPdf) {
      onActionError("No file has been uploaded to split.");
      return;
    }
    setIsSplitting(true);
    onActionError('');
    const result = await splitPdf(uploadedPdf.wrkDir, pageRange);
    if (result.success && result.pages) {
      onSplitSuccess(result.pages);
    } else {
      onActionError(result.error || 'An unknown error occurred during splitting.');
    }
    setIsSplitting(false);
  };

  const handleReset = () => {
    onNewUpload();
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  return (
    <Card className="w-full animate-in fade-in-50 slide-in-from-left-8 duration-500">
      <CardHeader>
        <CardTitle>1. Upload PDF</CardTitle>
        <CardDescription>Select a PDF to start splitting.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {!uploadedPdf ? (
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="pdf-upload" className="sr-only">Upload PDF</Label>
                    <Input id="pdf-upload" name="pdf" type="file" accept="application/pdf" ref={fileInputRef} onChange={handleFileChange} disabled={isUploading} className="file:text-primary file:font-semibold" />
                </div>
                {isUploading && (
                    <div className="flex items-center text-sm text-muted-foreground">
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        <span>Uploading...</span>
                    </div>
                )}
            </div>
        ) : (
            <div className="space-y-4">
                <div className="p-3 bg-secondary/50 rounded-lg flex items-center gap-3 text-sm animate-in fade-in-25">
                    <FileCheck className="h-5 w-5 text-green-600 dark:text-green-500"/>
                    <div className="flex-1">
                        <p className="font-semibold text-secondary-foreground truncate">{uploadedPdf.name}</p>
                        <p className="text-muted-foreground">{`${(uploadedPdf.size / 1024 / 1024).toFixed(2)} MB`}</p>
                    </div>
                </div>
                <Button variant="outline" size="sm" onClick={handleReset} className="w-full">
                    <RotateCcw className="mr-2 h-4 w-4"/>
                    Upload Another PDF
                </Button>
            </div>
        )}

        <Separator />
        
        <form onSubmit={handleSplit}>
          <fieldset disabled={!isClient || !uploadedPdf || isSplitting} className="space-y-4">
            <div>
              <CardTitle className="text-lg">2. Split Pages</CardTitle>
              <CardDescription>Specify the page range to extract.</CardDescription>
            </div>
            <div className="space-y-2">
              <Label htmlFor="page-range">Page Range</Label>
              <Input 
                id="page-range" 
                placeholder="e.g., 1-5" 
                value={pageRange}
                onChange={(e) => setPageRange(e.target.value)}
                pattern="\d+-\d+"
                title="Please enter a valid page range, e.g., 1-5"
              />
            </div>
            <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
              {isSplitting ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Scissors className="mr-2 h-4 w-4" />
              )}
              {isSplitting ? 'Splitting...' : 'Split PDF'}
            </Button>
          </fieldset>
        </form>
      </CardContent>
    </Card>
  );
}
