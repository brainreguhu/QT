const TOKEN_URL = "https://oauth2.googleapis.com/token";
const AUTH_URL = "https://accounts.google.com/o/oauth2/v2/auth";
const DRIVE_SCOPE = "https://www.googleapis.com/auth/drive";
const CALLBACK = "https://qt-git-main-brainreguhus-projects.vercel.app/api/drive-oauth";

function readEnv(name) {
  let value = String(process.env[name] || "").replace(/^\uFEFF/, "").trim();
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    value = value.slice(1, -1).trim();
  }
  return value.replace(/\s+/g, "");
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function sendHtml(res, status, body) {
  const page = `<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="UTF-8"><title>Google Drive 授權</title>
<style>body{font-family:"Segoe UI","Noto Sans TC","Microsoft JhengHei",sans-serif;background:#0f1419;color:#e7ecf3;padding:32px;max-width:720px;margin:0 auto;line-height:1.6}a,code,textarea{color:#93c5fd}textarea{display:block;width:100%;background:#1e293b;color:#e2e8f0;border:1px solid #475569;border-radius:8px;padding:12px;box-sizing:border-box}a.button{display:inline-block;margin-top:12px;background:#1d4ed8;color:#fff;text-decoration:none;border-radius:8px;padding:10px 16px}</style>
</head><body>${body}</body></html>`;
  res.statusCode = status;
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(page);
}

function requestCode(req) {
  const queryCode = req && req.query ? req.query.code : "";
  if (Array.isArray(queryCode) && queryCode[0]) return String(queryCode[0]);
  if (queryCode) return String(queryCode);
  const raw = typeof req.url === "string" ? req.url : "";
  try {
    const url = raw.startsWith("http://") || raw.startsWith("https://")
      ? new URL(raw)
      : new URL(raw || "/", "https://localhost");
    return url.searchParams.get("code") || "";
  } catch (_) {
    return "";
  }
}

function authLink(clientId) {
  const auth = new URL(AUTH_URL);
  auth.searchParams.set("client_id", clientId);
  auth.searchParams.set("redirect_uri", CALLBACK);
  auth.searchParams.set("response_type", "code");
  auth.searchParams.set("scope", DRIVE_SCOPE);
  auth.searchParams.set("access_type", "offline");
  auth.searchParams.set("prompt", "consent");
  return auth.toString();
}

async function handle(req, res) {
  const clientId = readEnv("GOOGLE_OAUTH_CLIENT_ID");
  const clientSecret = readEnv("GOOGLE_OAUTH_CLIENT_SECRET");
  if (!clientId || !clientSecret) {
    sendHtml(res, 500, "<h1>尚未設定 OAuth</h1><p>請先在 Vercel 新增 <code>GOOGLE_OAUTH_CLIENT_ID</code> 與 <code>GOOGLE_OAUTH_CLIENT_SECRET</code>，重新部署後再打開此頁。</p>");
    return;
  }

  const code = requestCode(req);
  if (!code) {
    const link = escapeHtml(authLink(clientId));
    sendHtml(res, 200, `<h1>Google Drive 授權</h1><p>請用檔案櫃的 Google 帳號繼續。</p><p><a class="button" href="${link}">前往 Google 授權</a></p>`);
    return;
  }

  const tokenRes = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      client_id: clientId,
      client_secret: clientSecret,
      redirect_uri: CALLBACK,
      grant_type: "authorization_code"
    })
  });
  const tokens = await tokenRes.json().catch(() => ({}));
  if (!tokenRes.ok || !tokens.refresh_token) {
    const detail = escapeHtml(tokens.error_description || tokens.error || "沒有取得授權碼。請用擁有檔案櫃的 Google 帳號再試一次。");
    sendHtml(res, 400, `<h1>授權失敗</h1><p>${detail}</p><p><a href="${escapeHtml(CALLBACK)}">回授權頁</a></p>`);
    return;
  }

  const refreshToken = escapeHtml(String(tokens.refresh_token).replace(/\s+/g, ""));
  sendHtml(res, 200, `
    <h1>授權成功</h1>
    <p>請把下面這一整行貼到 Vercel 環境變數 <code>GOOGLE_OAUTH_REFRESH_TOKEN</code>，存檔後重新部署。不要把這串貼到聊天或公開網頁。</p>
    <textarea rows="4" readonly>${refreshToken}</textarea>
    <p>貼上時不要換行。部署完成後，再回資料管理系統用 Google Drive Storage 上傳。</p>
  `);
}

module.exports = async function handler(req, res) {
  try {
    await handle(req, res);
  } catch (error) {
    if (res.headersSent || res.writableEnded) return;
    sendHtml(res, 500, `<h1>授權頁錯誤</h1><p>${escapeHtml(error && error.message ? error.message : error)}</p>`);
  }
};
