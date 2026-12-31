const { timingSafeEqual } = require('node:crypto');
const { setTimeout: delay } = require('node:timers/promises');

module.exports = async function handler(req, res) {
    res.setHeader('Cache-Control', 'no-store');
    if (req.method !== 'GET') {
        res.setHeader('Allow', 'GET');
        return res.status(405).json({ ok: false, error: 'Method not allowed' });
    }

    const { CRON_SECRET, SUPABASE_URL, SUPABASE_ANON_KEY } = process.env;
    const actual = Buffer.from(req.headers.authorization || '');
    const expected = Buffer.from(`Bearer ${CRON_SECRET}`);
    if (!CRON_SECRET || actual.length !== expected.length || !timingSafeEqual(actual, expected)) {
        return res.status(401).json({ ok: false, error: 'Unauthorized' });
    }
    if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
        console.error('[supabase-keepalive] Missing environment variables');
        return res.status(500).json({ ok: false, error: 'Missing configuration' });
    }

    // Read real database rows; a request to the static site does not query Supabase.
    const queries = ['site_content?select=section_key&limit=1', 'portfolio_projects?select=id&limit=1'];
    for (let attempt = 1; attempt <= 3; attempt++) {
        try {
            await Promise.all(queries.map(async (query) => {
                const url = new URL(`/rest/v1/${query}`, SUPABASE_URL);
                const response = await fetch(url, {
                    headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` },
                    cache: 'no-store',
                    signal: AbortSignal.timeout(10000)
                });
                if (!response.ok) {
                    await response.body?.cancel();
                    throw new Error(`Supabase HTTP ${response.status}`);
                }
                const rows = await response.json();
                if (!Array.isArray(rows)) throw new Error('Unexpected Supabase response');
            }));
            const checkedAt = new Date().toISOString();
            console.info('[supabase-keepalive] Success', { checkedAt, attempt, queries: queries.length });
            return res.status(200).json({ ok: true, checkedAt, queries: queries.length });
        } catch (error) {
            console.error('[supabase-keepalive] Query failed', { attempt, message: error.message });
            if (attempt < 3) await delay(1000 * attempt);
        }
    }
    return res.status(502).json({ ok: false, error: 'Supabase health check failed' });
};
