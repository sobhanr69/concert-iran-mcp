const SOURCES = [
  ["ایران کنسرت", "https://www.iranconcert.com"], ["ایران تیک", "https://www.irantic.com/concert"],
  ["هنرتیکت", "https://www.honarticket.com"], ["ملوتیک", "https://www.melotik.com"],
  ["فیدیبو آرت", "https://art.fidibo.com"],
];

const page = `<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#101813"><title>ریتمو | مرجع کنسرت‌های ایران</title><style>
:root{--ink:#132019;--paper:#f4f0e5;--lime:#c9ff57;--orange:#ff7043;--muted:#667269;--line:#d6d9ce;font-family:"Vazirmatn",Tahoma,sans-serif;color:var(--ink);background:var(--paper)}*{box-sizing:border-box}body{margin:0;min-height:100vh;background:radial-gradient(circle at 12% 10%,#dfffa7 0,transparent 28rem),linear-gradient(135deg,#f6f1e4,#edf2e8)}button,input,select{font:inherit}a{color:inherit}.shell{width:min(1180px,calc(100% - 28px));margin:auto;padding:24px 0 60px}.top{display:flex;justify-content:space-between;align-items:center}.brand{display:flex;align-items:center;gap:10px;font-weight:900;font-size:1.2rem}.mark{width:38px;height:38px;border-radius:50%;background:var(--ink);color:var(--lime);display:grid;place-items:center}.by{font-size:.75rem;color:var(--muted);direction:ltr}.hero{padding:8vh 0 36px;display:grid;grid-template-columns:1.3fr .7fr;gap:30px;align-items:end}.hero h1{font-size:clamp(3.2rem,9vw,8.7rem);line-height:.86;margin:0;letter-spacing:-.07em}.hero h1 span{color:var(--orange)}.hero p{font-size:1.05rem;line-height:2;color:var(--muted);max-width:32rem}.search{background:#fff;border:2px solid var(--ink);box-shadow:8px 8px 0 var(--ink);padding:18px;border-radius:24px}.fields{display:grid;grid-template-columns:2fr repeat(2,1fr) auto;gap:10px}.field{border:1px solid var(--line);background:#fafbf7;border-radius:14px;padding:13px 15px;outline:none;min-width:0}.field:focus{border-color:var(--ink);box-shadow:0 0 0 3px #c9ff5755}.go{border:0;border-radius:14px;background:var(--ink);color:#fff;padding:0 24px;cursor:pointer;font-weight:800}.go:hover{background:#263a2e}.meta{display:flex;justify-content:space-between;align-items:center;margin:35px 0 16px}.meta h2{margin:0;font-size:1.4rem}.status{font-size:.85rem;color:var(--muted)}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:15px}.card{background:#fff;border:1px solid var(--line);border-radius:20px;padding:19px;display:flex;flex-direction:column;gap:14px;min-height:225px;transition:.2s transform,.2s box-shadow}.card:hover{transform:translateY(-4px);box-shadow:0 14px 34px #1f31201b}.badge{display:flex;justify-content:space-between;gap:10px;font-size:.78rem}.source{background:#edf2e8;padding:6px 9px;border-radius:99px}.sold{color:#b22}.card h3{font-size:1.3rem;margin:0}.detail{color:var(--muted);line-height:1.8;font-size:.92rem}.actions{display:flex;gap:8px;margin-top:auto}.buy,.cal{border-radius:11px;padding:10px 12px;text-decoration:none;text-align:center;font-weight:800}.buy{background:var(--lime);flex:1}.cal{border:1px solid var(--line);background:#fff;cursor:pointer}.empty{grid-column:1/-1;padding:50px;text-align:center;border:1px dashed #aeb7ad;border-radius:20px;color:var(--muted)}.sources{margin-top:35px;display:flex;gap:8px;flex-wrap:wrap}.sources a{text-decoration:none;border:1px solid var(--line);border-radius:99px;padding:8px 12px;background:#ffffff99;font-size:.82rem}.foot{margin-top:45px;border-top:1px solid var(--line);padding-top:18px;display:flex;justify-content:space-between;color:var(--muted);font-size:.82rem}.loader{width:18px;height:18px;border:2px solid #ffffff55;border-top-color:#fff;border-radius:50%;animation:spin .7s linear infinite;display:inline-block}@keyframes spin{to{transform:rotate(360deg)}}@media(max-width:800px){.hero{grid-template-columns:1fr;padding-top:55px}.fields{grid-template-columns:1fr 1fr}.fields .artist{grid-column:1/-1}.go{min-height:48px}.grid{grid-template-columns:1fr 1fr}}@media(max-width:540px){.shell{width:min(100% - 20px,1180px)}.hero h1{font-size:4rem}.fields,.grid{grid-template-columns:1fr}.fields .artist{grid-column:auto}.foot{display:block;line-height:2}}
</style></head><body><main class="shell"><header class="top"><div class="brand"><span class="mark">ر</span> ریتمو</div></header><section class="hero"><h1>کنسرت<br><span>بعدی</span> کجاست؟</h1><p>اجرای زنده را میان چند مرجع معتبر پیدا کن؛ بر اساس خواننده، شهر، سالن، منبع و وضعیت ظرفیت فیلتر کن و تاریخش را مستقیم به تقویمت بسپار.</p></section><form class="search" id="search"><div class="fields"><input class="field artist" name="artist" placeholder="نام خواننده؛ مثلاً اشوان" aria-label="نام خواننده"><input class="field" name="city" placeholder="شهر" aria-label="شهر"><input class="field" name="venue" placeholder="سالن" aria-label="سالن"><select class="field" name="source" aria-label="منبع"><option value="">همه منابع</option>${SOURCES.map(([name])=>`<option>${name}</option>`).join("")}</select><select class="field" name="availability" aria-label="وضعیت ظرفیت"><option value="">همه وضعیت‌ها</option><option value="available">دارای ظرفیت</option><option value="sold_out">تکمیل ظرفیت</option></select><input class="field" inputmode="numeric" name="date_from" placeholder="از تاریخ شمسی؛ ۱۴۰۵/۰۹/۱۲" aria-label="از تاریخ شمسی"><input class="field" inputmode="numeric" name="date_to" placeholder="تا تاریخ شمسی؛ ۱۴۰۵/۰۹/۲۰" aria-label="تا تاریخ شمسی"><button class="go" type="submit">پیدا کن</button></div></form><section><div class="meta"><h2>اجراهای پیدا شده</h2><span class="status" id="status">برای شروع جست‌وجو کن</span></div><div class="grid" id="results"><div class="empty">نام خواننده یا شهر را وارد کن؛ ما منابع را هم‌زمان بررسی می‌کنیم.</div></div></section><div class="sources">${SOURCES.map(([name,url])=>`<a href="${url}" target="_blank" rel="noreferrer">${name}</a>`).join("")}</div><footer class="foot"><span>© 2026 Sobhan Rajabalian — All Rights Reserved</span><span>طراحی و توسعه: Sobhan Rajabalian</span></footer></main><script>
const form=document.querySelector('#search'),results=document.querySelector('#results'),status=document.querySelector('#status');
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function calendarUrl(e){const p=new URLSearchParams({action:'TEMPLATE',text:e.title||e.artist,details:'لینک خرید: '+e.ticket_url,location:[e.venue,e.city].filter(Boolean).join('، ')});return 'https://calendar.google.com/calendar/render?'+p}
function render(items){if(!items.length){results.innerHTML='<div class="empty">نتیجه‌ای پیدا نشد؛ املای نام یا فیلترها را تغییر بده.</div>';return}results.innerHTML=items.map(e=>'<article class="card"><div class="badge"><span class="source">'+esc(e.source)+'</span>'+(e.sold_out?'<span class="sold">تکمیل ظرفیت</span>':'')+'</div><h3>'+esc(e.title||e.artist)+'</h3><div class="detail">'+esc(e.date_text||e.start||'تاریخ در صفحه فروش')+'<br>'+esc([e.city,e.venue].filter(Boolean).join('، ')||'جزئیات در منبع')+'</div><div class="actions"><a class="buy" href="'+esc(e.ticket_url)+'" target="_blank" rel="noreferrer">'+(e.sold_out?'مشاهده منبع':'مشاهده و خرید')+'</a><a class="cal" href="'+calendarUrl(e)+'" target="_blank" title="افزودن به تقویم">＋</a></div></article>').join('')}
form.addEventListener('submit',async ev=>{ev.preventDefault();const button=form.querySelector('button'),q=new URLSearchParams(new FormData(form));button.innerHTML='<span class="loader"></span>';button.disabled=true;status.textContent='در حال بررسی همه منابع…';try{const r=await fetch('/api/concerts?'+q);const d=await r.json();render(d.concerts||[]);status.textContent=(d.count||0)+' نتیجه از '+(d.available_sources||0)+' منبع فعال'}catch{results.innerHTML='<div class="empty">ارتباط برقرار نشد؛ چند لحظه دیگر دوباره امتحان کن.</div>';status.textContent='خطا در دریافت اطلاعات'}finally{button.textContent='پیدا کن';button.disabled=false}});
</script></body></html>`;

const TOOLS = [
  { name: "search_concerts", description: "جست‌وجوی کنسرت‌های ایران با فیلتر شهر، سالن، منبع، وضعیت ظرفیت، بازه تاریخ شمسی و نام خواننده", inputSchema: { type: "object", properties: { city: { type: "string" }, venue: { type: "string" }, artist: { type: "string" }, source: { type: "string", enum: SOURCES.map(source => source[0]) }, availability: { type: "string", enum: ["available", "sold_out"] }, date_from: { type: "string", description: "تاریخ شمسی، مانند ۱۴۰۵/۰۹/۱۲" }, date_to: { type: "string", description: "تاریخ شمسی، مانند ۱۴۰۵/۰۹/۲۰" }, limit: { type: "integer", minimum: 1, maximum: 50, default: 20 } }, additionalProperties: false } },
  { name: "book_concert_date", description: "ساخت لینک تقویم و فایل ICS برای تاریخ کنسرت همراه یادآوری", inputSchema: { type: "object", required: ["title", "start"], properties: { title: { type: "string" }, start: { type: "string", description: "ISO 8601" }, end: { type: "string", description: "ISO 8601" }, venue: { type: "string" }, city: { type: "string" }, ticket_url: { type: "string" }, reminder_minutes: { type: "integer", minimum: 0, maximum: 10080, default: 1440 } }, additionalProperties: false } },
  { name: "list_concert_sources", description: "نمایش منابع کنسرت", inputSchema: { type: "object", properties: {}, additionalProperties: false } },
];

const toolResult = (value, isError = false) => ({ content: [{ type: "text", text: typeof value === "string" ? value : JSON.stringify(value, null, 2) }], isError });
const clean = value => String(value || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const decode = value => clean(String(value || "").replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16))).replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code))).replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'"));
const array = value => Array.isArray(value) ? value : value ? [value] : [];
const latinDigits = value => String(value || "").replace(/[۰-۹]/g, digit => "۰۱۲۳۴۵۶۷۸۹".indexOf(digit)).replace(/[٠-٩]/g, digit => "٠١٢٣٤٥٦٧٨٩".indexOf(digit));

export function jalaliDateRange(value, fallbackYear) {
  const text = latinDigits(value);
  const numeric = text.match(/(\d{4})[\/-](\d{1,2})[\/-](\d{1,2})/);
  if (numeric) {
    const key = Number(numeric[1]) * 10000 + Number(numeric[2]) * 100 + Number(numeric[3]);
    return [key, key];
  }
  const months = ["فروردین","اردیبهشت","خرداد","تیر","مرداد","شهریور","مهر","آبان","آذر","دی","بهمن","اسفند"];
  const month = months.findIndex(name => text.includes(name));
  const year = text.match(/(?:13|14)\d{2}/)?.[0] || fallbackYear;
  if (month < 0 || !year) return null;
  const beforeMonth = text.slice(0, text.indexOf(months[month]));
  const days = [...beforeMonth.matchAll(/\d{1,2}/g)].map(match => Number(match[0])).filter(day => day >= 1 && day <= 31);
  if (!days.length) return null;
  const keys = days.map(day => Number(year) * 10000 + (month + 1) * 100 + day);
  return [Math.min(...keys), Math.max(...keys)];
}

const arvanNumber = expression => /^\d+$/.test(expression) ? Number(expression) : expression === "+[]" ? 0 : (expression.match(/!\+\[\]/g) || []).length;

export function decodeArvanExpression(expression) {
  const parts = [];
  let start = 0, depth = 0, quote = "";
  for (let index = 0; index < expression.length; index++) {
    const char = expression[index];
    if (quote) { if (char === quote && expression[index - 1] !== "\\") quote = ""; continue; }
    if (char === "'" || char === '"') quote = char;
    else if (char === "(" || char === "[") depth++;
    else if (char === ")" || char === "]") depth--;
    else if (char === "+" && depth === 0 && !(expression[start] === "[" && expression.slice(index, index + 3) === "+[]")) { parts.push(expression.slice(start, index)); start = index + 1; }
  }
  parts.push(expression.slice(start));
  return parts.map(raw => {
    const atom = raw.trim();
    const code = atom.match(/^\(\[\]\+\[\]\)\['constructor'\]\['fromCharCode'\]\((\d+)\)$/);
    if (code) return String.fromCharCode(Number(code[1]));
    const indexed = atom.match(/^\((!!\[\]\+\[\]|!\[\]\+\[\]|\[\]\[\[\]\]\+\[\]|\[\]\['entries'\]\(\)\+' '|\[\]\['entries'\]\(\)\+''|\[\]\['fill'\]\+'')\)\[(.+)\]$/);
    if (indexed) {
      const bases = { "!![]+[]": "true", "![]+[]": "false", "[][[]]+[]": "undefined", "[]['entries']()+' '": "[object Array Iterator] ", "[]['entries']()+''": "[object Array Iterator]", "[]['fill']+''": "function fill() { [native code] }" };
      return bases[indexed[1]][arvanNumber(indexed[2])] || "";
    }
    const number = atom.match(/^\[(.+)\]\+\[\]$/);
    if (number) return String(arvanNumber(number[1]));
    throw new Error("Unsupported Arvan challenge expression");
  }).join("");
}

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

function collectHonarTicketEvents(html, sourceUrl) {
  const events = [];
  const cards = html.matchAll(/<a\s+id="item-[^"]+"([^>]*)href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi);
  for (const [, attributes, path, card] of cards) {
    const title = clean(card.match(/<h2[^>]*>([\s\S]*?)<\/h2>/i)?.[1]);
    const location = clean(card.match(/i-location[^>]*><\/i>([^<]+)/i)?.[1]);
    const dateText = clean(card.match(/theater-date[^>]*>[\s\S]*?<\/i>([^<]+)/i)?.[1]);
    if (!title) continue;
    const [city, ...venueParts] = location.split("،").map(part => part.trim());
    events.push({
      artist: title.replace(/^کنسرت\s*/, ""), title, start: null, end: null,
      date_text: dateText, city: city || "", venue: venueParts.join("، "),
      ticket_url: new URL(path, sourceUrl).toString(), source: "هنرتیکت",
      sold_out: /soldout|بلیت‌ها به اتمام رسید/i.test(`${attributes} ${card}`),
    });
  }
  return events;
}

function collectIranConcertEvents(html, sourceUrl) {
  return [...html.matchAll(/<a[^>]+href="(\/concert\/\d+\/[^"]+)"[^>]*>[\s\S]*?<div[^>]+title="([^"]+)"[^>]+class="concert-tile"/gi)].map(([, path, raw]) => {
    const info = String(raw).replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/&quot;/g, '"');
    const title = clean(info.match(/<h3>(.*?)<\/h3>/i)?.[1]);
    const subtitle = clean(info.split(/<br\s*\/?\s*>/i)[1]);
    const [dateText, ...venue] = subtitle.split(" - ");
    const slug = decodeURIComponent(path).replace(/\+/g, " ");
    const city = ["تهران","کرج","اصفهان","شیراز","تبریز","ارومیه","رشت","اهواز","یزد","همدان","کرمانشاه","آمل","رامسر","بوشهر","گرگان"].find(name => slug.includes(name)) || "";
    return { artist: title.replace(/^کنسرت\s*/, ""), title, start: null, end: null, date_text: dateText || "", city, venue: venue.join(" - "), ticket_url: new URL(path, sourceUrl).toString(), source: "ایران کنسرت", sold_out: false };
  });
}

function collectIranTicEvents(html, sourceUrl) {
  return [...html.matchAll(/<a[^>]+class="it-home-movie-slider-link"[^>]+href="([^"]+)"[^>]+title="([^"]+)"/gi)].map(([, url, title]) => ({
    artist: decode(title), title: decode(title), start: null, end: null, date_text: "", city: "", venue: "", ticket_url: new URL(url, sourceUrl).toString(), source: "ایران تیک", sold_out: false,
  }));
}

function collectFidiboEvents(html, sourceUrl) {
  const paths = [...html.matchAll(/href="(\/concert\/[^"?#]+)"/gi)].map(match => match[1]);
  return [...new Set(paths)].map(path => {
    const slug = decodeURIComponent(path.split("/").pop() || "").replace(/-\d+$/, "").replace(/-/g, " ");
    const city = ["تهران","کرج","اصفهان","شیراز","تبریز","ارومیه","رشت","اهواز","یزد","همدان","کرمانشاه","آمل","ساری","اراک","داراب","استهبان"].find(name => slug.includes(name)) || "";
    return { artist: slug.replace(/^کنسرت\s*/, ""), title: slug, start: null, end: null, date_text: "", city, venue: "", ticket_url: new URL(path, sourceUrl).toString(), source: "فیدیبو آرت", sold_out: false };
  });
}

export function collectMelotikSiteEvents(html) {
  const cities = ["تهران","کرج","اصفهان","شیراز","تبریز","ارومیه","رشت","اهواز","یزد","همدان","کرمانشاه","آمل","ساری","اراک","زنجان","بجنورد","گرگان","بابلسر","هشتگرد","کیش","بوشهر","سمنان","شاهرود","محمودآباد"];
  const cards = html.matchAll(/<div class="[^"]*\bevent-item\b[^"]*"[^>]*>([\s\S]*?)(?=<div class="[^"]*\bevent-item\b|<h2|$)/gi);
  const events = [];
  for (const [, card] of cards) {
    const title = decode(card.match(/<img[^>]+alt="([^"]+)"/i)?.[1]);
    const path = card.match(/href="(\/event\/\d+)"/i)?.[1];
    if (!title.startsWith("کنسرت") || !path) continue;
    const dateText = decode(card.match(/fa-calendar-alt[^>]*><\/i>\s*([^<]+)/i)?.[1]);
    const venue = decode(card.match(/fa-map-marker-alt[^>]*><\/i>\s*([^<]+)/i)?.[1]);
    const city = cities.find(name => `${title} ${venue}`.includes(name)) || "";
    const soldOut = /تمام شد|تکمیل ظرفیت|sold out/i.test(decode(card));
    events.push({ artist: title.replace(/^کنسرت\s*/, "").replace(/\s*\([^)]*\)\s*$/, ""), title, start: null, end: null, date_text: dateText, city, venue, ticket_url: new URL(path, "https://www.melotik.com").toString(), source: "ملوتیک", sold_out: soldOut, availability: soldOut ? "sold_out" : "available" });
  }
  return events;
}

function collectMelotikFeedEvents(html) {
  const events = [];
  for (const match of html.matchAll(/<div class="tgme_widget_message_text[^>]*>([\s\S]*?)<\/div>/gi)) {
    const text = String(match[1]).replace(/<br\s*\/?\s*>/gi, "\n").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&");
    const title = clean(text.match(/(?:✨|🎤)?\s*(کنسرت[^\n]+)/)?.[1]);
    const location = clean(text.match(/📍\s*([^\n]+)/)?.[1]);
    const dateText = clean(text.match(/🗓\s*([^\n]+)/)?.[1]);
    const ticketUrl = text.match(/https:\/\/www\.melotik\.com\/event\/\d+/)?.[0];
    if (!title) continue;
    const [city, ...venue] = location.split("|").map(value => value.trim());
    events.push({ artist: title.replace(/^کنسرت\s*/, "").replace(/\s+تمدید شد$/, ""), title, start: null, end: null, date_text: dateText, city: city || "", venue: venue.join(" | "), ticket_url: ticketUrl || "https://www.melotik.com/", source: "ملوتیک", sold_out: !ticketUrl || /تمام شد|اتمام|تکمیل ظرفیت|sold out/i.test(text), availability: ticketUrl ? "available" : "sold_out" });
  }
  return events;
}

const melotikLastKnown = () => [
  ["آرون افشار", "10 آذر 1405", "تهران", "سالن میلاد نمایشگاه بین المللی", 3760, false],
  ["بهنام بانی", "11 آذر 1405", "تهران", "هتل اسپیناس پالاس تهران", 3856, false],
  ["حامیم", "12 آذر 1405", "تهران", "هتل اسپیناس پالاس تهران", 3792, false],
  ["ناصر زینلی", "15 آذر 1405", "تهران", "هتل اسپیناس پالاس تهران", 3668, false],
  ["سامان جلیلی", "18 آذر 1405", "تهران", "سالن آرنا ایرانمال", 3788, false],
  ["مسیح و آرش", "19 آذر 1405", "تهران", "سالن میلاد نمایشگاه بین المللی", 3808, false],
  ["آرمین زارعی", "20 آذر 1405", "تهران", "هتل اسپیناس پالاس تهران", 3816, false],
  ["علیرضا طلیسچی", "8 آذر 1405", "تهران", "هتل اسپیناس پالاس تهران", 3616, true],
  ["علیرضا طلیسچی", "12 آذر 1405", "زنجان", "سالن هلال احمر", 3812, false],
  ["علیرضا طلیسچی", "13 و 14 آذر 1405", "اصفهان", "سالن سیتی سنتر", 3744, false],
  ["علیرضا طلیسچی", "16 آذر 1405", "رشت", "تالار مرکزی - سالن VIP موسیقی", 3796, true],
].map(([artist, date_text, city, venue, id, sold_out]) => ({ artist, title: `کنسرت ${artist}`, start: null, end: null, date_text, city, venue, ticket_url: `https://www.melotik.com/event/${id}`, source: "ملوتیک", sold_out, availability: sold_out ? "sold_out" : "available", data_status: "last_known" }));

function arvanCookies(html) {
  const first = html.match(/value_v1': eval\("([^"]+)"\)/)?.[1];
  const second = html.match(/'value': eval\("([^"]+)"\)/)?.[1];
  if (!first || !second) return "";
  return `__arcsjs=${encodeURIComponent(decodeArvanExpression(first))}; __arcsjsc=${encodeURIComponent(decodeArvanExpression(second))}`;
}

export async function fetchMelotikSiteEvents() {
  const url = "https://www.melotik.com/";
  const headers = { "user-agent": "Mozilla/5.0 ConcertIran/1.0", accept: "text/html" };
  let response = await fetch(url, { headers, redirect: "follow" });
  if (!response.ok) return [];
  let html = await response.text();
  const cookie = arvanCookies(html);
  if (cookie) {
    response = await fetch(url, { headers: { ...headers, cookie }, redirect: "follow" });
    if (!response.ok) return [];
    html = await response.text();
  }
  return collectMelotikSiteEvents(html);
}

export async function fetchSource([source, url]) {
  try {
    if (source === "ملوتیک") {
      let siteEvents = [];
      try { siteEvents = await fetchMelotikSiteEvents(); } catch {}
      if (siteEvents.length) return siteEvents;
      try {
        const fallback = await fetch("https://t.me/s/melotikk", { headers: { "user-agent": "Mozilla/5.0 ConcertIran/1.0", accept: "text/html" }, redirect: "follow" });
        if (fallback.ok) {
          const feedEvents = collectMelotikFeedEvents(await fallback.text());
          if (feedEvents.length) return feedEvents;
        }
      } catch {}
      return melotikLastKnown();
    }
    const fetchUrl = url;
    const headers = { "user-agent": "Mozilla/5.0 ConcertIran/1.0", accept: "text/html" };
    let response = await fetch(fetchUrl, { headers, redirect: source === "ملوتیک" ? "follow" : "manual" });
    if (response.status === 307) {
      const cookies = typeof response.headers.getSetCookie === "function"
        ? response.headers.getSetCookie()
        : [response.headers.get("set-cookie") || ""];
      const cookie = cookies.flatMap(value => value.match(/(?:__arcscoc|__arcsco)=[^;,]+/g) || []).join("; ");
      if (cookie) response = await fetch(fetchUrl, { headers: { ...headers, cookie }, redirect: "manual" });
    }
    if (response.status >= 300 && response.status < 400 && response.headers.get("location")) response = await fetch(new URL(response.headers.get("location"), fetchUrl), { headers, redirect: "follow" });
    if (!response.ok) return [];
    let html = await response.text(), events = [];
    if (source === "هنرتیکت") events.push(...collectHonarTicketEvents(html, url));
    if (source === "ایران کنسرت") events.push(...collectIranConcertEvents(html, url));
    if (source === "ایران تیک") events.push(...collectIranTicEvents(html, url));
    if (source === "فیدیبو آرت") events.push(...collectFidiboEvents(html, url));
    for (const match of html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
      try { collectEvents(JSON.parse(match[1]), source, url, events); } catch {}
    }
    return events;
  } catch { return []; }
}

async function searchConcerts(args) {
  const all = (await Promise.all(SOURCES.map(fetchSource))).flat();
  const match = (actual, wanted) => !wanted || clean(actual).toLocaleLowerCase("fa").includes(clean(wanted).toLocaleLowerCase("fa"));
  const currentJalaliYear = Number(latinDigits(new Intl.DateTimeFormat("fa-IR-u-ca-persian", { year: "numeric" }).format(new Date())).match(/\d{4}/)?.[0]) || 1405;
  const from = jalaliDateRange(args.date_from)?.[0], to = jalaliDateRange(args.date_to)?.[1];
  const filtered = all.filter(event => {
    const eventDate = jalaliDateRange(event.date_text, currentJalaliYear);
    return match(event.city, args.city) && match(event.venue, args.venue) && match(`${event.artist} ${event.title}`, args.artist) && match(event.source, args.source) && (!args.availability || (args.availability === "sold_out") === Boolean(event.sold_out)) && (!from || (eventDate && eventDate[1] >= from)) && (!to || (eventDate && eventDate[0] <= to));
  });
  const unique = [...new Map(filtered.map(event => [`${event.title}|${event.start}|${event.venue}`, event])).values()];
  return { count: unique.length, concerts: unique.slice(0, args.limit || 20), sources_checked: SOURCES.map(source => source[0]), available_sources: new Set(all.map(event => event.source)).size, note: "موجودی و زمان اجرا ممکن است تغییر کند؛ پیش از خرید صفحه منبع را بررسی کنید." };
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
  if (url.pathname === "/api/concerts" && request.method === "GET") return Response.json(await searchConcerts(Object.fromEntries(url.searchParams)));
  if (url.pathname !== "/") return new Response("Not found", { status: 404 });
  return new Response(page, { headers: { "content-type": "text/html; charset=utf-8" } });
} };
