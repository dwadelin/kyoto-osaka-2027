import test from "node:test";
import assert from "node:assert/strict";
import { days, places, routes, trip } from "../src/data.js";
import {
  nextDate,
  readDay,
  makeCalendar,
  directionsURL,
} from "../src/utils.js";

test("the itinerary covers every date of the agreed eight-day trip", () => {
  assert.equal(days.length, 8);
  assert.equal(days[0].date, trip.start);
  assert.equal(days.at(-1).date, trip.end);
  for (let i = 1; i < days.length; i++)
    assert.equal(days[i].date, nextDate(days[i - 1].date));
});

test("all itinerary and map references resolve to actual destinations and routes", () => {
  const ids = (items) => new Set(items.map((item) => item.id));
  const placeIds = ids(places);
  const routeIds = ids(routes);
  assert.equal(placeIds.size, places.length);
  assert.equal(routeIds.size, routes.length);
  for (const day of days) {
    assert.ok(placeIds.has(day.place));
    if (day.route) assert.ok(routeIds.has(day.route));
    for (const event of day.events) {
      if (event.place) assert.ok(placeIds.has(event.place));
      if (event.route) assert.ok(routeIds.has(event.route));
    }
  }
  for (const place of places) {
    assert.ok(place.day >= 1 && place.day <= days.length);
    if (place.route) assert.ok(routeIds.has(place.route));
  }
});

test("invalid shared-link day parameters safely fall back to day one", () => {
  for (const query of [
    "",
    "?day=0",
    "?day=9",
    "?day=-1",
    "?day=NaN",
    "?day=2bad",
    "?day=1.5",
  ])
    assert.equal(readDay(query, 8), 1);
  assert.equal(readDay("?day=8", 8), 8);
});

test("calendar contains eight tentative all-day events with exclusive end dates and UTF-8 safe folding", () => {
  const calendar = makeCalendar(days);
  assert.equal(calendar.match(/BEGIN:VEVENT/g).length, 8);
  assert.equal(calendar.match(/STATUS:TENTATIVE/g).length, 8);
  assert.ok(calendar.includes("DTSTART;VALUE=DATE:20270501"));
  assert.ok(calendar.includes("DTEND;VALUE=DATE:20270502"));
  for (const line of calendar.split("\r\n"))
    assert.ok(Buffer.byteLength(line) <= 75, line);
  const unfolded = calendar.replace(/\r\n /g, "");
  assert.ok(unfolded.includes("京都大阪 Day 1｜你好，京都。"));
  assert.ok(unfolded.includes("行程提案（日本時間，非預約）"));
});

test("navigation links preserve Japanese station names and request transit directions", () => {
  const url = new URL(directionsURL("関西空港駅", "京都駅"));
  assert.equal(url.searchParams.get("origin"), "関西空港駅");
  assert.equal(url.searchParams.get("destination"), "京都駅");
  assert.equal(url.searchParams.get("travelmode"), "transit");
});
