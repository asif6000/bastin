import PDFDocument from 'pdfkit';
import QRCode from 'qrcode';

export const generateInvoicePDF = async (invoice: any, booking: any): Promise<Buffer> => {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({ margin: 50, size: 'A4' });
      const buffers: Buffer[] = [];

      doc.on('data', (chunk: Buffer) => buffers.push(chunk));
      doc.on('end', () => resolve(Buffer.concat(buffers)));
      doc.on('error', reject);

      const pageWidth = doc.page.width - 100;

      doc.fontSize(24).font('Helvetica-Bold').text('INVOICE', { align: 'center' });
      doc.moveDown(0.5);

      doc.fontSize(10).font('Helvetica').fillColor('#666')
        .text(`Invoice #: ${invoice.invoiceNumber}`, { align: 'center' })
        .text(`Date: ${new Date(invoice.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}`, { align: 'center' });
      doc.moveDown(1);

      doc.moveTo(50, doc.y).lineTo(50 + pageWidth, doc.y).stroke('#ddd');
      doc.moveDown(1);

      doc.fontSize(12).font('Helvetica-Bold').fillColor('#333').text('Bill To:');
      doc.fontSize(10).font('Helvetica').fillColor('#555');
      const customer = (booking as any)?.customer || {};
      doc.text(`Name: ${customer.name || 'N/A'}`);
      doc.text(`Email: ${customer.email || 'N/A'}`);
      doc.text(`Phone: ${customer.phone || 'N/A'}`);
      doc.moveDown(1);

      doc.fontSize(12).font('Helvetica-Bold').fillColor('#333').text('Service Details:');
      doc.fontSize(10).font('Helvetica').fillColor('#555');
      doc.text(`Service: ${invoice.service || (booking as any)?.service?.name || 'N/A'}`);
      doc.text(`Date: ${new Date(invoice.date).toLocaleDateString()}`);
      doc.moveDown(1);

      doc.moveTo(50, doc.y).lineTo(50 + pageWidth, doc.y).stroke('#ddd');
      doc.moveDown(1);

      const tableTop = doc.y;
      const col1 = 50;
      const col2 = 300;
      const col3 = 400;
      const col4 = 500;

      doc.fontSize(10).font('Helvetica-Bold').fillColor('#333');
      doc.text('Description', col1, tableTop);
      doc.text('Qty', col2, tableTop);
      doc.text('Rate', col3, tableTop);
      doc.text('Amount', col4, tableTop);

      doc.moveTo(50, doc.y + 5).lineTo(50 + pageWidth, doc.y + 5).stroke('#ddd');
      doc.moveDown(1);

      let rowY = doc.y;
      doc.fontSize(10).font('Helvetica').fillColor('#555');
      doc.text(invoice.service || 'Service', col1, rowY);
      doc.text('1', col2, rowY);
      doc.text(`$${invoice.amountBase.toFixed(2)}`, col3, rowY);
      doc.text(`$${invoice.amountBase.toFixed(2)}`, col4, rowY);
      rowY += 20;

      if (invoice.amountAddOns > 0) {
        doc.text('Add-ons', col1, rowY);
        doc.text('1', col2, rowY);
        doc.text(`$${invoice.amountAddOns.toFixed(2)}`, col3, rowY);
        doc.text(`$${invoice.amountAddOns.toFixed(2)}`, col4, rowY);
        rowY += 20;
      }

      doc.moveTo(50, rowY).lineTo(50 + pageWidth, rowY).stroke('#ddd');
      rowY += 10;

      const totals = [
        { label: 'Subtotal', value: invoice.amountBase + invoice.amountAddOns },
        { label: 'Discount', value: -invoice.amountDiscount },
        { label: 'Tax', value: invoice.amountTax },
      ];

      totals.forEach((item) => {
        doc.fontSize(10).font('Helvetica').fillColor('#555');
        doc.text(item.label, col1, rowY);
        doc.text(`$${item.value.toFixed(2)}`, col4, rowY);
        rowY += 18;
      });

      doc.moveTo(50, rowY).lineTo(50 + pageWidth, rowY).stroke('#333');
      rowY += 8;

      doc.fontSize(14).font('Helvetica-Bold').fillColor('#333');
      doc.text('Total:', col1, rowY);
      doc.text(`$${invoice.amountTotal.toFixed(2)}`, col4, rowY);
      rowY += 25;

      doc.fontSize(10).font('Helvetica').fillColor('#555');
      doc.text(`Payment Method: ${invoice.paymentMethod.toUpperCase()}`, col1, rowY);
      rowY += 15;
      doc.text(`Payment Status: ${invoice.paymentStatus}`, col1, rowY);

      doc.fontSize(8).font('Helvetica').fillColor('#999')
        .text(`Generated on ${new Date().toISOString()}`, 50, doc.page.height - 70, { align: 'center' })
        .text(`${process.env.APP_NAME || 'HomeServices'} | Thank you for your business!`, 50, doc.page.height - 55, { align: 'center' });

      doc.end();
    } catch (error) {
      reject(error);
    }
  });
};

export const generateInvoiceQR = async (invoice: any): Promise<string> => {
  try {
    const qrData = JSON.stringify({
      invoiceNumber: invoice.invoiceNumber,
      amount: invoice.amountTotal,
      date: invoice.createdAt,
      status: invoice.paymentStatus,
    });

    const qrCode = await QRCode.toDataURL(qrData, {
      width: 300,
      margin: 2,
      color: { dark: '#000000', light: '#ffffff' },
    });

    return qrCode;
  } catch (error: any) {
    throw new Error(`QR generation failed: ${error.message}`);
  }
};
