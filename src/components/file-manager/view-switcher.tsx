"use client";

import { Button } from '@/components/ui/button';
import { LayoutGrid, Rows, List } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

type ViewMode = 'grid-lg' | 'grid-sm' | 'list';

interface Props {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
}

const views: { mode: ViewMode; icon: React.ElementType; label: string }[] = [
  { mode: 'grid-lg', icon: LayoutGrid, label: 'Large Icons' },
  { mode: 'grid-sm', icon: Rows, label: 'Small Icons' },
  { mode: 'list', icon: List, label: 'Details' },
];

export function ViewSwitcher({ viewMode, setViewMode }: Props) {
  return (
    <div className="flex items-center gap-1 rounded-lg border p-0.5 bg-muted">
      <TooltipProvider>
        {views.map((view) => (
          <Tooltip key={view.mode}>
            <TooltipTrigger asChild>
              <Button
                variant={viewMode === view.mode ? 'default' : 'ghost'}
                size="icon"
                className="h-8 w-8"
                onClick={() => setViewMode(view.mode)}
                data-active={viewMode === view.mode}
              >
                <view.icon className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>{view.label}</p>
            </TooltipContent>
          </Tooltip>
        ))}
      </TooltipProvider>
    </div>
  );
}
