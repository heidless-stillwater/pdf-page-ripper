# **App Name**: PDF Page Ripper

## Core Features:

- Flexible File Manager: Display files with Large Icons, Small Icons, and Details views. Support drag-and-drop to re-order or move files between directories.
- PDF Solo Split - Upload: Allow the user to upload a single PDF file. Automatically create a temporary directory (WRK_DIR) in Firebase Storage with the same name as the uploaded file. Upload the original PDF to WRK_DIR.
- PDF Solo Split - Range Input: Allow the user to specify a page range to split (e.g., 1-3, 5-5).
- PDF Solo Split - Splitting: Split the specified subset of pages into individual PDF files exclusively within the WRK_DIR.
- Results Display: After splitting, display the contents of WRK_DIR using the flexible file manager. Show individual PDF pages with select checkboxes and download icons.
- Download All: Bulk download all individual pages currently displayed in the WRK_DIR as a single zip archive.
- Download Selected: Bulk download only the pages the user has checked as a single zip archive.

## Style Guidelines:

- Primary color: Deep blue (#3F51B5) to evoke trust and stability, given that document processing can be a sensitive operation.
- Background color: Very light blue (#E8EAF6), a desaturated version of the primary to maintain a clean, professional feel.
- Accent color: Purple (#7E57C2), to add visual interest.
- Body and headline font: 'Inter', a sans-serif with a modern, machined, objective, neutral look, is used throughout the application for a clear and accessible reading experience.
- Use simple, flat icons to represent file types and actions (download, delete, etc.).
- Employ a clear, consistent grid layout with sufficient white space to prevent clutter.
- Use subtle animations (e.g., fade-ins, slide-ins) to enhance the user experience without being distracting.