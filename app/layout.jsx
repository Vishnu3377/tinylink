import './globals.css';

export const metadata = {
  title: 'TinyLink',
  description: 'TinyLink - takehome assignment'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header style={{ padding: 12, borderBottom: '1px solid #eee' }}>
          <div style={{ maxWidth: 900, margin: '0 auto' }}>
            <a href="/">TinyLink</a>
          </div>
        </header>
        <main>{children}</main>
        <footer style={{ padding: 12, borderTop: '1px solid #eee', marginTop: 24 }}>
          <div style={{ maxWidth: 900, margin: '0 auto', fontSize: 13 }}>Candidate ID: Naukri1125</div>
        </footer>
      </body>
    </html>
  );
}
