/**
 * GET /api/instagram: latest posts from @leverageyouradhd.
 *
 * INSTAGRAM_ACCESS_TOKEN  system-user token (Instagram API with Unified Login)
 */
const GRAPH = "https://graph.facebook.com/v27.0";
const USERNAME = "leverageyouradhd";
const FIELDS = "id,caption,media_type,media_url,thumbnail_url,permalink";
const POST_COUNT = 6;
const CACHE_SECONDS = 3600;

function jsonResponse(body, status, cacheControl) {
	return new Response(JSON.stringify(body), {
		status,
		headers: {
			"content-type": "application/json; charset=utf-8",
			"cache-control": cacheControl,
		},
	});
}

async function getJson(path, params, token) {
	const response = await fetch(`${GRAPH}/${path}?${new URLSearchParams(params)}`, {
		headers: { authorization: `Bearer ${token}` },
	});
	const body = await response.json().catch(() => ({}));
	if (!response.ok) {
		throw new Error(
			`${path} returned ${response.status}: ${body.error?.message || "no details"}`
		);
	}
	return body;
}

export async function onRequestGet({ request, env, waitUntil }) {
	const token = env.INSTAGRAM_ACCESS_TOKEN;
	if (!token) {
		return jsonResponse({ error: "Instagram is not configured." }, 503, "no-store");
	}

	const cache = caches.default;
	const cacheKey = new Request(new URL("/api/instagram", request.url).toString());
	const cached = await cache.match(cacheKey);
	if (cached) return cached;

	try {
		// With this token type, /me is the system user, not the Instagram account.
		const accounts = await getJson(
			"me/assigned_instagram_accounts",
			{ fields: "id,username" },
			token
		);
		const account = accounts.data?.find((item) => item.username === USERNAME);
		if (!account) throw new Error(`The token has no access to @${USERNAME}`);

		const { data = [] } = await getJson(
			`${account.id}/media`,
			{ fields: FIELDS, limit: "12" },
			token
		);

		const posts = data
			.map((item) => ({
				id: item.id,
				type: item.media_type,
				image: item.media_type === "VIDEO" ? item.thumbnail_url : item.media_url,
				caption: item.caption || "",
				permalink: item.permalink,
			}))
			.filter((post) => post.image && post.permalink)
			.slice(0, POST_COUNT);

		const response = jsonResponse({ posts }, 200, `public, max-age=${CACHE_SECONDS}`);
		waitUntil(cache.put(cacheKey, response.clone()));
		return response;
	} catch (error) {
		console.error("Instagram feed failed:", error.message);
		return jsonResponse({ error: "Instagram feed unavailable." }, 502, "no-store");
	}
}
