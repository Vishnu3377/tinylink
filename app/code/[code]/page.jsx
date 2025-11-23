import React from 'react';

async function getLink(code) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/links/${code}`, { cache: 'no-store' });
  if (res.status === 404) return null;
  return res.json();
}

export default async function Page({ params }) {
  const link = await getLink(params.code);
  if (!link) return <div style={{ padding: 20 }}>Link not found</div>;

  return (
    <div style={{ maxWidth: 900, margin: '2rem auto', fontFamily: 'Inter, sans-serif' }}>
      <h2>Stats for {link.code}</h2>
      <p><strong>Target:</strong> <a href={link.url}>{link.url}</a></p>
      <p><strong>Total clicks:</strong> {link.total_clicks}</p>
      <p><strong>Last clicked:</strong> {link.last_clicked ? new Date(link.last_clicked).toLocaleString() : '—'}</p>
      <p><strong>Short URL:</strong> <a href={`${process.env.NEXT_PUBLIC_BASE_URL}/${link.code}`}>{process.env.NEXT_PUBLIC_BASE_URL}/{link.code}</a></p>
    </div>
  );
}
