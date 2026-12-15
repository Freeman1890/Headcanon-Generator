export async function proxyCommerce(request: Request) {
  if (process.env.NODE_ENV==='development' && process.env.READING_REVIEW==='1') {
    const message='Local review only. Sign-in, payments and live AI are off. Free tools work without an account.';
    if(new URL(request.url).pathname==='/api/state') return Response.json({review:true,user:null,balance:0,reserved:0,capabilities:{generation:false,payments:false,email:false,google:false}});
    return Response.json({error:message},{status:503});
  }
  const endpoint = process.env.COMMERCE_DEV_URL;
  if (process.env.NODE_ENV === "production" || !endpoint || !/^http:\/\/127\.0\.0\.1:\d+$/.test(endpoint)) return Response.json({ error: "The account service is temporarily unavailable." }, { status: 503, headers: { "Cache-Control": "no-store" } });
  const url = new URL(request.url);
  const headers = new Headers(request.headers); headers.delete("host");
  try {
    return await fetch(`${endpoint}${url.pathname}${url.search}`, { method: request.method, headers,
      body: ["GET", "HEAD"].includes(request.method) ? undefined : await request.arrayBuffer(), redirect: "manual", cache: "no-store" });
  } catch { return Response.json({ error: "The local account service is not running." }, { status: 503 }); }
}
