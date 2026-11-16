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
Press `Ctrl+C` to stop it in the same terminal, or run `npm stop` from another
terminal.

## Persistent Linux service

The service commands install and manage a hardened systemd unit. Run them as
root from `/opt/gophish`:

```bash
npm run start:service
npm run status:service
npm run stop:service
```

`start:service` enables automatic startup after a reboot. `stop:service` stops
the process and disables automatic startup.

## Reset a user password

On Debian or Ubuntu, install the password hashing dependency once:

```bash
apt update && apt install -y python3-bcrypt
```

The recommended command prompts for the password without recording it in shell
history:

```bash
npm run set-password -- admin
```

An explicit password can also be passed, but it may remain in shell history and
the process list:

```bash
npm run set-password -- admin 'A-Strong-New-Password'
```

The command creates a timestamped `gophish.db.backup-*` file before modifying
the account. It also clears the account lock and the forced-password-change flag.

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

The included `config.json` binds the administration server to
`0.0.0.0:3333`, making it reachable through the server's network addresses.
Protect port 3333 with a firewall or VPN, use a strong administrator password,
and replace the self-signed certificate before using it across an untrusted
network.

```bash
ssh -L 4333:127.0.0.1:3333 USER@SERVER
```

Then open `https://127.0.0.1:4333` locally.
