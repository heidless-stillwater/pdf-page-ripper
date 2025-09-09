"use client";

import { useState, useEffect } from 'react';
import type { FileInfo } from '@/types';
import { FileItem } from './file-item';
import { cn } from '@/lib/utils';

interface Props {
  files: FileInfo[];
  viewMode: 'grid-lg' | 'grid-sm' | 'list';
  selectedFiles: Set<string>;
  onSelectionChange: (selected: Set<string>) => void;
}

export function FileManager({ files, viewMode, selectedFiles, onSelectionChange }: Props) {
  
  useEffect(() => {
    // When files change (e.g., new split), we should clear the selection
    onSelectionChange(new Set());
  }, [files]);

  const handleSelect = (fileName: string) => {
    const newSelection = new Set(selectedFiles);
    if (newSelection.has(fileName)) {
      newSelection.delete(fileName);
    } else {
      newSelection.add(fileName);
    }
    onSelectionChange(newSelection);
  };

  return (
    <div
      className={cn(
        'grid gap-4 transition-all duration-300',
        viewMode === 'grid-lg' && 'grid-cols-2 md:grid-cols-3 xl:grid-cols-4',
        viewMode === 'grid-sm' && 'grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6',
        viewMode === 'list' && 'grid-cols-1'
      )}
    >
      {files.map((file) => (
        <div
          key={file.id}
          onClick={() => handleSelect(file.name)} // Allow clicking the whole item to select
          className="cursor-pointer"
        >
          <FileItem
            file={file}
            viewMode={viewMode}
            isSelected={selectedFiles.has(file.name)}
            onSelect={() => handleSelect(file.name)}
          />
        </div>
      ))}
    </div>
  );
}
