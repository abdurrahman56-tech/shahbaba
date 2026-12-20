const { loadEnv } = require("./env");
const { readJson, send } = require("./http");
const { signToken, requireOwner, credentialsMatch } = require("./auth");
const { getSupabaseAdmin, isDatabaseReady } = require("./supabase");

loadEnv();

async function handleConfig(req, res) {
  if (req.method !== "GET") return send(res, 405, { error: "Method not allowed" });
  send(res, 200, {
    databaseReady: isDatabaseReady(),
    loginReady: Boolean(process.env.OWNER_EMAIL && process.env.OWNER_PASSWORD)
  });
}

async function handleLogin(req, res) {
  if (req.method !== "POST") return send(res, 405, { error: "Method not allowed" });
  try {
    const body = await readJson(req);
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    if (!credentialsMatch(email, password)) {
      return send(res, 401, { error: "Invalid email or password." });
    }
    const token = signToken({
      email,
      role: "owner",
      exp: Date.now() + 1000 * 60 * 60 * 12
    });
    send(res, 200, { token, email });
  } catch {
    send(res, 400, { error: "Could not read login details." });
  }
}

async function handleServices(req, res) {
  const supabase = getSupabaseAdmin();

  if (req.method === "GET") {
    if (!supabase) return send(res, 200, { services: [], databaseReady: false });
    const { data, error } = await supabase
      .from("services")
      .select("id, title, description, category, image_url, created_at")
      .order("created_at", { ascending: true });
    if (error) return send(res, 500, { error: error.message });
    return send(res, 200, { services: data || [], databaseReady: true });
  }

  if (req.method !== "POST") return send(res, 405, { error: "Method not allowed" });

  const owner = requireOwner(req);
  if (!owner) return send(res, 401, { error: "Please log in as the owner first." });
  if (!supabase) {
    return send(res, 503, { error: "Database is not connected yet. Add Supabase keys in Vercel." });
  }

  try {
    const body = await readJson(req);
    const title = String(body.title || "").trim();
    const description = String(body.description || "").trim();
    const category = String(body.category || "more").trim() || "more";
    const imageBase64 = String(body.imageBase64 || "");
    const imageType = String(body.imageType || "image/jpeg");

    if (!title || !description) {
      return send(res, 400, { error: "Please enter service name and description." });
    }
    if (!imageBase64) {
      return send(res, 400, { error: "Please upload a photo for this service." });
    }

    const buffer = Buffer.from(imageBase64, "base64");
    if (!buffer.length || buffer.length > 3.5 * 1024 * 1024) {
      return send(res, 400, { error: "Please upload a photo smaller than 3.5 MB." });
    }

    const ext = imageType.includes("png") ? "png" : imageType.includes("webp") ? "webp" : "jpg";
    const filePath = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
    const upload = await supabase.storage.from("service-images").upload(filePath, buffer, {
      contentType: imageType,
      upsert: false
    });
    if (upload.error) return send(res, 500, { error: upload.error.message });

    const { data: publicUrl } = supabase.storage.from("service-images").getPublicUrl(filePath);
    const insert = await supabase
      .from("services")
      .insert({
        title,
        description,
        category,
        image_url: publicUrl.publicUrl
      })
      .select("id, title, description, category, image_url, created_at")
      .single();

    if (insert.error) return send(res, 500, { error: insert.error.message });
    send(res, 201, { service: insert.data });
  } catch (error) {
    send(res, 400, { error: error.message || "Could not add the service." });
  }
}

module.exports = { handleConfig, handleLogin, handleServices };
