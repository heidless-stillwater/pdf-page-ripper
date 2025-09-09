"use client";

import { useState, useRef, type FormEvent } from 'react';
import { useFormStatus } from 'react-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { uploadPdf, splitPdf } from '@/app/actions';
import { UploadCloud, FileCheck, Loader2, Scissors } from 'lucide-react';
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
}

function SubmitButton({ uploading }: { uploading: boolean }) {
  const { pending } = useFormStatus();
  const isDisabled = pending || uploading;

  return (
    <Button type="submit" disabled={isDisabled} className="w-full">
      {isDisabled ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <UploadCloud className="mr-2 h-4 w-4" />
      )}
      {isDisabled ? 'Uploading...' : 'Upload PDF'}
    </Button>
  );
}

export function PdfUploaderAndSplitter({ uploadedPdf, onUploadSuccess, onSplitSuccess, onActionError }: Props) {
  const [uploading, setUploading] = useState(false);
  const [splitting, setSplitting] = useState(false);
  const [pageRange, setPageRange] = useState('1-1');
  const formRef = useRef<HTMLFormElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpload = async (formData: FormData) => {
    setUploading(true);
    onActionError('');
    const result = await uploadPdf(formData);
    if (result.success && result.file) {
      onUploadSuccess(result.file);
    } else {
      onActionError(result.error || 'An unknown error occurred during upload.');
    }
    setUploading(false);
  };
  
  const handleSplit = async (e: FormEvent) => {
    e.preventDefault();
    if (!uploadedPdf) {
      onActionError("No file has been uploaded to split.");
      return;
    }
    setSplitting(true);
    onActionError('');
    const result = await splitPdf(uploadedPdf.wrkDir, pageRange);
    if (result.success && result.pages) {
      onSplitSuccess(result.pages);
    } else {
      onActionError(result.error || 'An unknown error occurred during splitting.');
    }
    setSplitting(false);
  };

  const handleFileChange = () => {
    if (formRef.current) {
        const formData = new FormData(formRef.current);
        if (formData.get('pdf') && (formData.get('pdf') as File).size > 0) {
            handleUpload(formData);
        }
    }
  };

  return (
    <Card className="w-full animate-in fade-in-50 slide-in-from-left-8 duration-500">
      <CardHeader>
        <CardTitle>1. Upload PDF</CardTitle>
        <CardDescription>Select a single PDF file to begin the splitting process.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <form ref={formRef} action={handleUpload}>
          <div className="space-y-2">
            <Label htmlFor="pdf-upload" className="sr-only">Upload PDF</Label>
            <Input id="pdf-upload" name="pdf" type="file" accept="application/pdf" ref={fileInputRef} onChange={handleFileChange} disabled={uploading} className="file:text-primary file:font-semibold" />
          </div>
          <SubmitButton uploading={uploading} />
        </form>

        {uploadedPdf && (
            <div className="p-3 bg-secondary/50 rounded-lg flex items-center gap-3 text-sm animate-in fade-in-25">
                <FileCheck className="h-5 w-5 text-green-600 dark:text-green-500"/>
                <div className="flex-1">
                    <p className="font-semibold text-secondary-foreground truncate">{uploadedPdf.name}</p>
                    <p className="text-muted-foreground">{`${(uploadedPdf.size / 1024 / 1024).toFixed(2)} MB`}</p>
                </div>
            </div>
        )}

        <Separator />
        
        <form onSubmit={handleSplit}>
          <fieldset disabled={!uploadedPdf || splitting} className="space-y-4">
            <div>
              <CardTitle className="text-lg">2. Split Pages</CardTitle>
              <CardDescription>Specify the page range to extract (e.g., 1-3).</CardDescription>
            </div>
            <div className="space-y-2">
              <Label htmlFor="page-range">Page Range</Label>
              <Input 
                id="page-range" 
                placeholder="e.g., 1-5" 
                value={pageRange}
                onChange={(e) => setPageRange(e.target.value)}
              />
            </div>
            <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
              {splitting ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Scissors className="mr-2 h-4 w-4" />
              )}
              {splitting ? 'Splitting...' : 'Split PDF'}
            </Button>
          </fieldset>
        </form>
      </CardContent>
    </Card>
  );
}
