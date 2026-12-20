---
name: electron-and-cli-security-audit
description: Security checklist and hardening patterns for Electron desktop apps (IPC, preload, contextIsolation), local web dashboards (XSS, CSP, SSRF, path traversal), Node/Python CLIs (command injection), and secret vault storage.
---

# Electron, Local Web & CLI Security Audit

Harden desktop automation tools, local studio dashboards, and media CLIs against the highest-impact real-world vulnerabilities.

## 1. Electron & Local HTTP Server Hardening

- **Preload & Context Isolation:** Always enforce `contextIsolation: true`, `nodeIntegration: false`, and `sandbox: true` on renderer windows. Expose only narrow, explicitly validated IPC methods via `contextBridge`.
- **Loopback Binding:** Bind local companion servers strictly to `127.0.0.1` (never `0.0.0.0` unless intentionally authenticated and firewalled) and validate `Origin` / `Host` headers on mutating `POST` routes against DNS rebinding and CSRF.
- **Path Traversal Prevention:** Resolve every user-supplied file path with `fs.realpathSync` + `path.relative` against an explicit allowlist of root directories and reject symlinks escaping the root.
- **DOM XSS Hygiene:** Prefer `textContent` and DOM element builders over `innerHTML`. If HTML rendering is unavoidable, escape all untrusted strings and validate `https://` / `http://` URL schemes before setting `href` or `src`.

## 2. Node.js & Python CLI Safety

- **Zero Shell Concatenation:** Always call `execFile` / `spawn` (Node) or `subprocess.run([...], shell=False)` (Python) with argument arrays—never interpolate user filenames, song titles, or URLs into shell strings.
- **SSRF & Outbound URL Checks:** Restrict server-side `fetch` probes to explicit schemes (`https:`/`http:`) and block private/link-local metadata IPs (`169.254.169.254`, `10.0.0.0/8`, `127.0.0.0/8`) on untrusted user URLs.

## 3. Secrets & Safe Credential Storage

- Never commit `.env`, API keys, OAuth tokens, cookies, or private emails to git, logs, chat messages, or public documentation.
- Store desktop secrets via OS-backed encryption (Electron `safeStorage` / Windows DPAPI / macOS Keychain); if OS encryption fails, **fail closed**—never silently downgrade to plaintext JSON.
- Run automated regex secret scans (`sk-`, `gho_`, `ghp_`, `AIza`, `BEGIN PRIVATE KEY`, raw emails) before every public commit or push.
