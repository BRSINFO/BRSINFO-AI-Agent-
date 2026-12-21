
const ALLOWED_ORIGIN = "https://brsinfo.github.io";

function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin": origin === ALLOWED_ORIGIN ? origin : ALLOWED_ORIGIN,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin"
  };
}

function json(data, status, origin) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...corsHeaders(origin)
    }
  });
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: corsHeaders(origin)
      });
    }

    const url = new URL(request.url);

    if (request.method === "GET" && url.pathname === "/") {
      return new Response(
        "B.R.S Info Business AI Worker is running.",
        { headers: { "Content-Type": "text/plain; charset=utf-8" } }
      );
    }

    if (request.method !== "POST" || url.pathname !== "/api/ask") {
      return json({ error: "Not found" }, 404, origin);
    }

    if (origin && origin !== ALLOWED_ORIGIN) {
      return json({ error: "Origin not allowed" }, 403, origin);
    }

    if (!env.GEMINI_API_KEY) {
      return json({ error: "GEMINI_API_KEY secret is missing." }, 500, origin);
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return json({ error: "Request body must be valid JSON." }, 400, origin);
    }

    const prompt = typeof body.prompt === "string"
      ? body.prompt.trim()
      : "";

    if (!prompt) {
      return json({ error: "Please enter a question." }, 400, origin);
    }

    if (prompt.length > 5000) {
      return json({ error: "Please keep the question under 5,000 characters." }, 413, origin);
    }

    let upstream;

    try {
      upstream = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": env.GEMINI_API_KEY
          },
          body: JSON.stringify({
            contents: [
              {
                role: "user",
                parts: [{ text: prompt }]
              }
            ],
            generationConfig: {
              maxOutputTokens: 800,
              temperature: 0.4
            }
          }),
          signal: AbortSignal.timeout(25000)
        }
      );
    } catch (error) {
      return json({
        error: "Gemini connection or timeout error: " +
          (error?.message || "Please try again.")
      }, 502, origin);
    }

    const result = await upstream.json().catch(() => ({}));

    if (!upstream.ok) {
      return json({
        error: result?.error?.message || "Gemini request failed.",
        provider_status: upstream.status
      }, 502, origin);
    }

    const answer = (
      result?.candidates?.[0]?.content?.parts || []
    ).map(part => part.text || "").join("\n").trim();

    if (!answer) {
      return json({
        error: "Gemini returned an empty response."
      }, 502, origin);
    }

    return json({ answer }, 200, origin);
  }
};
