"use strict";

const fs = require("fs");
const path = require("path");
const { spawn } = require("child_process");

const projectRoot = path.resolve(__dirname, "..");
const platform = process.platform;
const architecture = process.arch;

function fail(message) {
    console.error(`\n[gophish] ${message}\n`);
    process.exit(1);
}

if (platform !== "linux" && platform !== "win32") {
    fail(`Unsupported operating system: ${platform}. Supported systems are Linux and Windows.`);
}

if (architecture !== "x64") {
    fail(
        `This package contains x64 binaries, but the current architecture is ${architecture}. ` +
        "Build Gophish from source for this architecture."
    );
}

const executableName = platform === "win32" ? "gophish.exe" : "gophish";
const candidates = [
    path.join(projectRoot, executableName),
    path.join(projectRoot, "runtime", executableName),
];
const executable = candidates.find((candidate) => fs.existsSync(candidate));

if (!executable) {
    fail(
        `${executableName} was not found. Expected it at ${candidates.join(" or ")}.`
    );
}

if (platform === "linux") {
    try {
        fs.chmodSync(executable, 0o750);
    } catch (error) {
        fail(`Unable to make ${executableName} executable: ${error.message}`);
    }
}

const forwardedArguments = process.argv.slice(2);
console.log(`[gophish] Starting ${executableName} on ${platform}/${architecture}`);
console.log(`[gophish] Working directory: ${projectRoot}`);

const child = spawn(executable, forwardedArguments, {
    cwd: projectRoot,
    stdio: "inherit",
    windowsHide: false,
});

const isManagedService = process.env.GOPHISH_MANAGED_SERVICE === "1";
const pidFile = path.join(projectRoot, ".gophish.pid");

if (!isManagedService && child.pid) {
    fs.writeFileSync(pidFile, String(child.pid), { encoding: "utf8", mode: 0o600 });
    console.log(`[gophish] Process ID: ${child.pid}`);
}

function removePidFile() {
    if (!isManagedService && fs.existsSync(pidFile)) {
        const storedPid = fs.readFileSync(pidFile, "utf8").trim();
        if (storedPid === String(child.pid)) {
            fs.unlinkSync(pidFile);
        }
    }
}

child.on("error", (error) => {
    removePidFile();
    fail(`Could not start ${executableName}: ${error.message}`);
});

child.on("exit", (code, signal) => {
    removePidFile();
    if (signal) {
        console.log(`[gophish] Stopped by ${signal}`);
        process.exit(0);
    }
    process.exit(code === null ? 1 : code);
});

for (const signal of ["SIGINT", "SIGTERM"]) {
    process.on(signal, () => {
        if (!child.killed) {
            child.kill(signal);
        }
    });
}
