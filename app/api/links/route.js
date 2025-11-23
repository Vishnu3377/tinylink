// app/api/links/route.js
import { NextResponse } from 'next/server';
import { findAllLinks, insertLink } from '../../../lib/db';

function validateCode(code) {
  return /^[A-Za-z0-9]{6,8}$/.test(code);
}

function validateUrl(value) {
  try {
    const u = new URL(value);
    return u.protocol === 'http:' || u.protocol === 'https:';
  } catch {
    return false;
  }
}

export async function GET() {
  const links = await findAllLinks();
  return NextResponse.json(links);
}

export async function POST(req) {
  const body = await req.json();
  const url = body.url || body.targetUrl || null;
  let code = body.code || body.shortcode || body.short || null;

  if (!url || !validateUrl(url)) {
    return NextResponse.json({ error: 'Invalid URL' }, { status: 400 });
  }

  if (code) {
    if (!validateCode(code)) {
      return NextResponse.json({ error: 'Invalid code format' }, { status: 400 });
    }
    const existing = await (await import('../../../lib/db')).findLink(code);
    if (existing) {
      return NextResponse.json({ error: 'Code already exists' }, { status: 409 });
    }
  } else {
    code = generateRandomCode(7);
    for (let i = 0; i < 5; i++) {
      const found = await (await import('../../../lib/db')).findLink(code);
      if (!found) break;
      code = generateRandomCode(7 + Math.floor(Math.random()*2));
    }
  }

  await insertLink(code, url);
  return NextResponse.json({ code, url }, { status: 201 });
}

function generateRandomCode(length) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let res = '';
  for (let i = 0; i < length; i++) {
    res += chars[Math.floor(Math.random()*chars.length)];
  }
  return res;
}
