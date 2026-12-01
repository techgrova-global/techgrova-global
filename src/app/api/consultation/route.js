import { NextResponse } from 'next/server';

export async function POST(request) {
  let body = {};
  try {
    const contentType = request.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      body = await request.json();
    } else {
      const formData = await request.formData();
      body = Object.fromEntries(formData.entries());
    }
  } catch {
    body = {};
  }

  console.log('[Consultation Modal]', {
    name: body.name || body.fullname || body['user-name'] || 'Website Inquiry',
    email: body.email || body['user-email'] || '',
    phone: body.phone || body['user-phone'] || '',
    message: body.message || body['user-req'] || body.brief || '',
    source: 'Consultation Modal',
  });

  return NextResponse.json({
    success: true,
    status: true,
    message: 'Thank you! We got your message. Someone from our team will reply within 8 business hours.',
  });
}
