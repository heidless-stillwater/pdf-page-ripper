"use client";

import { useState, useEffect } from 'react';
import type { FileInfo } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileManager } from '@/components/file-manager/file-manager';
import { ViewSwitcher } from '@/components/file-manager/view-switcher';
import { downloadFiles } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Download, Package, PackageCheck } from 'lucide-react';

interface Props {
  splitPages: FileInfo[];
  wrkDir: string | undefined;
  onActionError: (error: string) => void;
}

export function ResultsDisplay({ splitPages, wrkDir, onActionError }: Props) {
  const [viewMode, setViewMode] = useState<'grid-lg' | 'grid-sm' | 'list'>('grid-lg');
  const [selectedPages, setSelectedPages] = useState<Set<string>>(new Set());
  const [isDownloading, setIsDownloading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setSelectedPages(new Set());
  }, [splitPages]);

  if (splitPages.length === 0) {
    return (
        <Card className="w-full border-dashed animate-in fade-in-50 duration-500">
            <CardHeader>
                <CardTitle className="text-muted-foreground">Results</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                <Package className="h-16 w-16 text-muted-foreground/50 mb-4" />
                <p className="text-lg font-medium text-muted-foreground">Your split pages will appear here.</p>
                <p className="text-sm text-muted-foreground/80">Upload a PDF and specify a page range to get started.</p>
            </CardContent>
        </Card>
    );
  }
  
  const handleDownload = async (pagesToDownload: string[]) => {
    if (!wrkDir || pagesToDownload.length === 0) {
      onActionError('Nothing to download. Select some pages first.');
      return;
    }
    
    setIsDownloading(true);
    onActionError('');

    const result = await downloadFiles(wrkDir, pagesToDownload);

    if (result.success) {
      toast({
        title: "Download Ready",
        description: result.message,
        action: (
          <a href={result.zipUrl} target="_blank" rel="noopener noreferrer">
            <Button variant="outline">Download</Button>
          </a>
        )
      });
    } else {
      onActionError(result.error || 'Failed to prepare download.');
    }
    setIsDownloading(false);
  };

  const handleDownloadSelected = () => {
    handleDownload(Array.from(selectedPages));
  };

  const handleDownloadAll = () => {
    handleDownload(splitPages.map(p => p.name));
  };


  return (
    <Card className="w-full animate-in fade-in-50 slide-in-from-right-8 duration-500">
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <div className="flex items-center gap-2">
            <PackageCheck className="h-6 w-6 text-accent" />
            <CardTitle>Results</CardTitle>
        </div>
        <div className="flex items-center gap-2">
          <ViewSwitcher viewMode={viewMode} setViewMode={setViewMode} />
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2 mb-4 border-b pb-4">
             <Button 
                variant="outline" 
                size="sm"
                disabled={selectedPages.size === 0 || isDownloading}
                onClick={handleDownloadSelected}
            >
                <Download className="mr-2 h-4 w-4" />
                Download Selected ({selectedPages.size})
            </Button>
            <Button 
                variant="outline" 
                size="sm"
                disabled={isDownloading}
                onClick={handleDownloadAll}
            >
                <Download className="mr-2 h-4 w-4" />
                Download All ({splitPages.length})
            </Button>
        </div>
        <FileManager
          files={splitPages}
          viewMode={viewMode}
          selectedFiles={selectedPages}
          onSelectionChange={setSelectedPages}
        />
      </CardContent>
    </Card>
  );
}
