const crypto = require("crypto");

function getSecret() {
  return process.env.SESSION_SECRET || "shah-baba-dev-secret";
}

function signToken(payload) {
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = crypto.createHmac("sha256", getSecret()).update(body).digest("base64url");
  return `${body}.${sig}`;
}

function verifyToken(token) {
  if (!token || !token.includes(".")) return null;
  const [body, sig] = token.split(".");
  const expected = crypto.createHmac("sha256", getSecret()).update(body).digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
    if (!payload.exp || Date.now() > payload.exp) return null;
    return payload;
  } catch {
    return null;
  }
}

function readBearer(req) {
  const header = req.headers.authorization || req.headers.Authorization || "";
  return header.startsWith("Bearer ") ? header.slice(7) : "";
}

function requireOwner(req) {
  return verifyToken(readBearer(req));
}

function credentialsMatch(email, password) {
  const ownerEmail = (process.env.OWNER_EMAIL || "").trim().toLowerCase();
  const ownerPassword = process.env.OWNER_PASSWORD || "";
  return Boolean(ownerEmail && ownerPassword && email === ownerEmail && password === ownerPassword);
}

module.exports = { signToken, verifyToken, requireOwner, credentialsMatch };
