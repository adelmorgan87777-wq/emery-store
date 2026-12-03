export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const clientIP = request.headers.get("CF-Connecting-IP") || "unknown";
  const headers = {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Cache-Control": "no-store",
  };

  const actionType = url.searchParams.get("action") || "";

  // 1. تسجيل زائر فريد بالـ IP
  if (actionType === "visit") {
    const raw = await env.EMERY_KV.get("visitors_data");
    const vData = raw
      ? JSON.parse(raw)
      : { totalUnique: 0, ips: {}, daily: {} };
    const today = new Date().toISOString().slice(0, 10);
    if (!vData.daily[today]) vData.daily[today] = [];
    if (clientIP !== "unknown") {
      if (!vData.ips[clientIP]) {
        vData.ips[clientIP] = {
          firstSeen: Date.now(),
          lastSeen: Date.now(),
          count: 1,
        };
        vData.totalUnique += 1;
      } else {
        vData.ips[clientIP].lastSeen = Date.now();
        vData.ips[clientIP].count += 1;
      }
      if (!vData.daily[today].includes(clientIP))
        vData.daily[today].push(clientIP);
      await env.EMERY_KV.put("visitors_data", JSON.stringify(vData));
    }
    return new Response(
      JSON.stringify({
        totalUnique: vData.totalUnique,
        todayUnique: vData.daily[today].length,
      }),
      { headers },
    );
  }

  // 2. إدارة العملاء والحظر وتسجيل الدخول
  if (actionType === "auth" && request.method === "POST") {
    const body = await request.json();
    const email = (body.email || "").trim().toLowerCase();
    const rawUsers = await env.EMERY_KV.get("emery_users_db");
    const users = rawUsers ? JSON.parse(rawUsers) : {};

    if (body.action === "list_users") {
      return new Response(
        JSON.stringify({ ok: true, users: Object.values(users) }),
        { headers },
      );
    }
    if (body.action === "toggle_ban") {
      if (users[email]) {
        users[email].banned = Boolean(body.banned);
        await env.EMERY_KV.put("emery_users_db", JSON.stringify(users));
      }
      return new Response(JSON.stringify({ ok: true }), { headers });
    }

    const existing = users[email];
    const ipBanned = Object.values(users).some(
      (u) => u.banned && u.lastIP === clientIP && clientIP !== "unknown",
    );
    if ((existing && existing.banned) || ipBanned) {
      return new Response(
        JSON.stringify({
          ok: false,
          blocked: true,
          msg: "تم حظر هذا الحساب من إدارة الموقع ولا يمكن التسجيل مرة أخرى.",
        }),
        { status: 403, headers },
      );
    }

    if (body.action === "login") {
      if (!existing || existing.password !== body.password) {
        return new Response(
          JSON.stringify({
            ok: false,
            msg: "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
          }),
          { status: 401, headers },
        );
      }
      existing.lastIP = clientIP;
      await env.EMERY_KV.put("emery_users_db", JSON.stringify(users));
      return new Response(JSON.stringify({ ok: true, user: existing }), {
        headers,
      });
    }

    if (body.action === "register" || body.action === "social") {
      if (body.action === "register" && existing) {
        return new Response(
          JSON.stringify({
            ok: false,
            msg: "هذا البريد مسجل بالفعل، يرجى تسجيل الدخول.",
          }),
          { status: 400, headers },
        );
      }
      users[email] = existing
        ? { ...existing, name: body.name || existing.name, lastIP: clientIP }
        : {
            id: "USR_" + Date.now(),
            name: body.name || email.split("@"),
            email,
            phone: body.phone || "",
            password: body.password || "SOCIAL_AUTH",
            provider: body.provider || "email",
            banned: false,
            lastIP: clientIP,
            createdAt: Date.now(),
          };
      await env.EMERY_KV.put("emery_users_db", JSON.stringify(users));
      return new Response(JSON.stringify({ ok: true, user: users[email] }), {
        headers,
      });
    }
  }

  // 3. المزامنة العامة للمتجر
  if (request.method === "POST") {
    const body = await request.text();
    const newObj = JSON.parse(body || "{}");
    const oldRaw = await env.EMERY_KV.get("main_state");
    const oldObj = oldRaw ? JSON.parse(oldRaw) : {};
    await env.EMERY_KV.put(
      "main_state",
      JSON.stringify({ ...oldObj, ...newObj, updatedAt: Date.now() }),
    );
    return new Response(JSON.stringify({ ok: true }), { headers });
  }

  const data = await env.EMERY_KV.get("main_state");
  return new Response(data || "{}", { headers });
}
