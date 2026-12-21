const SUPABASE_URL = "https://mttvwlsnoukhxeqwzqms.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_SSnWiOTVmQfltdQ6esu_rg_cx1r6h6m";
const EMAIL_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzGMIcQoGhRIzkwWGpivVco15d0RCAlo0MYzbFQx7ftwY4Vyc84J5o6zmpoETvH83BDXg/exec";
const SITE_ORIGIN = "https://roya.baaaaato.workers.dev";
const ALLOWED_ORIGINS = new Set([SITE_ORIGIN, "https://maged-portfolio.baaaaato.workers.dev"]);

function json(data, status = 200, origin = SITE_ORIGIN) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "access-control-allow-origin": origin,
      "access-control-allow-methods": "POST, OPTIONS",
      "access-control-allow-headers": "authorization, content-type",
      "cache-control": "no-store",
      "vary": "Origin"
    }
  });
}

async function supabaseGet(path, accessToken) {
  const response = await fetch(SUPABASE_URL + path, {
    headers: {
      apikey: SUPABASE_ANON_KEY,
      authorization: "Bearer " + accessToken,
      accept: "application/json"
    }
  });
  const body = await response.json().catch(() => null);
  if (!response.ok) throw new Error("Supabase authorization/data check failed (" + response.status + ").");
  return body;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get("Origin") || SITE_ORIGIN;

    if (url.pathname !== "/api/email") return env.ASSETS.fetch(request);
    if (!ALLOWED_ORIGINS.has(origin)) return json({ success: false, error: "Origin not allowed." }, 403, origin);
    if (request.method === "OPTIONS") return json({ success: true });
    if (request.method !== "POST") return json({ success: false, error: "Method not allowed." }, 405);
    if (!env.ROYA_WEBHOOK_SECRET) return json({ success: false, error: "Email service is not configured." }, 503);

    try {
      const authorization = request.headers.get("Authorization") || "";
      const accessToken = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
      if (!accessToken) return json({ success: false, error: "Authentication required." }, 401);

      const input = await request.json();
      const event = String(input.event || "");
      const requestId = String(input.requestId || "");
      if (!requestId || !["request_received", "processing", "completed", "delivered"].includes(event)) {
        return json({ success: false, error: "Invalid event or request." }, 400);
      }

      const user = await supabaseGet("/auth/v1/user", accessToken);
      if (!user?.id || !user?.email) return json({ success: false, error: "Invalid session." }, 401);

      const requestRows = await supabaseGet(
        "/rest/v1/client_requests?id=eq." + encodeURIComponent(requestId) +
        "&select=id,user_id,title,status,delivery_message,delivery_links&limit=1",
        accessToken
      );
      const clientRequest = Array.isArray(requestRows) ? requestRows[0] : null;
      if (!clientRequest) return json({ success: false, error: "Request not found or access denied." }, 404);

      let recipient = "";
      let clientName = "عميلنا العزيز";

      if (event === "request_received") {
        if (clientRequest.user_id !== user.id) return json({ success: false, error: "Not your request." }, 403);
        recipient = user.email;
        const profiles = await supabaseGet(
          "/rest/v1/client_profiles?user_id=eq." + encodeURIComponent(user.id) + "&select=full_name&limit=1",
          accessToken
        );
        clientName = profiles?.[0]?.full_name || clientName;
      } else {
        const admins = await supabaseGet(
          "/rest/v1/admin_users?user_id=eq." + encodeURIComponent(user.id) + "&select=user_id&limit=1",
          accessToken
        );
        if (!Array.isArray(admins) || !admins.length) return json({ success: false, error: "Administrator access required." }, 403);

        const profiles = await supabaseGet(
          "/rest/v1/client_profiles?user_id=eq." + encodeURIComponent(clientRequest.user_id) +
          "&select=email,full_name&limit=1",
          accessToken
        );
        recipient = profiles?.[0]?.email || "";
        clientName = profiles?.[0]?.full_name || clientName;
        if (!recipient) return json({ success: false, error: "Client email is unavailable." }, 422);
        if (event === "processing" && !["in_progress", "processing"].includes(clientRequest.status)) {
          return json({ success: false, error: "Request is not in a processing state." }, 409);
        }
        if ((event === "completed" || event === "delivered") && clientRequest.status !== "completed") {
          return json({ success: false, error: "Request is not completed." }, 409);
        }
      }

      const deliveryLinks = Array.isArray(clientRequest.delivery_links)
        ? clientRequest.delivery_links.map((item) => typeof item === "string" ? { url: item, label: "رابط التسليم" } : item)
        : [];

      const emailResponse = await fetch(EMAIL_SCRIPT_URL, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          secret: env.ROYA_WEBHOOK_SECRET,
          event,
          recipient,
          clientName,
          requestTitle: clientRequest.title || "طلبك",
          requestUrl: SITE_ORIGIN,
          deliveryMessage: clientRequest.delivery_message || "",
          deliveryLinks
        }),
        redirect: "follow"
      });
      const result = await emailResponse.json().catch(() => null);
      if (!emailResponse.ok || !result?.success) {
        return json({ success: false, error: result?.error || "Email provider rejected the request." }, 502);
      }
      return json({ success: true });
    } catch (error) {
      return json({ success: false, error: error?.message || "Email notification failed." }, 500);
    }
  }
};
