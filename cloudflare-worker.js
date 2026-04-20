/**
 * Cloudflare Worker — Anthropic API Proxy for CLM Textbook Chatbot
 * ================================================================
 * This worker sits between the static textbook page and the
 * Anthropic API. It receives requests from your GitHub Pages site,
 * forwards them to api.anthropic.com with the API key, and returns
 * the response with CORS headers so the browser accepts it.
 *
 * DEPLOY INSTRUCTIONS (free, ~3 minutes):
 * ----------------------------------------
 * 1. Go to https://workers.cloudflare.com and sign up (free tier)
 * 2. Click "Create a Worker"
 * 3. Replace ALL the default code with everything below this comment
 * 4. Click "Deploy"
 * 5. Copy your worker URL (e.g. https://clm-proxy.yourname.workers.dev)
 * 6. Paste that URL into the chatbot setup panel in the textbook
 *
 * SECURITY NOTE:
 * The API key is sent in the X-Api-Key header from the browser
 * and forwarded server-side. The worker never stores it.
 * Only you know your API key — it is held in your browser's
 * localStorage and transmitted only to this worker you control.
 */

export default {
  async fetch(request) {

    /* Handle CORS preflight */
    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders() });
    }

    /* Only accept POST */
    if (request.method !== 'POST') {
      return new Response('Method not allowed', { status: 405, headers: corsHeaders() });
    }

    /* Read the API key from the custom header sent by the page */
    const apiKey = request.headers.get('X-Api-Key');
    if (!apiKey) {
      return new Response(
        JSON.stringify({ error: { message: 'Missing X-Api-Key header' } }),
        { status: 400, headers: { 'Content-Type': 'application/json', ...corsHeaders() } }
      );
    }

    /* Read the request body (the messages payload) */
    const body = await request.text();

    /* Forward to Anthropic */
    const anthropicResponse = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body,
    });

    /* Return the response with CORS headers added */
    const responseData = await anthropicResponse.text();
    return new Response(responseData, {
      status: anthropicResponse.status,
      headers: {
        'Content-Type': 'application/json',
        ...corsHeaders(),
      },
    });
  },
};

/**
 * CORS headers — allows requests from any origin (including your
 * GitHub Pages URL). You can restrict to your specific domain:
 *   'Access-Control-Allow-Origin': 'https://yourusername.github.io'
 */
function corsHeaders() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, X-Api-Key',
  };
}
