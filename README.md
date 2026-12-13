# Vasu

Thoughts of Thanmay, flowing downhill. Plain HTML, CSS and JavaScript with no build step, hosted free on GitHub Pages.

## Put it online

1. On GitHub, create a public repository called `Vasudev` and upload everything in this folder.
2. Open Settings → Pages, choose **Deploy from a branch**, pick `main` and `/ (root)`, then click Save.
3. After about a minute the site is at `https://thanmayroobanathans.github.io/Vasudev/`.

## Your writing space

Go to `https://thanmayroobanathans.github.io/Vasudev/write.html`.

The first time, create a key for it:

1. GitHub → Settings → Developer settings → Personal access tokens → **Fine-grained tokens** → Generate new token.
2. Repository access: **Only select repositories** → `Vasudev`.
3. Permissions: **Contents → Read and write**. Leave everything else off.
4. Copy the token, type `connect` in the writing space and paste it.

Turn on two-factor authentication for your GitHub account. Anyone without your token can see the writing page but can't change anything.

Commands: `write`, `list`, `edit 2`, `remove 2`, `now`, `book`, `connect`, `leave`, `clear`, `help`.

## Locked thoughts

A locked thought is encrypted in your browser (AES-256-GCM, with the key stretched by PBKDF2, 600,000 rounds) before it reaches GitHub. Only the sealed box is stored, and its file name is random, so neither the title nor the words show in the repository. The key is never saved anywhere. Lose it and the thought stays closed for good.

## Files

- `index.html`: the reading site
- `write.html`: the writing space
- `sky.js`: colours that follow the reader's local time
- `lock.js`: encryption for locked thoughts
- `posts/`: your thoughts (`index.json` is the river, plus `now.md` and `shelf.json`)
