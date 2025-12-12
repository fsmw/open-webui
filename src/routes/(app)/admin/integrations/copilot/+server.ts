import type { RequestHandler } from '@sveltejs/kit';

export const POST: RequestHandler = async ({ request }) => {
  try {
    const body = await request.json();
    const credential = body.credential;
    // In a real implementation: validate credential against Copilot metadata endpoint
    if (!credential) {
      return new Response(JSON.stringify({ ok: false, message: 'missing credential' }), { status: 400 });
    }
    // For stub: accept any non-empty value as valid
    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ ok: false, message: err?.message || String(err) }), { status: 500 });
  }
};
