import { PdfRipper } from '@/components/pdf-ripper';
import { FileQuestion } from 'lucide-react';
import { Sidebar, SidebarContent, SidebarInset, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { AdPlaceholder } from '@/components/ad-placeholder';

export default function Home() {
  return (
    <SidebarProvider>
      <Sidebar side="left" collapsible="icon" className="border-r">
        <SidebarContent className="p-4 flex flex-col gap-4">
          <h2 className="font-semibold text-lg text-foreground/80">Sponsored</h2>
          <AdPlaceholder width={250} height={250} />
          <AdPlaceholder width={250} height={250} />
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <div className="flex flex-col min-h-screen">
          <header className="sticky top-0 z-10 w-full bg-background/80 backdrop-blur-sm border-b">
            <div className="container mx-auto flex h-16 items-center gap-4 px-4 md:px-6">
              <SidebarTrigger className="md:hidden" />
              <FileQuestion className="h-8 w-8 text-primary" />
              <h1 className="text-xl font-bold tracking-tight">PDF Page Ripper</h1>
            </div>
          </header>
          <main className="flex-1">
            <PdfRipper />
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
