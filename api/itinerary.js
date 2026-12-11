const { createSign } = require('node:crypto');

const sheetId = '1ZY9OgBJj1zSqQfM-LTsanJewwre0NBU-SaZcPlUM_tE';
const b64 = value => Buffer.from(JSON.stringify(value)).toString('base64url');

async function privateSheet(email, key) {
  const now = Math.floor(Date.now() / 1000);
  const audience = 'https://oauth2.googleapis.com/token';
  const claim = `${b64({ alg: 'RS256', typ: 'JWT' })}.${b64({
    iss: email, scope: 'https://www.googleapis.com/auth/spreadsheets.readonly', aud: audience, iat: now, exp: now + 300
  })}`;
  const signature = createSign('RSA-SHA256').update(claim).sign(key.replace(/\\n/g, '\n'), 'base64url');
  const auth = await fetch(audience, { method: 'POST', body: new URLSearchParams({
    grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${claim}.${signature}`
  }), signal: AbortSignal.timeout(8000) });
  if (!auth.ok) throw new Error('Google service account authorization failed.');
  const { access_token } = await auth.json();
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/Itinerary!A:H?valueRenderOption=FORMATTED_VALUE`;
  const response = await fetch(url, { headers: { Authorization: `Bearer ${access_token}` }, signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error('The service account cannot read the Itinerary tab.');
  return (await response.json()).values;
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not supported.' });
  try {
    const { GOOGLE_SHEETS_CLIENT_EMAIL: email, GOOGLE_SHEETS_PRIVATE_KEY: key } = process.env;
    if (email && key) return res.status(200).json({ rows: await privateSheet(email, key) });
    const response = await fetch(`https://docs.google.com/spreadsheets/d/${sheetId}/export?format=csv&gid=0&_=${Date.now()}`, { cache: 'no-store', signal: AbortSignal.timeout(10000) });
    if (!response.ok || !response.headers.get('content-type')?.includes('text/csv')) {
      return res.status(502).json({ error: 'Cannot access Google Sheets. Grant Viewer access to the service account, or enable link sharing if the data can be shared.' });
    }
    return res.status(200).json({ csv: await response.text() });
  } catch (error) {
    console.error('Sync itinerary gagal:', error.name);
    return res.status(502).json({ error: 'Could not read Google Sheets. Check sheet permissions and Vercel configuration.' });
  }
};
