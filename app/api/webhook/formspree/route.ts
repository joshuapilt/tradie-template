import { NextRequest, NextResponse } from 'next/server';
import { createHmac, timingSafeEqual } from 'crypto';

export async function POST(req: NextRequest) {
  const body = await req.text();

  // Verify Formspree webhook signature
  const secret = process.env.FORMSPREE_WEBHOOK_SECRET;
  if (secret) {
    const sig = req.headers.get('x-formspree-signature');
    if (!sig) {
      return NextResponse.json({ error: 'Missing signature' }, { status: 401 });
    }
    const expected = createHmac('sha256', secret).update(body).digest('hex');
    const expectedBuf = Buffer.from(expected, 'hex');
    const sigBuf = Buffer.from(sig, 'hex');

    if (expectedBuf.length !== sigBuf.length || !timingSafeEqual(expectedBuf, sigBuf)) {
      return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
    }
  }

  let data: Record<string, string>;
  try {
    data = JSON.parse(body);
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const strapiUrl = process.env.STRAPI_URL;
  const strapiToken = process.env.STRAPI_API_TOKEN;
  const businessId = process.env.BUSINESS_ID;

  if (!strapiUrl || !strapiToken || !businessId) {
    console.error('Missing STRAPI_URL, STRAPI_API_TOKEN, or BUSINESS_ID env vars');
    return NextResponse.json({ error: 'Server misconfigured' }, { status: 500 });
  }

  const res = await fetch(`${strapiUrl}/api/leads`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${strapiToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      data: {
        name: data.name ?? '',
        email: data.email ?? '',
        phone: data.phone ?? '',
        message: data.message ?? '',
        business: Number(businessId),
        submittedAt: new Date().toISOString(),
      },
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    console.error('Strapi lead create failed:', err);
    return NextResponse.json({ error: 'Failed to save lead' }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
