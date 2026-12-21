const SUPABASE_URL = "https://mttvwlsnoukhxeqwzqms.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_SSnWiOTVmQfltdQ6esu_rg_cx1r6h6m";
const SITE_ORIGIN = "https://roya.baaaaato.workers.dev";
const ALLOWED_ORIGINS = new Set([SITE_ORIGIN, "https://maged-portfolio.baaaaato.workers.dev"]);
const REPLY_TO_EMAIL = "baaaaato@gmail.com";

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

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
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

function buildEmail(event, clientName, requestTitle, requestUrl, deliveryMessage, deliveryLinks) {
  const name = escapeHtml(clientName || "عميلنا العزيز");
  const title = escapeHtml(requestTitle || "طلبك");
  const safeMessage = escapeHtml(deliveryMessage || "").replace(/\n/g, "<br>");
  const labels = {
    request_received: {
      subject: "استلمنا طلبك — فريق RO'YA",
      heading: "وصلنا طلبك بنجاح",
      intro: "شكراً لثقتك في RO'YA. استلمنا طلبك وسيتواصل معك فريقنا لمراجعته."
    },
    processing: {
      subject: "بدأنا العمل على مشروعك — فريق RO'YA",
      heading: "مشروعك قيد التنفيذ",
      intro: "نود إبلاغك بأن فريق RO'YA بدأ العمل على مشروعك."
    },
    completed: {
      subject: "اكتمل مشروعك — فريق RO'YA",
      heading: "اكتمل العمل على مشروعك",
      intro: "يسعدنا إبلاغك بأن مشروعك اكتمل، ونعمل على تجهيز التسليم."
    },
    delivered: {
      subject: "تم تسليم مشروعك — فريق RO'YA",
      heading: "مشروعك جاهز للاستلام",
      intro: "تم تسليم مشروعك. تجد أدناه رسالة التسليم والروابط المتاحة."
    }
  };
  const copy = labels[event];
  const linksHtml = deliveryLinks.length
    ? '<ul style="padding-right:20px">' + deliveryLinks.map((item) => {
        const url = String(item?.url || "");
        if (!/^https:\/\//i.test(url)) return "";
        return '<li style="margin:8px 0"><a href="' + escapeHtml(url) + '" style="color:#b99a58">' +
          escapeHtml(item?.label || "رابط التسليم") + '</a></li>';
      }).join("") + "</ul>"
    : "";
  const messageHtml = safeMessage ? '<p style="line-height:1.9">' + safeMessage + "</p>" : "";
  const html = '<div dir="rtl" style="font-family:Arial,sans-serif;background:#101010;color:#f5f1e8;padding:32px;line-height:1.8">' +
    '<div style="max-width:620px;margin:auto;background:#191919;border:1px solid #39332a;border-radius:16px;padding:30px">' +
    '<div style="color:#c8a96b;font-size:13px;letter-spacing:2px">RO\'YA STUDIO</div>' +
    '<h2 style="color:#e0c58b;margin:18px 0">' + copy.heading + '</h2>' +
    '<p>مرحباً ' + name + '،</p><p>' + copy.intro + '</p>' +
    '<div style="background:#222;padding:16px;border-radius:10px;margin:22px 0"><strong>المشروع:</strong> ' + title + '</div>' +
    messageHtml + linksHtml +
    '<p><a href="' + escapeHtml(requestUrl) + '" style="display:inline-block;background:#c8a96b;color:#111;text-decoration:none;padding:11px 20px;border-radius:8px">زيارة مساحة العميل</a></p>' +
    '<p style="color:#aaa;font-size:13px;margin-top:28px">مع التقدير،<br>فريق RO\'YA</p></div></div>';
  return { subject: copy.subject, html };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get("Origin") || SITE_ORIGIN;

    // Keep the legacy hostname available, but send normal browser navigation to RO'YA.
    if (url.hostname === "maged-portfolio.baaaaato.workers.dev" &&
        (request.method === "GET" || request.method === "HEAD")) {
      return Response.redirect("https://roya.baaaaato.workers.dev" + url.pathname + url.search, 302);
    }

    if (url.pathname !== "/api/email") return env.ASSETS.fetch(request);
    if (!ALLOWED_ORIGINS.has(origin)) return json({ success: false, error: "Origin not allowed." }, 403, origin);
    if (request.method === "OPTIONS") return json({ success: true });
    if (request.method !== "POST") return json({ success: false, error: "Method not allowed." }, 405);
    if (!env.RESEND_API_KEY) return json({ success: false, error: "Email service is not configured. Add RESEND_API_KEY in Cloudflare." }, 503);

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
      const email = buildEmail(
        event, clientName, clientRequest.title || "طلبك", SITE_ORIGIN,
        clientRequest.delivery_message || "", deliveryLinks
      );
      const from = env.RESEND_FROM_EMAIL || "RO'YA Team <onboarding@resend.dev>";

      const emailResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "authorization": "Bearer " + env.RESEND_API_KEY,
          "content-type": "application/json",
          "Idempotency-Key": "roya-" + event + "-" + requestId
        },
        body: JSON.stringify({
          from,
          to: [recipient],
          reply_to: REPLY_TO_EMAIL,
          subject: email.subject,
          html: email.html
        })
      });
      const result = await emailResponse.json().catch(() => null);
      if (!emailResponse.ok || !result?.id) {
        const providerError = result?.message || result?.error || "Resend rejected the email.";
        return json({ success: false, error: providerError }, 502);
      }
      return json({ success: true, emailId: result.id });
    } catch (error) {
      return json({ success: false, error: error?.message || "Email notification failed." }, 500);
    }
  }
};
