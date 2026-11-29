import assert from "node:assert/strict";
import test from "node:test";
import { collectMelotikSiteEvents } from "../worker/index.js";

test("parses concerts and sold-out status from Melotik website cards", () => {
  const html = '<div class="event-item filter-cat-1"><img alt="&#x6A9;&#x646;&#x633;&#x631;&#x62A; &#x639;&#x644;&#x6CC;&#x631;&#x636;&#x627; &#x637;&#x644;&#x6CC;&#x633;&#x686;&#x6CC;"><div><i class="fas fa-calendar-alt"></i> 8 آذر 1405 </div><div><i class="fas fa-map-marker-alt"></i> هتل اسپیناس پالاس تهران </div><a href="/event/3616" class="buy-ticket-btn">تمام شد</a></div>';
  assert.deepEqual(collectMelotikSiteEvents(html), [{ artist: "علیرضا طلیسچی", title: "کنسرت علیرضا طلیسچی", start: null, end: null, date_text: "8 آذر 1405", city: "تهران", venue: "هتل اسپیناس پالاس تهران", ticket_url: "https://www.melotik.com/event/3616", source: "ملوتیک", sold_out: true, availability: "sold_out" }]);
});
