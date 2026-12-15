
export default async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type"
      }
    });
  }

  if (req.method !== "POST") {
    return Response.json(
      { error: "POST request required" },
      { status: 405 }
    );
  }

  if (!process.env.HF_TOKEN) {
    return Response.json(
      { error: "HF_TOKEN is not configured" },
      { status: 500 }
    );
  }

  return Response.json({
    status: "connected",
    message: "Backend is ready. AI video model integration is the next step."
  });
};
