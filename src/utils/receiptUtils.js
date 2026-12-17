import html2canvas from "html2canvas-pro";
import jsPDF from "jspdf";

// Capture receipt as canvas
const captureReceipt = async (receiptElement) => {
     if (!receiptElement) {
          throw new Error("Receipt element not found");
     }

     return await html2canvas(receiptElement, {
          scale: 2,
          backgroundColor: "#ffffff",
          useCORS: true,
          logging: true,
     });
};

// Download receipt as PNG
export const downloadReceiptImage = async (receiptElement) => {
     const canvas = await captureReceipt(receiptElement);

     const link = document.createElement("a");
     link.href = canvas.toDataURL("image/png");
     link.download = "LedgerX-Payment-Receipt.png";
     link.click();
};

// Download receipt as PDF
export const downloadReceiptPDF = async (receiptElement) => {
     const canvas = await captureReceipt(receiptElement);

     const image = canvas.toDataURL("image/png");

     const pdf = new jsPDF("p", "mm", "a4");

     const pageWidth = pdf.internal.pageSize.getWidth();
     const pageHeight = pdf.internal.pageSize.getHeight();

     const margin = 15;
     const imageWidth = pageWidth - margin * 2;
     const imageHeight = (canvas.height * imageWidth) / canvas.width;

     const maxHeight = pageHeight - margin * 2;
     const finalWidth = imageHeight > maxHeight
          ? (canvas.width * maxHeight) / canvas.height
          : imageWidth;

     const finalHeight = imageHeight > maxHeight
          ? maxHeight
          : imageHeight;

     pdf.addImage(
          image,
          "PNG",
          (pageWidth - finalWidth) / 2,
          margin,
          finalWidth,
          finalHeight
     );

     pdf.save("LedgerX-Payment-Receipt.pdf");
};
