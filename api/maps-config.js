module.exports = function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') return res.status(405).json({ error: 'Metode tidak didukung.' });

  const key = process.env.GOOGLE_MAPS_API_KEY?.trim();
  if (!key) return res.status(503).json({ error: 'GOOGLE_MAPS_API_KEY belum diatur.' });
  return res.status(200).json({ key });
};
