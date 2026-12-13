# Vasu

A personal writing site, "thoughts of Thanmay, flowing downhill". It has a reading site for visitors, a terminal-style writing space for the author, and optional end-to-end encrypted "locked" thoughts. Plain HTML, CSS and JavaScript with no build step, hosted for free on GitHub Pages.

**Live site:** https://thanmayroobanathans.github.io/Vasudev/

## Features

- **Reading site** (`index.html`) whose colours follow the reader's local time of day (`sky.js`).
- **Writing space** (`write.html`) that publishes posts by committing to this repository through the GitHub API, so no server is needed.
- **Locked thoughts**, encrypted in the browser before they reach GitHub (see *Security*).
- **Extra pages:** a "now" page and a bookshelf.

## Deployment

1. Create a public repository named `Vasudev` and add these files.
2. Under *Settings → Pages*, choose **Deploy from a branch**, select `main` and `/ (root)`, and save.
3. After about a minute the site is available at `https://thanmayroobanathans.github.io/Vasudev/`.

## Writing

Open `https://thanmayroobanathans.github.io/Vasudev/write.html`. On first use, connect it to GitHub with a token:

1. GitHub → *Settings → Developer settings → Personal access tokens → Fine-grained tokens* → **Generate new token**.
2. Repository access: **Only select repositories** → `Vasudev`.
3. Permissions: **Contents → Read and write**. Leave everything else off.
4. Copy the token, type `connect` in the writing space and paste it.

**Commands:** `write`, `list`, `edit 2`, `remove 2`, `now`, `book`, `connect`, `leave`, `clear`, `help`.

## Security

- Anyone can open the writing page, but nothing can be changed without the token. Enable two-factor authentication on the GitHub account.
- **Locked thoughts** are encrypted in the browser with AES-256-GCM. The key is derived from your passphrase with PBKDF2 (600,000 iterations). Only the ciphertext is committed, under a random file name, so neither the title nor the text appears in the repository. The passphrase is never stored: if it is lost, the thought cannot be recovered.

## Project structure

| Path | Purpose |
|---|---|
| `index.html` | Reading site |
| `write.html` | Writing space |
| `sky.js` | Time-of-day colours |
| `lock.js` | Encryption for locked thoughts |
| `posts/index.json` | The list of thoughts ("the river") |
| `posts/now.md` | The "now" page |
| `posts/shelf.json` | The bookshelf |
| `posts/*.md` | Individual thoughts |
