# Running this Gophish package

This deployment contains both official Gophish v0.12.1 x64 binaries:

- `gophish` for Linux x64
- `gophish.exe` for Windows x64

The Node.js launcher detects the operating system automatically. It uses the
project directory as the working directory so `config.json`, `gophish.db`,
`templates/`, and `static/` are shared by both launch methods.

## Linux

Node.js 14 or newer and npm must be installed. No `npm install` is required.

```bash
cd /opt/gophish
npm start
```

The launcher automatically applies executable permissions to the Linux binary.

## Windows

Double-click `gophish.exe`, run it from PowerShell, or use the same npm command:

```powershell
Set-Location C:\path\to\gophish
.\gophish.exe
```

```powershell
npm start
```

## Command-line options

Arguments after `--` are forwarded to Gophish:

```bash
npm start -- --help
npm start -- --version
npm start -- --config ./config.json
```

## Admin access

Keep the administration server bound to `127.0.0.1:3333`. On a remote Linux
server, access it through an SSH tunnel instead of exposing it publicly:

```bash
ssh -L 4333:127.0.0.1:3333 USER@SERVER
```

Then open `https://127.0.0.1:4333` locally.
