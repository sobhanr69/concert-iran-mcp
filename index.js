const SOURCES = [
  ["ایران کنسرت", "https://iranconcert.com"], ["ایران تیک", "https://irantic.com"],
  ["هنرتیکت", "https://honarticket.com"], ["ملوتیک", "https://melotik.com"],
  ["فیدیبو آرت", "https://art.fidibo.ir"],
];

const page = `<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>کنسرت‌های ایران</title><style>:root{color-scheme:dark;font-family:Tahoma,sans-serif;background:#07130f;color:#f2f0e8}body{display:grid;min-height:100vh;margin:0;place-items:center}main{max-width:48rem;padding:3rem 1.5rem}h1{font-size:clamp(2.4rem,8vw,5rem);margin:0;color:#ffcb47}p{line-height:2;color:#cad8d0}.sources{display:flex;flex-wrap:wrap;gap:.6rem;margin-top:2rem}.sources a{color:#07130f;background:#e9f5ee;padding:.55rem .8rem;border-radius:99px;text-decoration:none}</style></head><body><main><h1>کنسرت‌های ایران</h1><p>جست‌وجوی یک‌جا با فیلتر شهر، سالن، تاریخ و خواننده. برای استفاده، پلاگین این سایت را در ChatGPT یا Codex فعال کنید.</p><div class="sources">${SOURCES.map(([name, url]) => `<a href="${url}" target="_blank">${name}</a>`).join("")}</div></main></body></html>`;

const TOOLS = [
  { name: "search_concerts", description: "جست‌وجوی کنسرت‌های ایران با فیلتر شهر، سالن، بازه تاریخ و نام خواننده", inputSchema: { type: "object", properties: { city: { type: "string" }, venue: { type: "string" }, artist: { type: "string" }, date_from: { type: "string", format: "date" }, date_to: { type: "string", format: "date" }, limit: { type: "integer", minimum: 1, maximum: 50, default: 20 } }, additionalProperties: false } },
  { name: "book_concert_date", description: "ساخت لینک تقویم و فایل ICS برای تاریخ کنسرت همراه یادآوری", inputSchema: { type: "object", required: ["title", "start"], properties: { title: { type: "string" }, start: { type: "string", description: "ISO 8601" }, end: { type: "string", description: "ISO 8601" }, venue: { type: "string" }, city: { type: "string" }, ticket_url: { type: "string" }, reminder_minutes: { type: "integer", minimum: 0, maximum: 10080, default: 1440 } }, additionalProperties: false } },
  { name: "list_concert_sources", description: "نمایش منابع کنسرت", inputSchema: { type: "object", properties: {}, additionalProperties: false } },
];

const toolResult = (value, isError = false) => ({ content: [{ type: "text", text: typeof value === "string" ? value : JSON.stringify(value, null, 2) }], isError });
const clean = value => String(value || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const array = value => Array.isArray(value) ? value : value ? [value] : [];

function collectEvents(node, source, sourceUrl, output) {
  if (!node || typeof node !== "object") return;
  if (array(node["@type"]).some(type => String(type).toLowerCase() === "event")) {
    const location = node.location || {}, address = location.address || {};
    output.push({ artist: clean(node.performer?.name || node.name), title: clean(node.name), start: node.startDate || null, end: node.endDate || null, city: clean(address.addressLocality), venue: clean(location.name), ticket_url: node.offers?.url || node.url || sourceUrl, source });
  }
  for (const value of Object.values(node)) {
    if (Array.isArray(value)) value.forEach(item => collectEvents(item, source, sourceUrl, output));
    else if (value && typeof value === "object") collectEvents(value, source, sourceUrl, output);
  }
}

async function fetchSource([source, url]) {
  try {
    const response = await fetch(url, { headers: { "user-agent": "Mozilla/5.0 ConcertIran/1.0", accept: "text/html" }, redirect: "follow" });
    if (!response.ok) return [];
    const html = await response.text(), events = [];
    for (const match of html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
      try { collectEvents(JSON.parse(match[1]), source, url, events); } catch {}
    }
    return events;
  } catch { return []; }
}

async function searchConcerts(args) {
  const all = (await Promise.all(SOURCES.map(fetchSource))).flat();
  const match = (actual, wanted) => !wanted || clean(actual).toLocaleLowerCase("fa").includes(clean(wanted).toLocaleLowerCase("fa"));
  const filtered = all.filter(event => match(event.city, args.city) && match(event.venue, args.venue) && match(`${event.artist} ${event.title}`, args.artist) && (!args.date_from || event.start >= args.date_from) && (!args.date_to || event.start <= `${args.date_to}T23:59:59`));
  const unique = [...new Map(filtered.map(event => [`${event.title}|${event.start}|${event.venue}`, event])).values()];
  return { count: unique.length, concerts: unique.slice(0, args.limit || 20), sources_checked: SOURCES.map(source => source[0]), note: "موجودی و زمان اجرا ممکن است تغییر کند؛ پیش از خرید صفحه منبع را بررسی کنید." };
}

function bookDate(args) {
  const start = new Date(args.start);
  if (Number.isNaN(start.getTime())) return toolResult("تاریخ شروع معتبر نیست.", true);
  const end = args.end ? new Date(args.end) : new Date(start.getTime() + 7200000);
  const stamp = date => date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const location = [args.venue, args.city].filter(Boolean).join("، ");
  const details = args.ticket_url ? `لینک خرید بلیت: ${args.ticket_url}` : "";
  const calendar = new URL("https://calendar.google.com/calendar/render");
  calendar.search = new URLSearchParams({ action: "TEMPLATE", text: args.title, dates: `${stamp(start)}/${stamp(end)}`, location, details }).toString();
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Concert Iran//FA", "BEGIN:VEVENT", `UID:${crypto.randomUUID()}@concert-iran`, `DTSTAMP:${stamp(new Date())}`, `DTSTART:${stamp(start)}`, `DTEND:${stamp(end)}`, `SUMMARY:${args.title}`, `LOCATION:${location}`, `DESCRIPTION:${details}`, "BEGIN:VALARM", `TRIGGER:-PT${args.reminder_minutes ?? 1440}M`, "ACTION:DISPLAY", `DESCRIPTION:یادآوری ${args.title}`, "END:VALARM", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  return toolResult({ google_calendar_url: calendar.toString(), ics, reminder_minutes: args.reminder_minutes ?? 1440 });
}

async function handleMcp(request) {
  let body;
  try { body = await request.json(); } catch { return Response.json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }, { status: 400 }); }
  const { id = null, method, params = {} } = body;
  let result;
  if (method === "server/discover") result = { supportedVersions: ["2026-07-28"], capabilities: { tools: {} }, serverInfo: { name: "concert-iran", version: "1.0.0" } };
  else if (method === "tools/list") result = { tools: TOOLS };
  else if (method === "tools/call") {
    if (params.name === "search_concerts") result = toolResult(await searchConcerts(params.arguments || {}));
    else if (params.name === "book_concert_date") result = bookDate(params.arguments || {});
    else if (params.name === "list_concert_sources") result = toolResult(SOURCES.map(([name, url]) => ({ name, url })));
    else return Response.json({ jsonrpc: "2.0", id, error: { code: -32601, message: "Tool not found" } });
  } else return Response.json({ jsonrpc: "2.0", id, error: { code: -32601, message: "Method not found" } });
  return Response.json({ jsonrpc: "2.0", id, result });
}

export default { async fetch(request, env, ctx) {
  void env; void ctx;
  const url = new URL(request.url);
  if (url.pathname === "/mcp" && request.method === "POST") return handleMcp(request);
  if (url.pathname !== "/") return new Response("Not found", { status: 404 });
  return new Response(page, { headers: { "content-type": "text/html; charset=utf-8" } });
} };
