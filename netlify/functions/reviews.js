exports.handler = async (event) => {
  if (event.httpMethod !== "GET") {
    return jsonResponse(405, { error: "Method Not Allowed" });
  }

  const apiKey = process.env.GOOGLE_PLACES_API_KEY || "";
  const placeId = process.env.GOOGLE_PLACE_ID || "";

  if (!apiKey || !placeId) {
    return jsonResponse(503, { error: "Google Places credentials are not configured" });
  }

  const url = new URL("https://maps.googleapis.com/maps/api/place/details/json");
  url.searchParams.set("place_id", placeId);
  url.searchParams.set("fields", "reviews");
  url.searchParams.set("key", apiKey);

  try {
    const response = await fetch(url.toString(), {
      headers: { Accept: "application/json" }
    });

    if (!response.ok) {
      return jsonResponse(502, { error: "Google Places request failed" });
    }

    const data = await response.json();
    // Google Places API возвращает до 5 отзывов через этот эндпоинт.
    const limit = Number(process.env.REVIEWS_LIMIT || 5);
    const reviews = (data.result?.reviews || [])
      .slice(0, limit)
      .map(normalizeReview);

    return jsonResponse(200, { reviews });
  } catch (error) {
    console.error("Reviews function error:", error);
    return jsonResponse(500, { error: "Unexpected reviews function error" });
  }
};

function normalizeReview(review) {
  return {
    author_name: String(review.author_name || "Guest"),
    rating: Number(review.rating || 5),
    relative_time_description: String(review.relative_time_description || ""),
    text: String(review.text || "")
  };
}

function jsonResponse(statusCode, payload) {
  return {
    statusCode,
    headers: {
      "Content-Type": "application/json; charset=utf-8"
    },
    body: JSON.stringify(payload)
  };
}
