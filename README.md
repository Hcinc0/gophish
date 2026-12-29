![gophish logo](https://raw.github.com/gophish/gophish/master/static/images/gophish_purple.png)

Gophish
=======

![Build Status](https://github.com/gophish/gophish/workflows/CI/badge.svg) [![GoDoc](https://godoc.org/github.com/gophish/gophish?status.svg)](https://godoc.org/github.com/gophish/gophish)

Gophish: Open-Source Phishing Toolkit

[Gophish](https://getgophish.com) is an open-source phishing toolkit designed for businesses and penetration testers. It provides the ability to quickly and easily setup and execute phishing engagements and security awareness training.

### ITPCO.CO Debian package

The ITPCO.CO package provides the Gophish admin panel on Debian and
Ubuntu systems with an amd64 processor and systemd. Download
[`gophish-itpco.deb`](./gophish-itpco.deb) from this repository. APT tracks
the release version inside the package.

Install from the folder containing the package.

```sh
sudo apt install ./gophish-itpco.deb
```

Use the same command to upgrade an existing installation. If you have the
`Install-Gophish.sh` companion installer, keep it beside the package and
run `bash ./Install-Gophish.sh` for the terminal installation menu.

The package starts `gophish-itpco.service` on first install and enables it at
boot. Upgrades keep the existing configuration and database. To check the
installed version, run `dpkg-query -W gophish-itpco`.

#### Terminal settings

Run `gophish` to open **Gophish Settings**. The menu displays **Built by
ITPCO.CO**.

- `1` **Set admin username** changes the login name of an existing administrator.
- `2` **Set admin password** prompts for the new password twice with terminal
  echo disabled.
- `3` **Uninstall Gophish** asks for confirmation before removing the package.
  The database and configuration are kept for a future reinstall.
- `4` **Set admin web port** changes the HTTPS port. The menu rejects a port
  already in use before restarting the service.
- `0` **Exit** closes the menu.

You can change the admin username or password whenever needed, including before
your first web sign-in or if you forget your credentials. These changes require
local administrator privileges through `sudo` or a root terminal. The
password reset works without the previous password. The menu pauses a running
service for the duration of the change and starts it again afterward.

On a fresh installation, follow these steps.

1. Run `systemctl status gophish-itpco` to check that the service is running.
   The service creates the administrator account during its first startup.
2. Run `gophish` and use **Set admin username** and **Set admin password** to
   choose your credentials. You can also find the generated initial credentials
   by running `sudo journalctl -u gophish-itpco --no-pager`.
3. Open `https://SERVER-IP:3333` from your browser and sign in. Replace
   `SERVER-IP` with the server's IP address on your network. Run
   `ip -br -4 address` on the server to find it. The panel uses a self-signed
   HTTPS certificate.

#### Network access and port changes

The admin panel binds to `0.0.0.0:3333` by default, so the same package works
with the IPv4 addresses of the machine where it is installed. Restrict access
to the admin port to your trusted network using the server firewall.

To use a different port, run `gophish`, choose `4`, and enter a free port.
The menu restarts a running service and restores the previous port if the
service cannot listen on the new one. Use the new port in the browser URL.

If you keep a customized configuration during an upgrade, its existing
listen address is preserved. To enable access over the network, set
`admin_server.listen_url` in `/etc/gophish-itpco/config.json` to
`0.0.0.0:3333` or to the same address with your chosen port, then restart
`gophish-itpco`.

#### Manage the service

```sh
systemctl status gophish-itpco
systemctl is-enabled gophish-itpco
sudo systemctl start gophish-itpco
sudo systemctl stop gophish-itpco
sudo systemctl restart gophish-itpco
```

#### Uninstall and reinstall

Use **Uninstall Gophish** in the terminal menu or run
`sudo apt remove gophish-itpco`. A standard removal stops the service and
keeps `/etc/gophish-itpco/config.json` and the SQLite database at
`/var/lib/gophish-itpco/gophish.db` for a future reinstall.

### Install

Installation of Gophish is dead-simple - just download and extract the zip containing the [release for your system](https://github.com/gophish/gophish/releases/), and run the binary. Gophish has binary releases for Windows, Mac, and Linux platforms.

### Building From Source
**If you are building from source, please note that Gophish requires Go v1.10 or above!**

To build Gophish from source, simply run ```git clone https://github.com/gophish/gophish.git``` and ```cd``` into the project source directory. Then, run ```go build```. After this, you should have a binary called ```gophish``` in the current directory.

### Docker
You can also use Gophish via the official Docker container [here](https://hub.docker.com/r/gophish/gophish/).

### Setup
After running the Gophish binary, open an Internet browser to https://localhost:3333 and login with the default username and password listed in the log output.
e.g.
```
time="2020-07-29T01:24:08Z" level=info msg="Please login with the username admin and the password 4304d5255378177d"
```

Releases of Gophish prior to v0.10.1 have a default username of `admin` and password of `gophish`.

### Documentation

Documentation can be found on our [site](http://getgophish.com/documentation). Find something missing? Let us know by filing an issue!

### Issues

Find a bug? Want more features? Find something missing in the documentation? Let us know! Please don't hesitate to [file an issue](https://github.com/gophish/gophish/issues/new) and we'll get right on it.

### License
```
Gophish - Open-Source Phishing Framework

The MIT License (MIT)

Copyright (c) 2013 - 2020 Jordan Wright

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software ("Gophish Community Edition") and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
```
