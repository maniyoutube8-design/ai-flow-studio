export default async () => {
  return new Response(JSON.stringify({
    ok: true,
    service: "AI Flow Studio",
    message: "Backend function is running. AI providers are not connected yet."
  }), {
    headers: { "content-type": "application/json" }
  });
};
