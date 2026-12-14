export default async function handler(req, res) {
  const publicId = String(req.query.publicId || '').replace(/[^a-zA-Z0-9_-]/g, '');
  const backendBase = (process.env.VITE_API_BASE_URL || process.env.BACKEND_BASE_URL || '').replace(
    /\/$/,
    ''
  );

  if (!publicId || !backendBase) {
    res.status(404).send('Report preview unavailable.');
    return;
  }

  try {
    const upstream = await fetch(`${backendBase}/api/reports/${encodeURIComponent(publicId)}/share`);
    const html = await upstream.text();
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.status(upstream.status).send(html);
  } catch {
    res.status(502).send('Unable to load report preview.');
  }
}
