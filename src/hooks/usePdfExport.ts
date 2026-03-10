import { useState, useEffect } from 'react';
import { PDF_COOLDOWN_SECONDS } from '../utils/constants';

interface UsePdfExportProps {
  printRef: React.RefObject<HTMLElement | null>;
  regionName: string;
}

export const usePdfExport = ({ printRef, regionName }: UsePdfExportProps) => {
  const [exporting, setExporting] = useState(false);
  const [cooldownRemaining, setCooldownRemaining] = useState(0);

  useEffect(() => {
    const lastExportTime = localStorage.getItem('lastPdfExportTime');
    const updateCooldown = () => {
      if (lastExportTime) {
        const timePassed = (Date.now() - parseInt(lastExportTime)) / 1000;
        if (timePassed < PDF_COOLDOWN_SECONDS) {
          setCooldownRemaining(Math.ceil(PDF_COOLDOWN_SECONDS - timePassed));
        } else {
          setCooldownRemaining(0);
        }
      }
    };

    updateCooldown();
    const interval = setInterval(updateCooldown, 1000);
    return () => clearInterval(interval);
  }, []);

  const downloadPDF = async () => {
    if (cooldownRemaining > 0) {
      alert(`Please wait ${cooldownRemaining} seconds before downloading another PDF.`);
      return;
    }

    if (!printRef.current || exporting) return;

    setExporting(true);
    try {
      // Dynamic import to avoid SSR issues with canvas libraries
      const [toJpeg, { jsPDF }] = await Promise.all([
        import('html-to-image').then(m => m.toJpeg),
        import('jspdf')
      ]);

      const pdf = new jsPDF('p', 'mm', 'a4');
      const pages = printRef.current.querySelectorAll('.pdf-page');

      for (let i = 0; i < pages.length; i++) {
        const pageEl = pages[i] as HTMLElement;
        const imgData = await toJpeg(pageEl, {
          quality: 0.9,
          backgroundColor: '#ffffff',
          pixelRatio: 2,
          style: {
            transform: 'scale(1)',
            transformOrigin: 'top left',
          }
        });

        if (i > 0) pdf.addPage();

        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
        pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
      }

      pdf.save(`POK3_PDF_TCG_${regionName}.pdf`);
      localStorage.setItem('lastPdfExportTime', Date.now().toString());
      setCooldownRemaining(PDF_COOLDOWN_SECONDS);

      // Track metric
      fetch('/api/metrics', { method: 'POST' }).catch(() => {});
      
    } catch (err) {
      console.error('Failed to export PDF:', err);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setExporting(false);
    }
  };

  return { downloadPDF, exporting, cooldownRemaining };
};
