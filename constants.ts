import React from 'react';
import type { ToolCategory } from './types';
import { TextToSpeechTool } from './components/tools/TextToSpeechTool';
import { SpeechToTextTool } from './components/tools/SpeechToTextTool';
import { PasswordGeneratorTool } from './components/tools/PasswordGeneratorTool';

// Placeholder component for tools that are not yet implemented
// FIX: Replaced JSX with React.createElement to avoid parsing errors in a .ts file.
const PlaceholderTool: React.FC = () => (
  React.createElement('div', { className: "text-center p-8 bg-[#1c222d]/50 rounded-lg" },
    React.createElement('h3', { className: "text-2xl font-bold text-[#42f8f5] mb-4" }, "Tool Coming Soon!"),
    React.createElement('p', { className: "text-gray-300" }, "This feature is under development. Please check back later.")
  )
);

export const toolCategories: ToolCategory[] = [
  {
    title: "Most Used Tools",
    tools: [
        { id: "passport-photo-maker", title: "Passport Photo Maker", description: "Create passport-sized photos from your image.", category: "Most Used Tools", component: PlaceholderTool },
        { id: "resize-image-pixel", title: "Resize Image by Pixel", description: "Adjust image dimensions to exact pixels.", category: "Most Used Tools", component: PlaceholderTool },
        { id: "generate-signature", title: "Generate Signature", description: "Create a digital signature online.", category: "Most Used Tools", component: PlaceholderTool },
        { id: "ai-photo-enhancer", title: "AI Photo Enhancer", description: "Improve photo quality with AI.", category: "Most Used Tools", component: PlaceholderTool },
        { id: "resize-signature", title: "Resize Signature", description: "Change the size of your signature image.", category: "Most Used Tools", component: PlaceholderTool },
        { id: "resize-image-3.5x4.5", title: "Resize Image (3.5cm x 4.5cm)", description: "Resize image to 3.5cm x 4.5cm.", category: "Most Used Tools", component: PlaceholderTool },
        { id: "blur-background", title: "Blur Background", description: "Apply a blur effect to your image background.", category: "Most Used Tools", component: PlaceholderTool },
        { id: "remove-background", title: "Remove Background", description: "Automatically remove the background from images.", category: "Most Used Tools", component: PlaceholderTool },
        { id: "rotate-image", title: "Rotate Image", description: "Rotate your images clockwise or counter-clockwise.", category: "Most Used Tools", component: PlaceholderTool },
    ]
  },
  {
    title: "PDF Tools",
    tools: [
      { id: "merge-pdf", title: "Merge PDF", description: "Combine multiple PDF files into one.", category: "PDF Tools", component: PlaceholderTool },
      { id: "split-pdf", title: "Split PDF", description: "Extract pages from a PDF file.", category: "PDF Tools", component: PlaceholderTool },
      { id: "compress-pdf", title: "Compress PDF", description: "Reduce the file size of your PDF.", category: "PDF Tools", component: PlaceholderTool },
      { id: "pdf-to-word", title: "PDF to Word", description: "Convert PDF documents to editable Word files.", category: "PDF Tools", component: PlaceholderTool },
      { id: "word-to-pdf", title: "Word to PDF", description: "Convert Word documents to PDF files.", category: "PDF Tools", component: PlaceholderTool },
      { id: "pdf-to-powerpoint", title: "PDF to PowerPoint", description: "Convert PDF to PowerPoint presentations.", category: "PDF Tools", component: PlaceholderTool },
      { id: "powerpoint-to-pdf", title: "PowerPoint to PDF", description: "Convert PowerPoint presentations to PDF.", category: "PDF Tools", component: PlaceholderTool },
      { id: "pdf-to-excel", title: "PDF to Excel", description: "Convert PDF tables to Excel spreadsheets.", category: "PDF Tools", component: PlaceholderTool },
      { id: "excel-to-pdf", title: "Excel to PDF", description: "Convert Excel spreadsheets to PDF.", category: "PDF Tools", component: PlaceholderTool },
      { id: "pdf-to-jpg", title: "PDF to JPG", description: "Convert each PDF page into a JPG image.", category: "PDF Tools", component: PlaceholderTool },
      { id: "jpg-to-pdf", title: "JPG to PDF", description: "Convert JPG images to a single PDF file.", category: "Image to PDF", component: PlaceholderTool },
      { id: "organize-pdf", title: "Organize PDF", description: "Reorder, delete, or add pages to a PDF.", category: "PDF Tools", component: PlaceholderTool },
      { id: "edit-pdf", title: "Edit PDF", description: "Add text, shapes, and images to a PDF.", category: "PDF Tools", component: PlaceholderTool },
      { id: "rotate-pdf", title: "Rotate PDF", description: "Rotate all or specific pages in a PDF.", category: "PDF Tools", component: PlaceholderTool },
      { id: "unlock-pdf", title: "Unlock PDF", description: "Remove passwords and restrictions from PDFs.", category: "PDF Tools", component: PlaceholderTool },
      { id: "protect-pdf", title: "Protect PDF", description: "Add a password and encrypt your PDF file.", category: "PDF Tools", component: PlaceholderTool },
      { id: "add-page-numbers", title: "Add Page Numbers", description: "Insert page numbers into your PDF.", category: "PDF Tools", component: PlaceholderTool },
      { id: "add-watermark", title: "Add Watermark", description: "Add a text or image watermark to a PDF.", category: "PDF Tools", component: PlaceholderTool },
    ]
  },
  {
    title: "Image Tools",
    tools: [
       { id: "image-compressor", title: "Image Compressor", description: "Reduce image file size without losing quality.", category: "Image Tools", component: PlaceholderTool },
       { id: "image-converter", title: "Image Converter", description: "Convert between JPG, PNG, and WEBP.", category: "Image Tools", component: PlaceholderTool },
       { id: "a4-size", title: "A4 Size", description: "Resize image to A4 paper dimensions.", category: "Resize Other Official Sizes", component: PlaceholderTool },
       { id: "ssc-photo-resize", title: "SSC Photo Resize", description: "Resize photo for SSC application standards.", category: "Resize Other Official Sizes", component: PlaceholderTool },
       { id: "pan-card", title: "PAN Card Photo", description: "Create a photo for your PAN card application.", category: "Resize Other Official Sizes", component: PlaceholderTool },
       { id: "upsc-photo", title: "UPSC Photo", description: "Resize photo for UPSC exam applications.", category: "Resize Other Official Sizes", component: PlaceholderTool },
       { id: "psc-photo", title: "PSC Photo", description: "Create photos for PSC applications.", category: "Resize Other Official Sizes", component: PlaceholderTool },
       { id: "35mm-45mm", title: "35mm x 45mm", description: "Resize to 35mm x 45mm passport size.", category: "Passport & ID Photo Size", component: PlaceholderTool },
       { id: "2x2-inch", title: "2 x 2 inch", description: "Resize to 2x2 inch photo size.", category: "Passport & ID Photo Size", component: PlaceholderTool },
       { id: "3x4-inch", title: "3 x 4 inch", description: "Resize to 3x4 inch photo size.", category: "Passport & ID Photo Size", component: PlaceholderTool },
       { id: "4x6-inch", title: "4 x 6 inch", description: "Resize to 4x6 inch photo size.", category: "Passport & ID Photo Size", component: PlaceholderTool },
       { id: "600x600-pixels", title: "600x600 Pixels", description: "Resize to 600x600 pixels square.", category: "Passport & ID Photo Size", component: PlaceholderTool },
       { id: "heic-to-jpg", title: "HEIC to JPG", description: "Convert HEIC images to JPG format.", category: "Format Conversions", component: PlaceholderTool },
       { id: "webp-to-jpg", title: "WEBP to JPG", description: "Convert WEBP images to JPG format.", category: "Format Conversions", component: PlaceholderTool },
       { id: "jpeg-to-png", title: "JPEG to PNG", description: "Convert JPEG images to PNG format.", category: "Format Conversions", component: PlaceholderTool },
       { id: "png-to-jpeg", title: "PNG to JPEG", description: "Convert PNG images to JPEG format.", category: "Format Conversions", component: PlaceholderTool },
       { id: "jpg-to-text", title: "JPG to Text (OCR)", description: "Extract text from a JPG image.", category: "Format Conversions", component: PlaceholderTool },
       { id: "png-to-text", title: "PNG to Text (OCR)", description: "Extract text from a PNG image.", category: "Format Conversions", component: PlaceholderTool },
       { id: "jpg-to-kb", title: "Compress JPG to KB", description: "Reduce JPG size to a specific KB target.", category: "Format Conversions", component: PlaceholderTool },
       { id: "jpeg-to-pdf-200kb", title: "JPEG to PDF (Under 200KB)", description: "Convert and compress JPEG to a PDF under 200KB.", category: "Image to PDF", component: PlaceholderTool },
       { id: "jpg-to-pdf-50kb", title: "JPG to PDF (Under 50KB)", description: "Convert and compress JPG to a PDF under 50KB.", category: "Image to PDF", component: PlaceholderTool },
       { id: "jpg-to-pdf-100kb", title: "JPG to PDF (Under 100KB)", description: "Convert and compress JPG to a PDF under 100KB.", category: "Image to PDF", component: PlaceholderTool },
    ]
  },
  {
    title: "Bonus Utility Tools",
    tools: [
       { id: "audio-converter", title: "Audio Converter", description: "Convert between different audio formats.", category: "Bonus Utility Tools", component: PlaceholderTool },
       { id: "video-compressor", title: "Video Compressor", description: "Reduce video file size online.", category: "Bonus Utility Tools", component: PlaceholderTool },
       { id: "qr-code-generator", title: "QR Code Generator", description: "Create QR codes for URLs, text, and more.", category: "Bonus Utility Tools", component: PlaceholderTool },
       { id: "password-generator", title: "Password Generator", description: "Generate strong, secure passwords.", category: "Bonus Utility Tools", component: PasswordGeneratorTool },
       { id: "word-character-counter", title: "Word & Character Counter", description: "Count words and characters in your text.", category: "Bonus Utility Tools", component: PlaceholderTool },
       { id: "age-calculator", title: "Age Calculator", description: "Calculate age from your date of birth.", category: "Bonus Utility Tools", component: PlaceholderTool },
       { id: "bmi-calculator", title: "BMI Calculator", description: "Calculate your Body Mass Index.", category: "Bonus Utility Tools", component: PlaceholderTool },
       { id: "color-picker", title: "Color Picker", description: "Pick colors from a visual color wheel.", category: "Bonus Utility Tools", component: PlaceholderTool },
       { id: "unit-converter", title: "Unit Converter", description: "Convert various units of measurement.", category: "Bonus Utility Tools", component: PlaceholderTool },
       { id: "json-formatter", title: "JSON Formatter", description: "Format and validate JSON data.", category: "Bonus Utility Tools", component: PlaceholderTool },
       { id: "text-to-speech", title: "Text to Speech", description: "Convert text into spoken audio.", category: "Bonus Utility Tools", component: TextToSpeechTool },
       { id: "speech-to-text", title: "Speech to Text", description: "Transcribe spoken words into text.", category: "Bonus Utility Tools", component: SpeechToTextTool },
       { id: "timer-stopwatch", title: "Timer / Stopwatch", description: "A simple online timer and stopwatch.", category: "Bonus Utility Tools", component: PlaceholderTool },
    ]
  }
];