'use client';
import React, { useEffect, useState } from 'react';

export default function Dashboard() {
  const [links, setLinks] = useState([]);
  const [url, setUrl] = useState('');
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function load() {
    const res = await fetch('/api/links');
    const data = await res.json();
    setLinks(data);
  }

  useEffect(() => { load(); }, []);

  async function create(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/links', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url, code: code || undefined })
      });
      if (res.status === 409) {
        setError('Code already exists');
      } else if (!res.ok) {
        const j = await res.json();
        setError(j.error || 'Failed');
      } else {
        const j = await res.json();
        setUrl(''); setCode('');
        await load();
      }
    } catch (err) {
      setError('Network error');
    } finally { setLoading(false); }
  }

  async function remove(c) {
    if (!confirm('Delete this link?')) return;
    await fetch(`/api/links/${c}`, { method: 'DELETE' });
    await load();
  }

  return (
    <div style={{ maxWidth: 900, margin: '2rem auto', fontFamily: 'Inter, sans-serif' }}>
      <h1>TinyLink — Naukri1125</h1>
      <form onSubmit={create} style={{ marginBottom: 20 }}>
        <input placeholder="https://example.com/..." value={url} onChange={e=>setUrl(e.target.value)} required style={{ width: '60%' }} />
        <input placeholder="custom code (optional)" value={code} onChange={e=>setCode(e.target.value)} style={{ marginLeft: 8 }} />
        <button disabled={loading} type="submit" style={{ marginLeft: 8 }}>{loading ? 'Creating...' : 'Create'}</button>
        {error && <div style={{ color: 'red', marginTop: 8 }}>{error}</div>}
      </form>

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Short</th><th>Target</th><th>Clicks</th><th>Last Clicked</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {links.map(l => (
            <tr key={l.code}>
              <td><a href={`/${l.code}`} target="_blank" rel="noreferrer">{l.code}</a></td>
              <td title={l.url} style={{ maxWidth: 400, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{l.url}</td>
              <td>{l.total_clicks ?? 0}</td>
              <td>{l.last_clicked ? new Date(l.last_clicked).toLocaleString() : '-'}</td>
              <td>
                <a href={`/code/${l.code}`}>Stats</a> &nbsp;
                <button onClick={() => remove(l.code)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
