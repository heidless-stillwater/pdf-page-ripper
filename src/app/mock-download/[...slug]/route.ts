import { NextResponse } from 'next/server';

// This route handler is a mock to simulate file downloads.
// In a real application, you would serve files from a storage solution.
export async function GET(
  request: Request,
  { params }: { params: { slug: string[] } }
) {
  const slug = params.slug.join('/');
  const isZip = slug.endsWith('.zip');
  
  // Create a dummy file buffer
  const fileBuffer = Buffer.from('This is a mock file.', 'utf-8');

  const headers = new Headers();
  if (isZip) {
    headers.set('Content-Type', 'application/zip');
    headers.set('Content-Disposition', 'attachment; filename="archive.zip"');
  } else {
    headers.set('Content-Type', 'application/pdf');
    const filename = params.slug[params.slug.length - 1] || 'file.pdf';
    headers.set('Content-Disposition', `attachment; filename="${filename}"`);
  }
  headers.set('Content-Length', fileBuffer.length.toString());

  return new NextResponse(fileBuffer, { status: 200, headers });
}
