const ALLOWED_ORIGIN = "https://brsinfo.github.io";
const MODEL = "gemini-3.5-flash-lite";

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
    headers: { "Content-Type": "application/json; charset=utf-8", ...corsHeaders(origin) }
  });
}
async function askGemini(prompt, env, withSearch = false) {
  const payload = {
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    generationConfig: { maxOutputTokens: 1400, temperature: 0.3 }
  };
  if (withSearch) payload.tools = [{ google_search: {} }];
  let response;
  let data = {};
  const retryableStatuses = [408, 429, 500, 502, 503, 504];
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
          body: JSON.stringify(payload),
          signal: AbortSignal.timeout(55000)
        }
      );
      data = await response.json().catch(() => ({}));
      if (response.ok) break;
      if (!retryableStatuses.includes(response.status) || attempt === 2) {
        throw new Error(data?.error?.message || `Gemini API error ${response.status}`);
      }
      const retryAfter = Number(response.headers.get("Retry-After"));
      const exponentialDelay = 1000 * (2 ** attempt);
      const waitMs = Number.isFinite(retryAfter) && retryAfter > 0
        ? Math.min(retryAfter * 1000, 8000)
        : exponentialDelay;
      await new Promise(resolve => setTimeout(resolve, waitMs));
    } catch (error) {
      if (attempt === 2 || !/fetch failed|network|timeout/i.test(error?.message || "")) throw error;
      await new Promise(resolve => setTimeout(resolve, 1000 * (2 ** attempt)));
    }
  }
  if (!response?.ok) throw new Error(data?.error?.message || "Gemini request failed after retries.");
  const answer = (data?.candidates?.[0]?.content?.parts || []).map(part => part.text || "").join("\n").trim();
  if (!answer) throw new Error("Gemini returned an empty answer.");
  return { answer, grounding: data?.candidates?.[0]?.groundingMetadata || null };
}
async function makeDailyReport(env, scheduledTime) {
  if (!env.GEMINI_API_KEY) throw new Error("GEMINI_API_KEY secret is missing.");
  if (!(env.REPORTS || env.BRS_REPORTS)) throw new Error("REPORTS KV binding is missing.");
  const prompt = `You are the opportunity-planning analyst for B.R.S Info Business AI, a zero-budget digital-product project based in India.
Important: You do NOT have live web search in this request. Do not claim that you visited marketplaces, checked current listings, read reviews, verified demand, or confirmed current prices. Do not invent URLs, sources, sales figures, ratings, dates, or competitor prices.
Find ONE plausible digital spreadsheet/template or simple digital service opportunity a beginner could create and deliver online. Treat it strictly as an unverified opportunity hypothesis, not proven market demand.
Return:
1. Date of report and a clear label: "Opportunity hypothesis — live market evidence not yet checked".
2. Buyer problem and likely audience (mark assumptions).
3. Why the idea may be useful, without claiming verified demand.
4. Three exact search queries the human research process should run on marketplaces/search engines.
5. What evidence to collect: active buyer requests, recent reviews, repeated pain points, and seller price ranges.
6. A small original MVP feature list.
7. A cautious test-price hypothesis in INR, clearly not a verified market price.
8. Suitable channels to investigate and India seller/payment eligibility checks.
9. Three next actions, prioritizing evidence validation before product creation.
Never log in, scrape restricted pages, bypass access controls, copy competitor products, publish listings, contact customers, submit proposals, or spend money. If uncertain, state that clearly.`;
  // Search grounding is unavailable to this project's current Gemini 3 free-tier setup.
  // Keep this request text-only and label all market ideas as unverified hypotheses.
  const result = await askGemini(prompt, env, false);
  const record = {
    generated_at: new Date(scheduledTime || Date.now()).toISOString(),
    report: result.answer,
    grounding: result.grounding
  };
  const day = record.generated_at.slice(0, 10);
  await (env.REPORTS || env.BRS_REPORTS).put(`daily-report:${day}`, JSON.stringify(record), { expirationTtl: 7776000 });
  await (env.REPORTS || env.BRS_REPORTS).put("latest-report", JSON.stringify(record), { expirationTtl: 7776000 });
  return record;
}
export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: corsHeaders(origin) });
    const url = new URL(request.url);
    if (request.method === "GET" && url.pathname === "/") {
      return new Response("B.R.S Info Business AI Worker is running.", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
    }
    if (request.method === "GET" && url.pathname === "/api/report") {
      if (!(env.REPORTS || env.BRS_REPORTS)) return json({ error: "REPORTS KV binding is not configured." }, 503, origin);
      const report = await (env.REPORTS || env.BRS_REPORTS).get("latest-report");
      return report
        ? new Response(report, { headers: { "Content-Type": "application/json; charset=utf-8", ...corsHeaders(origin) } })
        : json({ message: "No report has been saved yet." }, 404, origin);
    }
    if (request.method === "GET" && url.pathname === "/api/status") {
      const store = env.REPORTS || env.BRS_REPORTS;
      if (!store) return json({
        ok: false,
        kv_configured: false,
        gemini_key_configured: !!env.GEMINI_API_KEY,
        report_available: false,
        diagnostic: "Cloudflare KV binding REPORTS is missing from the deployed Worker."
      }, 200, origin);
      const [latest, lastError] = await Promise.all([
        store.get("latest-report"),
        store.get("latest-error")
      ]);
      let reportMeta = null;
      let errorMeta = null;
      try {
        if (latest) {
          const parsed = JSON.parse(latest);
          reportMeta = { generated_at: parsed.generated_at || null, has_report: !!parsed.report };
        }
        if (lastError) {
          const parsedError = JSON.parse(lastError);
          errorMeta = { at: parsedError.at || null, error: parsedError.error || "Unknown scheduled-task error" };
        }
      } catch {
        return json({ ok: false, kv_configured: true, status_error: "Stored status data could not be parsed." }, 500, origin);
      }
      return json({
        ok: !!reportMeta,
        kv_configured: true,
        gemini_key_configured: !!env.GEMINI_API_KEY,
        report_available: !!reportMeta,
        latest_report: reportMeta,
        last_scheduled_error: errorMeta
      }, 200, origin);
    }
    if (request.method !== "POST" || url.pathname !== "/api/ask") return json({ error: "Not found" }, 404, origin);
    if (origin && origin !== ALLOWED_ORIGIN) return json({ error: "Origin not allowed" }, 403, origin);
    if (!env.GEMINI_API_KEY) return json({ error: "GEMINI_API_KEY secret is missing." }, 500, origin);
    let body;
    try { body = await request.json(); }
    catch { return json({ error: "Request body must be valid JSON." }, 400, origin); }
    const prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";
    if (!prompt) return json({ error: "Please enter a question." }, 400, origin);
    if (prompt.length > 5000) return json({ error: "Please keep the question under 5,000 characters." }, 413, origin);
    try {
      const result = await askGemini(prompt, env, false);
      return json({ answer: result.answer }, 200, origin);
    } catch (error) {
      return json({ error: error?.message || "Gemini request failed." }, 502, origin);
    }
  },
  async scheduled(controller, env, ctx) {
    ctx.waitUntil((async () => {
      try {
        const report = await makeDailyReport(env, controller.scheduledTime);
        // Clear any previous scheduled error only after a new report is saved successfully.
        if (env.REPORTS || env.BRS_REPORTS) {
          await (env.REPORTS || env.BRS_REPORTS).delete("latest-error");
        }
        console.log("BRS daily report saved:", report.generated_at);
      } catch (error) {
        console.error("BRS daily research failed:", error?.message || error);
        if ((env.REPORTS || env.BRS_REPORTS)) {
          await (env.REPORTS || env.BRS_REPORTS).put("latest-error", JSON.stringify({
            at: new Date().toISOString(),
            error: error?.message || "Unknown error"
          }), { expirationTtl: 1209600 });
        }
      }
    })());
  }
};
