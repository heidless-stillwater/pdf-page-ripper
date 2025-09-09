"use client";

import { FileText, Download, MoreVertical } from 'lucide-react';
import type { FileInfo } from '@/types';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';

interface Props {
  file: FileInfo;
  viewMode: 'grid-lg' | 'grid-sm' | 'list';
  isSelected: boolean;
  onSelect: () => void;
}

function formatBytes(bytes: number, decimals = 2) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}


export function FileItem({ file, viewMode, isSelected, onSelect }: Props) {

  const commonClasses = "transition-all duration-200 ease-in-out";

  if (viewMode === 'list') {
    return (
      <div 
        className={cn(
          "flex items-center gap-4 p-2 rounded-lg border", 
          isSelected ? 'bg-primary/10 border-primary/50' : 'bg-card hover:bg-muted',
          commonClasses
        )}
      >
        <Checkbox checked={isSelected} onCheckedChange={onSelect} id={`select-${file.id}`} />
        <FileText className="h-6 w-6 text-primary" />
        <div className="flex-1 truncate">
          <p className="font-medium truncate text-sm">{file.name}</p>
        </div>
        <p className="text-muted-foreground text-sm hidden md:block">{formatBytes(file.size)}</p>
        <p className="text-muted-foreground text-sm hidden lg:block">{formatDistanceToNow(new Date(file.lastModified), { addSuffix: true })}</p>
        <Button variant="ghost" size="icon" asChild>
          <a href={file.url} download={file.name} onClick={e => e.stopPropagation()}>
            <Download className="h-4 w-4 text-muted-foreground" />
          </a>
        </Button>
      </div>
    );
  }

  const isLarge = viewMode === 'grid-lg';

  return (
    <Card 
      className={cn(
        "group relative overflow-hidden", 
        isSelected ? 'border-primary shadow-lg' : 'hover:shadow-md',
        commonClasses
      )}
    >
      <div 
        className={cn(
            "absolute top-2 left-2 z-10",
            isLarge ? 'h-5 w-5' : 'h-4 w-4'
        )}
      >
        <Checkbox checked={isSelected} onCheckedChange={onSelect} id={`select-grid-${file.id}`} />
      </div>

       <Button variant="ghost" size="icon" asChild className={cn("absolute top-1 right-1 z-10 opacity-0 group-hover:opacity-100 focus-within:opacity-100", isLarge ? "h-8 w-8" : "h-7 w-7")}>
          <a href={file.url} download={file.name} onClick={e => e.stopPropagation()}>
            <Download className="h-4 w-4 text-muted-foreground" />
          </a>
        </Button>
      
      <CardContent className="flex flex-col items-center justify-center p-0 aspect-square">
        <FileText className={cn("text-primary", isLarge ? "h-16 w-16" : "h-12 w-12")} />
      </CardContent>
      <CardFooter 
        className={cn(
          "flex flex-col items-start p-2 bg-background/80 backdrop-blur-sm",
          isLarge ? 'p-3' : 'p-2'
        )}
      >
        <p className={cn("font-medium truncate w-full", isLarge ? "text-sm" : "text-xs")}>{file.name}</p>
        <p className={cn("text-muted-foreground", isLarge ? "text-xs" : "text-[10px]")}>{formatBytes(file.size)}</p>
      </CardFooter>
    </Card>
  );
}
