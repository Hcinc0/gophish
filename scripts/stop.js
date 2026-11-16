"use strict";

const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const projectRoot = path.resolve(__dirname, "..");
const pidFile = path.join(projectRoot, ".gophish.pid");

if (!fs.existsSync(pidFile)) {
    console.log("[gophish] No foreground npm start process is registered.");
    process.exit(0);
}

const pid = Number(fs.readFileSync(pidFile, "utf8").trim());
if (!Number.isInteger(pid) || pid <= 0) {
    fs.unlinkSync(pidFile);
    console.error("[gophish] Removed an invalid PID file.");
    process.exit(1);
}

try {
    process.kill(pid, 0);
} catch (error) {
    fs.unlinkSync(pidFile);
    console.log(`[gophish] Process ${pid} is no longer running; stale PID file removed.`);
    process.exit(0);
}

if (process.platform === "win32") {
    const result = spawnSync("taskkill", ["/PID", String(pid), "/T", "/F"], { stdio: "inherit" });
    if (result.status !== 0) process.exit(result.status || 1);
} else {
    process.kill(pid, "SIGINT");
}

console.log(`[gophish] Stop signal sent to foreground process ${pid}.`);
