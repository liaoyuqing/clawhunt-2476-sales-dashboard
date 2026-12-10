// Captures the dashboard at the two review resolutions.
// The dev server address is passed in through SHOT_BASE_URL.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { chromium } from "playwright";

const BASE_URL = process.env.SHOT_BASE_URL;
const OUT_DIR = path.resolve("docs/screenshots");

const SHOTS = [
  { name: "dashboard-1366x768.png", width: 1366, height: 768 },
  { name: "dashboard-1920x1080.png", width: 1920, height: 1080 },
];

function findLocalChromium() {
  const roots = [
    process.env.PLAYWRIGHT_BROWSERS_PATH,
    path.join(os.homedir(), "AppData", "Local", "ms-playwright"),
    path.join(os.homedir(), ".cache", "ms-playwright"),
    "/root/.cache/ms-playwright",
  ].filter(Boolean);

  const executables = [
    path.join("chrome-win64", "chrome.exe"),
    path.join("chrome-win", "chrome.exe"),
    path.join("chrome-linux64", "chrome"),
    path.join("chrome-linux", "chrome"),
    path.join("chrome-mac", "Chromium.app", "Contents", "MacOS", "Chromium"),
  ];

  for (const root of roots) {
    if (!fs.existsSync(root)) continue;
    const builds = fs
      .readdirSync(root)
      .filter((entry) => entry.startsWith("chromium-"))
      .sort()
      .reverse();
    for (const build of builds) {
      for (const executable of executables) {
        const candidate = path.join(root, build, executable);
        if (fs.existsSync(candidate)) return candidate;
      }
    }
  }
  return undefined;
}

function pngSize(file) {
  const buffer = fs.readFileSync(file);
  return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
}

async function launchBrowser() {
  const executablePath = findLocalChromium();
  if (executablePath) {
    return chromium.launch({ executablePath });
  }
  try {
    return await chromium.launch({ channel: "msedge" });
  } catch {
    return chromium.launch();
  }
}

async function main() {
  if (!BASE_URL) {
    console.error("SHOT_BASE_URL is required, e.g. the address printed by the dev server.");
    process.exit(1);
  }
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const browser = await launchBrowser();
  const results = [];

  for (const shot of SHOTS) {
    const context = await browser.newContext({
      viewport: { width: shot.width, height: shot.height },
      deviceScaleFactor: 1,
      locale: "zh-CN",
      timezoneId: "Asia/Shanghai",
    });
    const page = await context.newPage();
    const errors = [];
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });

    await page.goto(BASE_URL + "/sales", { waitUntil: "networkidle" });
    await page.waitForSelector("[data-testid='task-grid']");
    await page.waitForSelector("[data-testid='metric-grid']");

    const layout = await page.evaluate(() => {
      const task = document.querySelector("[data-testid='task-grid']");
      const metrics = document.querySelector("[data-testid='metric-grid']");
      const third = document.querySelector("[aria-label='线索漏斗']");
      const rect = (element) => (element ? element.getBoundingClientRect() : null);
      return {
        viewport: { width: window.innerWidth, height: window.innerHeight },
        task: rect(task),
        metrics: rect(metrics),
        thirdRow: rect(third),
        cardCount: document.querySelectorAll("[data-testid^='task-card-']").length,
      };
    });

    const file = path.join(OUT_DIR, shot.name);
    await page.screenshot({ path: file, fullPage: false });
    await context.close();

    const size = pngSize(file);
    results.push({
      file,
      bytes: fs.statSync(file).size,
      size,
      layout,
      consoleErrors: errors,
      twoRowsFit: layout.metrics ? layout.metrics.bottom <= layout.viewport.height : false,
    });
  }

  await browser.close();

  for (const result of results) {
    console.log(
      [
        path.relative(process.cwd(), result.file),
        result.size.width + "x" + result.size.height,
        result.bytes + " bytes",
        "task row bottom=" + Math.round(result.layout.task.bottom),
        "metrics row bottom=" + Math.round(result.layout.metrics.bottom),
        "third row top=" + Math.round(result.layout.thirdRow.top),
        "cards=" + result.layout.cardCount,
        "two rows visible=" + result.twoRowsFit,
        result.consoleErrors.length ? "console errors=" + result.consoleErrors.join(" | ") : "console errors=none",
      ].join(" | "),
    );
  }

  const broken = results.filter((result) => !result.twoRowsFit);
  if (broken.length) {
    console.error("First two rows do not fit at: " + broken.map((item) => item.size.width).join(", "));
    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

