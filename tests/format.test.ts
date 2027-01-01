import assert from "node:assert/strict";
import { test } from "node:test";
import { formatDate, formatDays, formatPrice, formatTime } from "../src/lib/format";

test("prices", () => {
  assert.equal(formatPrice(1150), "AED 1,150");
  assert.equal(formatPrice(0), "AED 0");
  assert.equal(formatPrice(null), "On request");
});

test("opening hours", () => {
  assert.equal(formatTime("10:00"), "10 am");
  assert.equal(formatTime("22:30"), "10:30 pm");
  assert.equal(formatTime("12:00"), "12 pm");
  assert.equal(formatTime("00:00"), "12 am");
  assert.equal(formatDays(["mon", "tue", "wed", "thu", "fri", "sat", "sun"]), "Monday to Sunday");
  assert.equal(formatDays(["sat", "mon"]), "Monday, Saturday");
  assert.equal(formatDays(["fri"]), "Friday");
});

test("dates", () => assert.equal(formatDate("2027-03-31"), "31 March 2027"));
