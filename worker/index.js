/**
 * Cloudflare Worker opcional para persistencia remota en D1 SQLite.
 */
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/progress' && request.method === 'GET') {
      const { results } = await env.DB.prepare(
        'SELECT * FROM player_progress ORDER BY updated_at DESC LIMIT 10'
      ).all();
      return Response.json(results);
    }
    if (url.pathname === '/api/progress' && request.method === 'POST') {
      const body = await request.json();
      await env.DB.prepare(
        `INSERT INTO player_progress (id, amber_count, chaquira_count, totumo_completed, best_time_ms, updated_at)
         VALUES (?1, ?2, ?3, ?4, ?5, ?6)
         ON CONFLICT(id) DO UPDATE SET
           amber_count = excluded.amber_count,
           chaquira_count = excluded.chaquira_count,
           totumo_completed = excluded.totumo_completed,
           best_time_ms = MIN(COALESCE(player_progress.best_time_ms, excluded.best_time_ms), excluded.best_time_ms),
           updated_at = excluded.updated_at`
      ).bind(
        body.id || 'default_slot',
        body.amberCount || 0,
        body.chaquiraCount || 0,
        body.totumoCompleted ? 1 : 0,
        body.bestTimeMs ?? null,
        new Date().toISOString()
      ).run();
      return Response.json({ ok: true });
    }
    return new Response('Not Found', { status: 404 });
  }
};
