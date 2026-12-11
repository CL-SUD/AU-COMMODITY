#!/usr/bin/env node
/**
 * Fetches 3-month (90-day) daily closing prices for XAU/USD and XAG/USD
 * and writes data/metals-history.json only if valid series are retrieved.
 */

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const OUTPUT_PATH = path.join(ROOT_DIR, "data", "metals-history.json");
const REQUEST_TIMEOUT_MS = 15_000;

const SERIES_SOURCES = {
  XAU: [
    "https://query1.finance.yahoo.com/v8/finance/chart/GC=F?range=3mo&interval=1d",
    "https://query1.finance.yahoo.com/v8/finance/chart/XAUUSD=X?range=3mo&interval=1d",
  ],
  XAG: [
    "https://query1.finance.yahoo.com/v8/finance/chart/SI=F?range=3mo&interval=1d",
    "https://query1.finance.yahoo.com/v8/finance/chart/XAGUSD=X?range=3mo&interval=1d",
  ],
};

async function fetchYahooSeries(url) {
  const res = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (compatible; MeridianResourcesBot/1.0)",
      Accept: "application/json",
    },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  const json = await res.json();
  const result = json?.chart?.result?.[0];
  const timestamps = result?.timestamp;
  const closes = result?.indicators?.quote?.[0]?.close;
  if (!Array.isArray(timestamps) || !Array.isArray(closes)) {
    throw new Error(`Invalid Yahoo chart payload for ${url}`);
  }

  const byDate = new Map();
  for (let i = 0; i < timestamps.length; i += 1) {
    const ts = timestamps[i];
    const close = Number(closes[i]);
    if (typeof ts !== "number" || !Number.isFinite(close) || close <= 0) continue;
    const date = new Date(ts * 1000).toISOString().slice(0, 10);
    byDate.set(date, Math.round(close * 100) / 100);
  }

  return [...byDate.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, close]) => ({ date, close }));
}

async function fetchSymbolHistory(symbol) {
  for (const url of SERIES_SOURCES[symbol]) {
    try {
      const points = await fetchYahooSeries(url);
      if (points.length >= 20) {
        return points;
      }
    } catch (err) {
      console.warn(
        `Source failed for ${symbol} (${url}): ${
          err instanceof Error ? err.message : String(err)
        }`,
      );
    }
  }
  return null;
}

async function main() {
  const [xau, xag] = await Promise.all([
    fetchSymbolHistory("XAU"),
    fetchSymbolHistory("XAG"),
  ]);

  if (!xau || !xag) {
    console.warn("Could not fetch complete 3M history; preserving existing data/metals-history.json.");
    return;
  }

  try {
    const existingRaw = await fs.readFile(OUTPUT_PATH, "utf8");
    const existing = JSON.parse(existingRaw);
    if (
      JSON.stringify(existing?.XAU) === JSON.stringify(xau) &&
      JSON.stringify(existing?.XAG) === JSON.stringify(xag)
    ) {
      console.log("3M metals history is already up to date; no changes written.");
      return;
    }
  } catch {
    // Missing or invalid existing file — write fresh JSON
  }

  const payload = {
    updatedAt: new Date().toISOString(),
    XAU: xau,
    XAG: xag,
  };

  await fs.mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
  await fs.writeFile(OUTPUT_PATH, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
  console.log(
    `Updated ${OUTPUT_PATH} (XAU: ${xau.length} pts, XAG: ${xag.length} pts).`,
  );
}

main().catch((err) => {
  console.warn(
    `3M metals history fetch skipped (existing file preserved): ${
      err instanceof Error ? err.message : String(err)
    }`,
  );
});
