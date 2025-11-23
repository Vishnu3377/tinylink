// app/[code]/route.js
import { NextResponse } from 'next/server';
import { findLink, incrementClick } from '../../lib/db';


export async function GET(req, { params }) {
  const { code } = params;
  const link = await findLink(code);
  if (!link) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  await incrementClick(code);
  return NextResponse.redirect(link.url, 302);
}
