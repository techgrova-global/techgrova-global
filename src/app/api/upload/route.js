import { NextResponse } from 'next/server';

export async function POST() {
  return NextResponse.json({
    status: true,
    file: 'doc_' + Date.now() + '.pdf',
    message: 'Uploaded successfully',
  });
}

export async function GET() {
  return NextResponse.json({
    status: true,
    file: 'doc_' + Date.now() + '.pdf',
    message: 'Uploaded successfully',
  });
}
