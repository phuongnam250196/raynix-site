import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const apiDir = path.join(rootDir, "src", "app", "api");
const apiBackupDir = path.join(rootDir, ".gh-pages-api-backup");
const nextDir = path.join(rootDir, ".next");
const outDir = path.join(rootDir, "out");

const staticSegmentFiles = [
  path.join(rootDir, "src", "app", "robots.ts"),
  path.join(rootDir, "src", "app", "sitemap.ts"),
];

const originalFileContents = new Map();

function moveDirSync(src, dest) {
  try {
    fs.renameSync(src, dest);
  } catch (err) {
    if (
      err &&
      (err.code === "EPERM" || err.code === "EXDEV" || err.code === "EBUSY")
    ) {
      fs.cpSync(src, dest, { recursive: true });
      fs.rmSync(src, {
        recursive: true,
        force: true,
        maxRetries: 5,
        retryDelay: 100,
      });
      return;
    }
    throw err;
  }
}

let movedApi = false;

try {
  if (fs.existsSync(apiBackupDir)) {
    throw new Error(
      "Backup directory .gh-pages-api-backup already exists. Restore or remove it first."
    );
  }

  if (fs.existsSync(apiDir)) {
    moveDirSync(apiDir, apiBackupDir);
    movedApi = true;
  }

  for (const filePath of staticSegmentFiles) {
    if (fs.existsSync(filePath)) {
      const original = fs.readFileSync(filePath, "utf8");
      originalFileContents.set(filePath, original);
      if (!original.includes('export const dynamic = "force-static"')) {
        fs.writeFileSync(
          filePath,
          `export const dynamic = "force-static";\n${original}`,
          "utf8"
        );
      }
    }
  }

  if (fs.existsSync(nextDir)) {
    fs.rmSync(nextDir, {
      recursive: true,
      force: true,
      maxRetries: 5,
      retryDelay: 100,
    });
  }

  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "/raynix-site";
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://phuongnam250196.github.io/raynix-site";
  const staticDemo = process.env.NEXT_PUBLIC_STATIC_DEMO ?? "true";

  const result = spawnSync("npx next build", {
    cwd: rootDir,
    stdio: "inherit",
    shell: true,
    env: {
      ...process.env,
      GITHUB_PAGES: "true",
      NEXT_PUBLIC_BASE_PATH: basePath,
      NEXT_PUBLIC_SITE_URL: siteUrl,
      NEXT_PUBLIC_STATIC_DEMO: staticDemo,
    },
  });

  if (result.status !== 0) {
    process.exitCode = result.status ?? 1;
  } else {
    fs.writeFileSync(path.join(outDir, ".nojekyll"), "", "utf8");

    const requiredFiles = [
      "index.html",
      "vi/index.html",
      "en/index.html",
      "zh/index.html",
      ".nojekyll",
    ];
    for (const rel of requiredFiles) {
      const full = path.join(outDir, rel);
      if (!fs.existsSync(full)) {
        throw new Error(`Expected static export file missing: out/${rel}`);
      }
    }
    console.log(
      "GitHub Pages static export ready in out/ (index.html, vi/, en/, zh/, .nojekyll)."
    );
  }
} finally {
  for (const [filePath, original] of originalFileContents.entries()) {
    fs.writeFileSync(filePath, original, "utf8");
  }
  if (movedApi && fs.existsSync(apiBackupDir)) {
    moveDirSync(apiBackupDir, apiDir);
  }
}
