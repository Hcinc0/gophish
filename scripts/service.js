"use strict";

const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const projectRoot = path.resolve(__dirname, "..");
const action = process.argv[2];
const serviceName = "gophish.service";
const unitPath = `/etc/systemd/system/${serviceName}`;
const serviceUser = "gophish";

function fail(message) {
    console.error(`\n[gophish-service] ${message}\n`);
    process.exit(1);
}

function run(command, args, options = {}) {
    return execFileSync(command, args, {
        encoding: "utf8",
        stdio: options.capture ? "pipe" : "inherit",
    });
}

function quoteSystemd(value) {
    return `"${value.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
}

function requireLinuxRoot() {
    if (process.platform !== "linux") {
        fail("Persistent service management is available on Linux with systemd. On Windows, run gophish.exe directly.");
    }
    if (typeof process.getuid === "function" && process.getuid() !== 0) {
        fail("Run this command as root or with sudo.");
    }
    if (!fs.existsSync("/run/systemd/system")) {
        fail("systemd is not available on this server.");
    }
}

function ensureServiceUser() {
    try {
        run("id", ["-u", serviceUser], { capture: true });
    } catch (error) {
        run("useradd", ["--system", "--home", projectRoot, "--shell", "/usr/sbin/nologin", serviceUser]);
    }
    run("chown", ["-R", `${serviceUser}:${serviceUser}`, projectRoot]);
}

function unitContents() {
    const nodePath = process.execPath;
    const launcherPath = path.join(projectRoot, "scripts", "start.js");
    return `[Unit]
Description=Gophish Security Awareness Platform
Wants=network-online.target
After=network-online.target

[Service]
Type=simple
User=${serviceUser}
Group=${serviceUser}
WorkingDirectory=${quoteSystemd(projectRoot)}
Environment=GOPHISH_MANAGED_SERVICE=1
ExecStart=${quoteSystemd(nodePath)} ${quoteSystemd(launcherPath)}
Restart=on-failure
RestartSec=5
KillSignal=SIGINT
TimeoutStopSec=30
AmbientCapabilities=CAP_NET_BIND_SERVICE
CapabilityBoundingSet=CAP_NET_BIND_SERVICE
NoNewPrivileges=true
PrivateTmp=true
ProtectHome=true
ProtectSystem=full
ReadWritePaths=${quoteSystemd(projectRoot)}

[Install]
WantedBy=multi-user.target
`;
}

function startService() {
    requireLinuxRoot();
    ensureServiceUser();
    fs.writeFileSync(unitPath, unitContents(), { encoding: "utf8", mode: 0o644 });
    run("systemctl", ["daemon-reload"]);
    run("systemctl", ["enable", "--now", serviceName]);
    console.log("\n[gophish-service] Service is enabled and running across reboots.");
    console.log("[gophish-service] Check it with: npm run status:service");
}

function stopService() {
    requireLinuxRoot();
    run("systemctl", ["disable", "--now", serviceName]);
    console.log("\n[gophish-service] Service is stopped and disabled at boot.");
}

function statusService() {
    requireLinuxRoot();
    try {
        run("systemctl", ["--no-pager", "--full", "status", serviceName]);
    } catch (error) {
        process.exit(error.status || 1);
    }
}

switch (action) {
    case "start":
        startService();
        break;
    case "stop":
        stopService();
        break;
    case "status":
        statusService();
        break;
    default:
        fail("Usage: node scripts/service.js <start|stop|status>");
}
