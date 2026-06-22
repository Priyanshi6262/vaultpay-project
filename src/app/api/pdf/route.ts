
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const targetLedgerId = searchParams.get('targetLedgerId') || 'INV-UNKNOWN';

    
    await new Promise((resolve) => setTimeout(resolve, 800));

   
    const pdfChunks: string[] = [
      "%PDF-1.4",
      "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj",
      "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj",
      "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> >> >> /Contents 4 0 R >>\nendobj",
      "4 0 obj\n<< /Length 130 >>\nstream",
      "BT\n/F1 18 Tf\n50 750 Td\n(VaultPay Financial Core Receipt) Tj\n0 -30 Td\n/F1 12 Tf\n(Invoice Target Reference ID: " + targetLedgerId + ") Tj\n0 -20 Td\n(Settlement Status: Cleared and Captured via Stripe) Tj\nET",
      "endstream\nendobj",
      "xref",
      "0 5",
      "0000000000 65535 f ",
      "0000000009 00000 n ",
      "0000000062 00000 n ",
      "0000000117 00000 n ",
      "0000000305 00000 n ",
      "trailer\n<< /Size 5 /Root 1 0 R >>\nstartxref",
      "486",
      "%%EOF"
    ];

    
    const pdfContent = pdfChunks.join("\n");
    const binaryBuffer = Buffer.from(pdfContent, 'utf-8');

    
    return new NextResponse(binaryBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename=Receipt_${targetLedgerId}.pdf`,
        'Content-Length': binaryBuffer.length.toString(),
      },
    });
  } catch (error) {
    console.error('Document Stream Error:', error);
    return NextResponse.json(
      { status: 'error', message: 'Document asset generation failure' }, 
      { status: 500 }
    );
  }
}