import { spawnSync } from "node:child_process";
import path from "node:path";

const action = process.argv[2];
if (!new Set(["dev", "build", "start"]).has(action)) {
  console.error("Usage: node scripts/run-vinext.mjs <dev|build|start>");
  process.exit(1);
}

const binary = process.platform === "win32" ? "npx" : path.join(process.cwd(), "node_modules", ".bin", "vinext");
const args = process.platform === "win32" ? ["vinext", action] : [action];
const result = spawnSync(binary, args, {
  stdio: "inherit",
  shell: process.platform === "win32",
  env: { ...process.env, WRANGLER_LOG_PATH: ".wrangler/wrangler.log" },
});

process.exit(result.status ?? 1);
