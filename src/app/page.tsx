import { PdfRipper } from '@/components/pdf-ripper';
import { FileQuestion } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-10 w-full bg-background/80 backdrop-blur-sm border-b">
        <div className="container mx-auto flex h-16 items-center gap-4 px-4 md:px-6">
          <FileQuestion className="h-8 w-8 text-primary" />
          <h1 className="text-xl font-bold tracking-tight">PDF Page Ripper</h1>
        </div>
      </header>
      <main className="flex-1">
        <PdfRipper />
      </main>
    </div>
  );
}
