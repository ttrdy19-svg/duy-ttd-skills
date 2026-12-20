# Rule 04 — Security, Secrets & Safe 4-Layer Cleanup

> Compatible with `CLAUDE.md`, `AGENTS.md`, `GEMINI.md`, and `.cursor/rules/`.

## Secret & Privacy Boundaries
- **Zero Secret Leakage:** Never print, log, screenshot, or commit API keys, OAuth tokens, cookies, passwords, private emails, or private server IPs into chat, git history, public docs, or test fixtures.
- **Fail-Closed Encryption:** Desktop secrets must use OS-backed secure storage (`DPAPI` / `Keychain` / `safeStorage`). If encryption fails, throw an error—never silently fall back to plaintext files.
- **Sanctioned Access Only:** Never bypass CAPTCHAs, Cloudflare Turnstile, WAF blocks, or access controls; report the gate clearly so a human can authenticate through the official UI.

## Safe File & State Cleanup
- **Recycle Bin Over Permanent Delete:** Never permanently delete user-created files or legacy folders (`rm -rf`); move retired files/folders safely to the OS Recycle Bin or an explicit archive folder.
- **No Unsolicited Process Killing:** Never force-kill (`taskkill`) the user's personal desktop browser or active work applications.
- **4-Layer Synchronized Artifact Reset:** When cleaning broken generated media/pipeline jobs, never delete only a single `.mp4`—run a deterministic repo cleanup script that atomically resets all 4 layers:
  1. Corrupted output media & temp directories (strictly protecting original master audio & source references)
  2. Associated sidecars (`.json`, `.sha256`, lock/progress markers)
  3. External provider task ledger entries
  4. Database / queue state (preventing stale state from syncing back)
