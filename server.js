import express from "express";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT || 3000);
const TOKEN = process.env.SUPERHERO_API_TOKEN;
const API_BASE = "https://superheroapi.com/api";
const cache = new Map();
const CACHE_TTL_MS = 10 * 60 * 1000;
const CATALOG_URLS = [
  "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/all.json",
  "https://akabab.github.io/superhero-api/api/all.json"
];
let catalogCache = null;
let catalogExpiresAt = 0;
let catalogPromise = null;

app.disable("x-powered-by");
app.use(helmet({
  contentSecurityPolicy: false // The app currently uses inline CSS/JS.
}));
app.use(express.json({ limit: "20kb" }));

app.use("/api", rateLimit({
  windowMs: 60 * 1000,
  limit: 60,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { error: "Muitas consultas. Aguarde um minuto e tente novamente." }
}));

function cacheGet(key) {
  const item = cache.get(key);
  if (!item) return null;
  if (Date.now() > item.expiresAt) {
    cache.delete(key);
    return null;
  }
  return item.value;
}
function cacheSet(key, value) {
  cache.set(key, { value, expiresAt: Date.now() + CACHE_TTL_MS });
}

async function getFullCatalog() {
  if (catalogCache && Date.now() < catalogExpiresAt) return catalogCache;
  if (catalogPromise) return catalogPromise;
  catalogPromise = (async () => {
    let lastError;
    for (const url of CATALOG_URLS) {
      try {
        const response = await fetch(url, { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(20000) });
        if (!response.ok) throw new Error(`Catálogo externo respondeu ${response.status}`);
        const data = await response.json();
        if (!Array.isArray(data) || data.length < 731) throw new Error("Catálogo incompleto: eram esperados pelo menos 731 personagens.");
        catalogCache = data;
        catalogExpiresAt = Date.now() + 24 * 60 * 60 * 1000;
        return data;
      } catch (error) { lastError = error; }
    }
    throw lastError || new Error("Catálogo indisponível.");
  })();
  try { return await catalogPromise; }
  finally { catalogPromise = null; }
}

function apiError(data) {
  return data && (data.response === "error" || data.error);
}
async function superheroRequest(path) {
  const url = `${API_BASE}/${encodeURIComponent(TOKEN)}/${path}`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 9000);
  try {
    const response = await fetch(url, {
      method: "GET",
      headers: { "Accept": "application/json" },
      signal: controller.signal
    });
    if (!response.ok) {
      const error = new Error(`Upstream status ${response.status}`);
      error.status = response.status;
      throw error;
    }
    const data = await response.json();
    if (apiError(data)) {
      const error = new Error("A SuperHero API retornou um erro.");
      error.status = 502;
      throw error;
    }
    return data;
  } finally {
    clearTimeout(timeout);
  }
}

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, tokenConfigured: Boolean(TOKEN) });
});

app.get("/api/characters/catalog", async (_req, res) => {
  try {
    const all = await getFullCatalog();
    const characters = all.map(c => ({
      id: String(c.id), name: c.name, slug: c.slug || null, publisher: c.biography?.publisher || null,
      alignment: c.biography?.alignment || "neutral", powerstats: c.powerstats || {},
      biography: c.biography || {}, work: c.work || {}, connections: c.connections || {},
      image: c.images?.md || c.images?.sm || c.image?.url || null
    }));
    res.set("Cache-Control", "public, max-age=3600");
    res.json({ count: characters.length, source: "akabab/superhero-api", characters });
  } catch (error) {
    res.status(502).json({ error: "Não foi possível carregar a base completa de personagens. Verifique a conexão do servidor." });
  }
});

app.get("/api/characters/search", async (req, res) => {
  if (!TOKEN) return res.status(503).json({ error: "Token da SuperHero API não configurado no servidor." });
  const q = String(req.query.q || "").trim();
  if (q.length < 2 || q.length > 60) {
    return res.status(400).json({ error: "Informe um nome entre 2 e 60 caracteres." });
  }
  const key = `search:${q.toLowerCase()}`;
  const cached = cacheGet(key);
  if (cached) return res.json(cached);

  try {
    const data = await superheroRequest(`search/${encodeURIComponent(q)}`);
    const payload = {
      response: data.response,
      "results-for": data["results-for"] || q,
      results: Array.isArray(data.results) ? data.results.map(c => ({
        id: c.id,
        name: c.name,
        image: c.image?.url || null,
        publisher: c.biography?.publisher || null,
        alignment: c.biography?.alignment || null,
        powerstats: c.powerstats || {}
      })) : []
    };
    cacheSet(key, payload);
    res.json(payload);
  } catch (error) {
    res.status(error.status || 502).json({
      error: error.name === "AbortError" ? "A SuperHero API demorou para responder." : "Não foi possível consultar a SuperHero API."
    });
  }
});

app.get("/api/characters/:id/image", async (req, res) => {
  const id = String(req.params.id);
  if (!/^[0-9]{1,6}$/.test(id)) return res.status(400).end();
  try {
    const all = await getFullCatalog();
    const character = all.find(c => String(c.id) === id);
    const imageUrl = character?.images?.md || character?.images?.sm || character?.image?.url;
    if (!imageUrl || !/^https?:\/\//i.test(imageUrl)) return res.status(404).end();
    const imageResponse = await fetch(imageUrl.replace(/^http:\/\//i, "https://"), { signal: AbortSignal.timeout(15000) });
    if (!imageResponse.ok) return res.status(502).end();
    res.set("Cache-Control", "public, max-age=86400");
    res.set("Content-Type", imageResponse.headers.get("content-type") || "image/jpeg");
    res.send(Buffer.from(await imageResponse.arrayBuffer()));
  } catch { res.status(502).end(); }
});

app.get("/api/characters/:id", async (req, res) => {
  const id = String(req.params.id);
  if (!/^[0-9]{1,6}$/.test(id)) return res.status(400).json({ error: "ID de personagem inválido." });
  try {
    const all = await getFullCatalog();
    const c = all.find(item => String(item.id) === id);
    if (!c) return res.status(404).json({ error: "Personagem não encontrado no catálogo." });
    res.set("Cache-Control", "public, max-age=3600");
    res.json({ ...c, image: { url: c.images?.md || c.images?.sm || c.image?.url || null } });
  } catch {
    res.status(502).json({ error: "Não foi possível consultar o catálogo completo." });
  }
});

app.use(express.static("public"));
app.get("*", (_req, res) => res.sendFile(new URL("./public/index.html", import.meta.url).pathname));

app.listen(PORT, () => {
  console.log(`WHO ARE YOU? disponível em http://localhost:${PORT}`);
  if (!TOKEN) console.warn("SUPERHERO_API_TOKEN não configurado. Configure o arquivo .env.");
});
