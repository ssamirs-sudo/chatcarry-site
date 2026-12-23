# ChatCarry website

The home page and privacy policy of ChatCarry, a Chrome extension that saves AI chats and continues them in another AI.

Live at https://ssamirs-sudo.github.io/chatcarry-site/

## Change something

1. Edit the files in `src`. The pages at the top level are made from them, so don't edit those.
2. Run `node build.mjs`. It needs Node and nothing else.
3. Commit and push. GitHub Pages updates the site in a minute or two.

- `src/lang`: the words, one file per language. `en.json` is the original.
- `src/privacy.html`: the privacy policy. Keep it the same as `store/privacy.html` in the extension.
- `src/site.css` and `src/site.js`: the design, the language menu and the demo.
- `site.config.json`: the site's address and the Chrome Web Store link.

## When the extension is live in the store

Put its address in `storeUrl` in `site.config.json` and build again. Every page then shows an **Add to Chrome** button in place of "Coming soon".

© 2026 Saurabh Samir. All rights reserved.
