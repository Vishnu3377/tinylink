// app/api/links/[code]/route.js
import { NextResponse } from 'next/server';
import { findLink, deleteLink } from '../../../../lib/db';

export async function GET(_, { params }) {
  const { code } = params;
  const link = await findLink(code);
  if (!link) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json(link);
}

export async function DELETE(_, { params }) {
  const { code } = params;
  const link = await findLink(code);
  if (!link) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  await deleteLink(code);
  return NextResponse.json({ ok: true }, { status: 200 });
}
