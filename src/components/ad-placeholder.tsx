"use client";

import { cn } from "@/lib/utils";
import { Info, X } from "lucide-react";

interface AdPlaceholderProps {
  width: number;
  height: number;
  className?: string;
}

export function AdPlaceholder({ width, height, className }: AdPlaceholderProps) {
  return (
    <div
      className={cn(
        "bg-gray-200 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg flex flex-col text-gray-500 dark:text-gray-400 text-xs overflow-hidden",
        className
      )}
      style={{ width, height }}
    >
      <div className="flex justify-between items-center px-1.5 py-0.5 bg-gray-100 dark:bg-gray-700/50">
        <span className="font-semibold text-[10px] text-gray-600 dark:text-gray-300">Advertisement</span>
        <div className="flex items-center gap-1">
          <Info className="w-2.5 h-2.5" />
          <X className="w-2.5 h-2.5" />
        </div>
      </div>
      <div className="flex-1 flex flex-col items-center justify-center p-2 text-center">
        <p className="font-bold text-sm text-blue-600 dark:text-blue-400">Your Ad Here</p>
        <p className="text-[10px] mt-1">This is a placeholder for a sponsored ad. Your content could be here!</p>
        <button className="mt-2 text-[10px] bg-blue-500 hover:bg-blue-600 text-white font-bold py-1 px-2 rounded">
          Learn More
        </button>
      </div>
       <div className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-700/50 text-right">
        <span className="text-[9px]">Ads by Google</span>
      </div>
    </div>
  );
}
