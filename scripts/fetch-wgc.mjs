#!/usr/bin/env node
/**
 * Fetches the latest 5 Gold Focus insights from the World Gold Council
 * (https://www.gold.org/goldhub/gold-focus), extracts executive highlights,
 * classifies each brief, and writes data/wgc-updates.json only if valid
 * articles are retrieved.
 */

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const OUTPUT_PATH = path.join(ROOT_DIR, "data", "wgc-updates.json");

const BASE_URL = "https://www.gold.org";
const GOLD_FOCUS_URL = `${BASE_URL}/goldhub/gold-focus`;
const RSS_CANDIDATES = [
  `${BASE_URL}/goldhub/gold-focus/rss.xml`,
  `${BASE_URL}/goldhub/rss.xml`,
  `${BASE_URL}/rss.xml`,
];
const MAX_ARTICLES = 5;
const REQUEST_TIMEOUT_MS = 15_000;
const HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (compatible; MeridianResourcesFeedBot/1.0; +https://www.gold.org/goldhub/gold-focus)",
  Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
  "Accept-Language": "en-US,en;q=0.9",
};

const MONTHS_UPPER = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MAY",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OCT",
  "NOV",
  "DEC",
];

function decodeHtmlEntities(input) {
  if (!input) return "";
  const named = {
    "&amp;": "&",
    "&lt;": "<",
    "&gt;": ">",
    "&quot;": '"',
    "&#39;": "'",
    "&#039;": "'",
    "&apos;": "'",
    "&nbsp;": " ",
    "&rsquo;": "’",
    "&lsquo;": "‘",
    "&rdquo;": "”",
    "&ldquo;": "“",
    "&mdash;": "—",
    "&ndash;": "–",
    "&hellip;": "…",
    "&percnt;": "%",
  };
  return input
    .replace(/&[a-zA-Z0-9#]+;/g, (entity) => {
      if (named[entity]) return named[entity];
      if (entity.startsWith("&#x") || entity.startsWith("&#X")) {
        const code = Number.parseInt(entity.slice(3, -1), 16);
        return Number.isFinite(code) ? String.fromCodePoint(code) : entity;
      }
      if (entity.startsWith("&#")) {
        const code = Number.parseInt(entity.slice(2, -1), 10);
        return Number.isFinite(code) ? String.fromCodePoint(code) : entity;
      }
      return entity;
    })
    .replace(/\u00a0/g, " ")
    .replace(/\s+/g, " ")
    .replace(/\s+([,;:.!?])/g, "$1")
    .trim();
}

function stripTags(html) {
  return decodeHtmlEntities(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<sup[^>]*>[\s\S]*?<\/sup>/gi, "")
      .replace(/<[^>]+>/g, " "),
  );
}

function formatUpperDate(isoOrDateString) {
  if (!isoOrDateString) return null;
  const parsed = new Date(isoOrDateString);
  if (Number.isNaN(parsed.getTime())) return null;
  const day = String(parsed.getUTCDate()).padStart(2, "0");
  const month = MONTHS_UPPER[parsed.getUTCMonth()];
  const year = parsed.getUTCFullYear();
  return `${day} ${month} ${year}`;
}

function classifyCategory(title, author) {
  const t = title.toLowerCase();
  if (t.includes("weekly markets monitor")) {
    return "MARKET MONITOR";
  }
  if (t.includes("central bank") || t.includes("reserves")) {
    return "CENTRAL BANK BRIEF";
  }
  if (t.includes("china gold market") || t.includes("india gold market")) {
    return "REGIONAL UPDATE";
  }
  if (t.includes("miners") || t.includes("aisc") || t.includes("supply")) {
    return "UPSTREAM & SUPPLY";
  }
  if (t.includes("you asked, we answered") || t.includes("commentary")) {
    return "ANALYST COMMENTARY";
  }

  const normalizedAuthor = (author || "").trim().toLowerCase();
  const isGenericAuthor =
    !normalizedAuthor ||
    normalizedAuthor === "weekly markets monitor" ||
    normalizedAuthor === "world gold council" ||
    normalizedAuthor === "unearthed podcast";

  return isGenericAuthor ? "MARKET INSIGHT" : "ANALYST VIEW";
}

async function fetchText(url) {
  const res = await fetch(url, {
    headers: HEADERS,
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for ${url}`);
  }
  return res.text();
}

function extractArticleLinksFromRss(xmlText) {
  const items = [...xmlText.matchAll(/<item>([\s\S]*?)<\/item>/gi)];
  const currentYear = new Date().getUTCFullYear();
  const urls = [];

  for (const match of items) {
    const block = match[1];
    const linkMatch = block.match(/<link>([\s\S]*?)<\/link>/i);
    const pubMatch = block.match(/<pubDate>([\s\S]*?)<\/pubDate>/i);
    const link = linkMatch ? decodeHtmlEntities(linkMatch[1]) : "";
    const pubDate = pubMatch ? new Date(pubMatch[1]) : null;
    if (
      link.includes("/goldhub/gold-focus/") &&
      pubDate &&
      !Number.isNaN(pubDate.getTime()) &&
      pubDate.getUTCFullYear() >= currentYear - 1
    ) {
      urls.push(link.startsWith("http") ? link : `${BASE_URL}${link}`);
    }
  }
  return [...new Set(urls)];
}

async function discoverArticleUrls() {
  // 1. Check RSS/XML candidates first
  for (const rssUrl of RSS_CANDIDATES) {
    try {
      const xml = await fetchText(rssUrl);
      if (xml.includes("<rss") || xml.includes("<feed")) {
        const rssUrls = extractArticleLinksFromRss(xml);
        if (rssUrls.length >= MAX_ARTICLES) {
          return rssUrls.slice(0, MAX_ARTICLES);
        }
      }
    } catch {
      // Fall back cleanly to HTML listing
    }
  }

  // 2. Fall back to HTML parsing of the Gold Focus listing page
  const html = await fetchText(GOLD_FOCUS_URL);
  const slugMatches = [
    ...html.matchAll(
      /href=["']((?:https:\/\/www\.gold\.org)?\/goldhub\/gold-focus\/20\d{2}\/\d{2}\/[^"'#?]+)["']/gi,
    ),
  ];

  const seen = new Set();
  const urls = [];
  for (const match of slugMatches) {
    const raw = match[1];
    const full = raw.startsWith("http") ? raw : `${BASE_URL}${raw}`;
    if (!seen.has(full)) {
      seen.add(full);
      urls.push(full);
      if (urls.length >= MAX_ARTICLES) break;
    }
  }
  return urls;
}

function trimToSentence(text, maxChars = 240) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= maxChars) return clean;
  const slice = clean.slice(0, maxChars);
  const lastStop = Math.max(
    slice.lastIndexOf(". "),
    slice.lastIndexOf("; "),
  );
  if (lastStop > maxChars * 0.5) {
    return `${slice.slice(0, lastStop + 1).trim()}`;
  }
  const lastSpace = slice.lastIndexOf(" ");
  return `${(lastSpace > 0 ? slice.slice(0, lastSpace) : slice).trim()}…`;
}

function extractHighlights(html, fallbackDescription) {
  // Isolate main article region when present to avoid header/footer navigation lists
  const mainStart = html.indexOf("<main");
  const footerStart = html.indexOf("<footer");
  const scopedHtml =
    mainStart !== -1
      ? html.slice(mainStart, footerStart > mainStart ? footerStart : undefined)
      : html;

  const ulMatches = [...scopedHtml.matchAll(/<ul[^>]*>([\s\S]*?)<\/ul>/gi)];
  const noisePatterns = [
    /cookie/i,
    /privacy/i,
    /all rights reserved/i,
    /terms and conditions/i,
    /lbma gold price/i,
    /subscribe/i,
    /linkedin|twitter|facebook/i,
  ];

  for (const ulMatch of ulMatches) {
    // Skip dropdowns or navigation menus
    if (/dropdown|menu|nav|breadcrumb|share|social/i.test(ulMatch[0].slice(0, 120))) {
      continue;
    }
    const listItems = [...ulMatch[1].matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)]
      .map((li) => stripTags(li[1]))
      .filter(
        (text) =>
          text.length >= 45 &&
          /^[A-Z0-9"“‘]/.test(text) &&
          !/;\s*(or|and)$/i.test(text) &&
          !noisePatterns.some((pattern) => pattern.test(text)),
      );

    if (listItems.length >= 2) {
      return listItems.slice(0, 3).map((item) => trimToSentence(item, 230));
    }
  }

  // Fallback to lead paragraphs or JSON-LD description split into 2 clean takeaways
  const paragraphs = [...scopedHtml.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
    .map((m) => stripTags(m[1]))
    .filter(
      (text) =>
        text.length >= 65 &&
        !noisePatterns.some((pattern) => pattern.test(text)) &&
        !/^world gold council/i.test(text),
    );

  if (paragraphs.length > 0) {
    const sentences = paragraphs
      .slice(0, 2)
      .flatMap((p) => p.split(/(?<=[.!?])\s+/))
      .map((s) => s.trim())
      .filter((s) => s.length >= 35);
    if (sentences.length >= 2) {
      return sentences.slice(0, 3).map((s) => trimToSentence(s, 230));
    }
  }

  if (fallbackDescription) {
    const cleanDesc = decodeHtmlEntities(fallbackDescription);
    const sentences = cleanDesc
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter((s) => s.length >= 25);
    if (sentences.length > 0) {
      return sentences.slice(0, 2).map((s) => trimToSentence(s, 230));
    }
  }

  return [];
}

function parseArticleHtml(html, url) {
  let title = "";
  let date = null;
  let author = null;
  let description = "";

  // Parse JSON-LD Article node (most reliable on gold.org)
  const jsonLdMatches = [
    ...html.matchAll(
      /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
    ),
  ];

  for (const match of jsonLdMatches) {
    try {
      const parsed = JSON.parse(match[1]);
      const graph = Array.isArray(parsed?.["@graph"])
        ? parsed["@graph"]
        : [parsed];
      const articleNode = graph.find(
        (node) =>
          node?.["@type"] === "Article" ||
          node?.["@type"] === "BlogPosting" ||
          node?.["@type"] === "NewsArticle",
      );
      if (articleNode) {
        title = decodeHtmlEntities(articleNode.headline || articleNode.name || "");
        date = formatUpperDate(articleNode.datePublished);
        description = articleNode.description || "";
        const rawAuthor = Array.isArray(articleNode.author)
          ? articleNode.author[0]?.name
          : articleNode.author?.name;
        if (rawAuthor) {
          author = decodeHtmlEntities(rawAuthor);
        }
        break;
      }
    } catch {
      // Ignore malformed JSON-LD block and try next / HTML fallback
    }
  }

  if (!title) {
    const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
    if (h1) title = stripTags(h1[1]);
  }

  if (!author) {
    const authorMatch = html.match(
      /<wgc-author-content[\s\S]*?<h3[^>]*>([\s\S]*?)<\/h3>/i,
    );
    if (authorMatch) {
      author = stripTags(authorMatch[1]);
    }
  }

  if (!date) {
    const timeMatch = html.match(/<time[^>]*datetime=["']([^"']+)["']/i);
    if (timeMatch) date = formatUpperDate(timeMatch[1]);
  }

  if (!title || !date) {
    return null;
  }

  const normalizedAuthor =
    author &&
    !/^(weekly markets monitor|world gold council|unearthed podcast)$/i.test(
      author,
    )
      ? author
      : null;

  const highlights = extractHighlights(html, description);
  const category = classifyCategory(title, author);

  return {
    title,
    date,
    url,
    category,
    ...(normalizedAuthor ? { author: normalizedAuthor } : {}),
    highlights:
      highlights.length > 0
        ? highlights
        : [
            trimToSentence(
              decodeHtmlEntities(description) ||
                "Read the full World Gold Council Gold Focus market report for detailed data and commentary.",
              230,
            ),
          ],
  };
}

async function main() {
  console.log(`Fetching Gold Focus index from ${GOLD_FOCUS_URL}...`);
  const urls = await discoverArticleUrls();

  if (urls.length === 0) {
    console.warn("No Gold Focus article URLs discovered; preserving existing feed.");
    return;
  }

  const results = [];
  for (const url of urls) {
    try {
      const html = await fetchText(url);
      const parsed = parseArticleHtml(html, url);
      if (parsed) {
        results.push(parsed);
      }
    } catch (err) {
      console.warn(`Skipping ${url}: ${err instanceof Error ? err.message : String(err)}`);
    }
  }

  if (results.length === 0) {
    console.warn("No valid articles parsed; preserving existing data/wgc-updates.json.");
    return;
  }

  const nextItems = results.slice(0, MAX_ARTICLES);

  try {
    const existingRaw = await fs.readFile(OUTPUT_PATH, "utf8");
    const existing = JSON.parse(existingRaw);
    if (JSON.stringify(existing?.items) === JSON.stringify(nextItems)) {
      console.log("WGC Gold Focus feed is already up to date; no changes written.");
      return;
    }
  } catch {
    // Missing or invalid existing file — proceed to write
  }

  const payload = {
    source: "World Gold Council — Gold Focus",
    feedUrl: GOLD_FOCUS_URL,
    updatedAt: new Date().toISOString(),
    items: nextItems,
  };

  await fs.mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
  await fs.writeFile(OUTPUT_PATH, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
  console.log(`Updated ${OUTPUT_PATH} with ${payload.items.length} Gold Focus briefs.`);
}

main().catch((error) => {
  console.warn(
    `WGC feed fetch skipped due to error (existing feed preserved): ${
      error instanceof Error ? error.message : String(error)
    }`,
  );
});
