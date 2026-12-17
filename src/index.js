const CATALOG_URLS = [
  "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/all.json",
  "https://akabab.github.io/superhero-api/api/all.json"
];

const CATALOG_CACHE_KEY = new Request("https://who-are-you-internal-cache.invalid/catalog-v2");
let isolateCatalog = null;
let isolateCatalogExpires = 0;

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
      ...extraHeaders
    }
  });
}

function safeImageUrl(character) {
  const value = character?.images?.md || character?.images?.sm || character?.image?.url || null;
  if (!value) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:") return null;
    return url.href;
  } catch {
    return null;
  }
}


function isValidCatalog(data) {
  if (!Array.isArray(data) || data.length < 500) return false;
  const ids = data.map((item) => String(item?.id ?? ""));
  const validIds = ids.filter((id) => /^\d+$/.test(id));
  return validIds.length === data.length && new Set(validIds).size === data.length && validIds.includes("731");
}

async function loadCatalog() {
  const now = Date.now();
  if (isolateCatalog && now < isolateCatalogExpires) return isolateCatalog;

  const cache = caches.default;
  const cached = await cache.match(CATALOG_CACHE_KEY);
  if (cached) {
    const data = await cached.json();
    if (isValidCatalog(data)) {
      isolateCatalog = data;
      isolateCatalogExpires = now + 60 * 60 * 1000;
      return data;
    }
  }

  let lastError;
  for (const url of CATALOG_URLS) {
    try {
      const response = await fetch(url, {
        headers: { accept: "application/json" },
        signal: AbortSignal.timeout(20000)
      });
      if (!response.ok) throw new Error(`Catálogo externo respondeu HTTP ${response.status}`);
      const data = await response.json();
      if (!isValidCatalog(data)) {
        throw new Error(`Catálogo inválido: ${Array.isArray(data) ? data.length : 0} registros; são necessários pelo menos 500 registros válidos, IDs únicos e o ID 731.`);
      }
      isolateCatalog = data;
      isolateCatalogExpires = now + 60 * 60 * 1000;
      const cachedResponse = new Response(JSON.stringify(data), {
        headers: {
          "content-type": "application/json; charset=utf-8",
          "cache-control": "public, max-age=86400"
        }
      });
      await cache.put(CATALOG_CACHE_KEY, cachedResponse);
      return data;
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError || new Error("Catálogo indisponível.");
}

async function getCharacter(id) {
  const all = await loadCatalog();
  return all.find((item) => String(item.id) === String(id)) || null;
}

async function handleApi(request, env) {
  const url = new URL(request.url);
  const path = url.pathname;

  if (request.method !== "GET") return json({ error: "Método não permitido." }, 405, { allow: "GET" });

  if (path === "/api/diagnostics/catalog") {
    try {
      const all = await loadCatalog();
      const ids = all.map((item) => String(item.id));
      return json({ ok: true, workerVersion: "catalog-563-compatible-v3", count: all.length, uniqueIds: new Set(ids).size, maxId: Math.max(...ids.map(Number)), includes731: ids.includes("731"), source: "akabab/superhero-api" });
    } catch (error) {
      return json({ ok: false, detail: error?.message || "Falha ao carregar catálogo." }, 502);
    }
  }

  if (path === "/api/health") {
    return json({ ok: true, platform: "cloudflare-workers", tokenConfigured: Boolean(env.SUPERHERO_API_TOKEN) });
  }

  if (path === "/api/characters/catalog") {
    try {
      const all = await loadCatalog();
      const characters = all.map((c) => ({
        id: String(c.id),
        name: c.name,
        slug: c.slug || null,
        publisher: c.biography?.publisher || null,
        alignment: c.biography?.alignment || "neutral",
        powerstats: c.powerstats || {},
        biography: c.biography || {},
        work: c.work || {},
        connections: c.connections || {},
        image: safeImageUrl(c)
      }));
      return json(
        { count: characters.length, source: "akabab/superhero-api", characters },
        200,
        { "cache-control": "public, max-age=3600, s-maxage=86400" }
      );
    } catch (error) {
      return json({ error: "Não foi possível carregar o catálogo completo. Tente novamente em instantes." }, 502);
    }
  }

  const imageMatch = path.match(/^\/api\/characters\/([0-9]{1,6})\/image$/);
  if (imageMatch) {
    try {
      const character = await getCharacter(imageMatch[1]);
      const imageUrl = safeImageUrl(character);
      if (!imageUrl) return new Response(null, { status: 404 });
      const upstream = await fetch(imageUrl, { signal: AbortSignal.timeout(15000) });
      if (!upstream.ok) return new Response(null, { status: 502 });
      const headers = new Headers();
      headers.set("content-type", upstream.headers.get("content-type") || "image/jpeg");
      headers.set("cache-control", "public, max-age=86400, s-maxage=604800");
      headers.set("x-content-type-options", "nosniff");
      return new Response(upstream.body, { status: 200, headers });
    } catch {
      return new Response(null, { status: 502 });
    }
  }

  const characterMatch = path.match(/^\/api\/characters\/([0-9]{1,6})$/);
  if (characterMatch) {
    try {
      const c = await getCharacter(characterMatch[1]);
      if (!c) return json({ error: "Personagem não encontrado no catálogo." }, 404);
      return json({
        ...c,
        image: { url: safeImageUrl(c) }
      }, 200, { "cache-control": "public, max-age=3600, s-maxage=86400" });
    } catch {
      return json({ error: "Não foi possível consultar o catálogo completo." }, 502);
    }
  }

  if (path === "/api/characters/search") {
    const query = (url.searchParams.get("q") || "").trim();
    if (query.length < 2 || query.length > 60) {
      return json({ error: "Informe um nome entre 2 e 60 caracteres." }, 400);
    }
    const token = env.SUPERHERO_API_TOKEN;
    if (!token) return json({ error: "A busca da SuperHero API não está configurada. O catálogo principal continua disponível." }, 503);

    try {
      const endpoint = `https://superheroapi.com/api/${encodeURIComponent(token)}/search/${encodeURIComponent(query)}`;
      const response = await fetch(endpoint, {
        headers: { accept: "application/json" },
        signal: AbortSignal.timeout(9000)
      });
      if (!response.ok) return json({ error: "A SuperHero API não respondeu corretamente." }, 502);
      const data = await response.json();
      if (data.response === "error" || data.error) return json({ error: "A SuperHero API retornou um erro." }, 502);
      const results = Array.isArray(data.results) ? data.results.map((c) => ({
        id: c.id,
        name: c.name,
        image: c.image?.url || null,
        publisher: c.biography?.publisher || null,
        alignment: c.biography?.alignment || null,
        powerstats: c.powerstats || {}
      })) : [];
      return json({ response: data.response, "results-for": data["results-for"] || query, results }, 200, {
        "cache-control": "public, max-age=300"
      });
    } catch {
      return json({ error: "Não foi possível consultar a SuperHero API." }, 502);
    }
  }

  return json({ error: "Rota não encontrada." }, 404);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api" || url.pathname.startsWith("/api/")) {
      return handleApi(request, env);
    }
    return env.ASSETS.fetch(request);
  }
};
