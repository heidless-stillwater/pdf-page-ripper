"use server";

import type { FileInfo } from '@/types';
import { z } from 'zod';

// Mock database to simulate file storage
const mockFileStorage: { [key: string]: { original: File, pages: FileInfo[] } } = {};

const pageRangeSchema = z.string().regex(/^\d+-\d+$/, "Invalid page range. Use format 'start-end', e.g., '1-5'.");
const fileSchema = z.object({
  name: z.string(),
  size: z.number(),
});

export async function uploadPdf(formData: FormData) {
  const file = formData.get('pdf') as File | null;

  if (!file) {
    return { success: false, error: "No file uploaded." };
  }

  const validation = fileSchema.safeParse({ name: file.name, size: file.size });
  if (!validation.success) {
    return { success: false, error: "Invalid file." };
  }
  
  if(file.type !== 'application/pdf') {
    return { success: false, error: "Only PDF files are allowed." };
  }

  // Mock creating a directory and storing the file
  const wrkDir = validation.data.name.replace(/\.pdf$/i, '');
  mockFileStorage[wrkDir] = { original: file, pages: [] };

  return { 
    success: true, 
    file: { 
      name: validation.data.name, 
      size: validation.data.size,
      wrkDir,
    } 
  };
}

export async function splitPdf(wrkDir: string, range: string) {
  const rangeValidation = pageRangeSchema.safeParse(range);
  if (!rangeValidation.success) {
    return { success: false, error: rangeValidation.error.errors[0].message };
  }
  
  if (!mockFileStorage[wrkDir]) {
    return { success: false, error: "Working directory not found. Please upload the file again." };
  }

  const [startStr, endStr] = range.split('-');
  const start = parseInt(startStr, 10);
  const end = parseInt(endStr, 10);

  if (start <= 0 || end < start) {
    return { success: false, error: "Invalid page numbers in range." };
  }
  
  // Simulate a delay for processing
  await new Promise(resolve => setTimeout(resolve, 1500));

  const pages: FileInfo[] = [];
  for (let i = start; i <= end; i++) {
    const pageName = `page_${i}.pdf`;
    pages.push({
      id: `${wrkDir}-${i}`,
      name: pageName,
      size: Math.floor(Math.random() * (300 * 1024) + (50 * 1024)), // 50KB to 350KB
      lastModified: new Date().toISOString(),
      url: `/mock-download/${wrkDir}/${pageName}`, // Mock URL
    });
  }

  mockFileStorage[wrkDir].pages = pages;

  return { success: true, pages };
}


export async function downloadFiles(wrkDir: string, pageNames: string[]) {
    if (!mockFileStorage[wrkDir]) {
        return { success: false, error: "Working directory not found." };
    }

    if(pageNames.length === 0) {
        return { success: false, error: "No pages selected for download." };
    }
    
    // In a real app, this would generate a zip file and return a URL or stream.
    // For this mock, we'll just log the action.
    console.log(`Zipping ${pageNames.length} file(s) from ${wrkDir}:`, pageNames.join(', '));
    
    // Simulate a delay for zipping
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return { success: true, message: `A zip file with ${pageNames.length} pages is ready.`, zipUrl: `/mock-download/${wrkDir}/archive.zip` };
}