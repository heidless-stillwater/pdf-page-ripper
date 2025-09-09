"use client";

import { useState, useEffect, useRef } from 'react';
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
  const [orderedFiles, setOrderedFiles] = useState(files);
  const dragItem = useRef<number | null>(null);
  const dragOverItem = useRef<number | null>(null);

  useEffect(() => {
    setOrderedFiles(files);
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
  
  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, position: number) => {
    dragItem.current = position;
    e.currentTarget.classList.add('opacity-50', 'shadow-2xl', 'scale-105');
  };

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>, position: number) => {
    dragOverItem.current = position;
  };
  
  const handleDragEnd = (e: React.DragEvent<HTMLDivElement>) => {
    e.currentTarget.classList.remove('opacity-50', 'shadow-2xl', 'scale-105');
    if (dragItem.current !== null && dragOverItem.current !== null && dragItem.current !== dragOverItem.current) {
        const newFiles = [...orderedFiles];
        const draggedItemContent = newFiles.splice(dragItem.current, 1)[0];
        newFiles.splice(dragOverItem.current, 0, draggedItemContent);
        setOrderedFiles(newFiles);
    }
    dragItem.current = null;
    dragOverItem.current = null;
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
      {orderedFiles.map((file, index) => (
        <div
          key={file.id}
          draggable
          onDragStart={(e) => handleDragStart(e, index)}
          onDragEnter={(e) => handleDragEnter(e, index)}
          onDragEnd={handleDragEnd}
          onDragOver={(e) => e.preventDefault()}
          className="cursor-move"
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
